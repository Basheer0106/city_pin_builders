import { NextResponse } from "next/server";
import { TABLES, mutate, readDb, withDefaults } from "../../lib/store";
import { ownerOf } from "../../lib/server-auth";

// One door to the site's data. Visitors may read what is published and send enquiries / reviews / sell and rent requests;
// everything else needs the owner to be signed in.
const fail = (message, status = 400) => NextResponse.json({ data: null, error: { message } }, { status });
const ok = (data) => NextResponse.json({ data, error: null });

const matches = (row, filters) => filters.every(({ k, op, v }) => (op === "in" ? v.map(String).includes(String(row[k])) : String(row[k]) === String(v)));
const pick = (row, cols) => (!cols || cols === "*" ? row : Object.fromEntries(cols.split(",").map((c) => c.trim()).filter(Boolean).map((c) => [c, row[c]])));
const clip = (v, n) => (typeof v === "string" ? v.slice(0, n) : v);

async function handle(request) {
  const q = await request.json().catch(() => null);
  if (!q || !TABLES.includes(q.table)) return fail("Unknown table");
  const owner = ownerOf(request);
  const { table, op } = q;
  const filters = Array.isArray(q.filters) ? q.filters : [];

  if (op === "select") {
    if (!owner && (table === "enquiries" || table === "requests")) return fail("Not allowed", 401);
    const db = await readDb();
    let rows = (db[table] || []).filter((r) => matches(r, filters));
    // visitors only ever see what the owner has published
    if (!owner && table !== "site_settings") rows = rows.filter((r) => r.published !== false);
    for (const [c, asc] of [...(q.order || [])].reverse()) {
      rows = [...rows].sort((a, b) => {
        const x = a[c], y = b[c];
        const r = x === y ? 0 : x == null ? 1 : y == null ? -1 : x > y ? 1 : -1;
        return asc ? r : -r;
      });
    }
    return ok(rows.map((r) => pick(r, q.cols)));
  }

  if (op === "insert") {
    const list = (Array.isArray(q.values) ? q.values : [q.values]).filter((v) => v && typeof v === "object");
    if (!owner) {
      // visitors: a website enquiry, or a customer review that waits for approval
      if (table === "enquiries") {
        const ok1 = list.every((v) => typeof v.phone === "string" && v.phone.length > 0);
        if (!ok1) return fail("Phone number needed");
        list.forEach((v) => { v.name = clip(v.name || "", 100); v.phone = clip(v.phone, 20); v.message = clip(v.message || "", 1000); v.kind = clip(v.kind || null, 60); v.source = "website"; v.status = "new"; delete v.id; delete v.created_at; });
      } else if (table === "requests") {
        if (!list.every((v) => (v.type === "sell" || v.type === "rent") && typeof v.phone === "string" && v.phone.length > 0)) return fail("Phone number needed");
        list.forEach((v) => { v.name = clip(v.name || "", 100); v.phone = clip(v.phone, 20); v.property = clip(v.property || "", 60); v.location = clip(v.location || "", 150); v.size = clip(v.size || "", 60); v.price = clip(v.price || "", 60); v.message = clip(v.message || "", 1000); v.status = "new"; delete v.id; delete v.created_at; });
      } else if (table === "reviews") {
        list.forEach((v) => { v.name = clip(v.name || "", 100); v.role = clip(v.role || null, 100); v.text = clip(v.text || "", 1000); v.rating = Math.min(5, Math.max(1, Number(v.rating) || 5)); v.published = false; v.source = "customer"; delete v.id; delete v.created_at; delete v.sort; });
        if (list.some((v) => !v.name || !v.text)) return fail("Name and review needed");
      } else return fail("Not allowed", 401);
    }
    await mutate((db) => { for (const v of list) db[table].unshift(withDefaults(table, v, db)); });
    return ok(null);
  }

  // everything below is for the owner only
  if (!owner) return fail("Please sign in again.", 401);

  if (op === "update") {
    if (!filters.length) return fail("No row chosen");
    await mutate((db) => { for (const r of db[table]) if (matches(r, filters)) Object.assign(r, q.values || {}, { id: r.id }); });
    return ok(null);
  }

  if (op === "delete") {
    if (!filters.length) return fail("No row chosen");
    await mutate((db) => { db[table] = db[table].filter((r) => !matches(r, filters)); });
    return ok(null);
  }

  if (op === "upsert") {
    const list = Array.isArray(q.values) ? q.values : [q.values];
    const key = q.onConflict || "id";
    await mutate((db) => {
      for (const v of list) {
        const i = db[table].findIndex((r) => String(r[key]) === String(v[key]));
        if (i >= 0) Object.assign(db[table][i], v); else db[table].push(withDefaults(table, v, db));
      }
    });
    return ok(null);
  }

  return fail("Unknown action");
}

export async function POST(request) {
  try {
    return await handle(request);
  } catch (e) {
    // most often: the server is not allowed to write to its data folder (see /api/health)
    return fail(`Could not save on the server (${e.code || e.message}).`, 500);
  }
}
