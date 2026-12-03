// The site no longer needs an outside database. This file keeps the same small interface the admin panel and the
// website were written against, but talks to the site's own server instead (see app/api/db, app/api/auth, app/api/upload).
// Visitors can read what is published and send enquiries / reviews; owner changes need the signed-in owner.

export const supabaseConfigured = true;
export const PHOTO_BUCKET = "uploads";

const post = async (url, body) => {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), cache: "no-store" });
    return await r.json();
  } catch {
    return { data: null, error: { message: "Could not reach the server." } };
  }
};

// a query that is built step by step and runs when awaited
class Query {
  constructor(table) { this.q = { table, op: "select", cols: "*", filters: [], order: [] }; }
  select(cols = "*") { if (this.q.op === "select") this.q.cols = cols; return this; }
  insert(values) { this.q.op = "insert"; this.q.values = values; return this; }
  update(values) { this.q.op = "update"; this.q.values = values; return this; }
  upsert(values, opts = {}) { this.q.op = "upsert"; this.q.values = values; this.q.onConflict = opts.onConflict; return this; }
  delete() { this.q.op = "delete"; return this; }
  eq(k, v) { this.q.filters.push({ k, op: "eq", v }); return this; }
  in(k, v) { this.q.filters.push({ k, op: "in", v }); return this; }
  order(c, { ascending = true } = {}) { this.q.order.push([c, ascending]); return this; }
  then(resolve, reject) { return post("/api/db", this.q).then(resolve, reject); }
}

// who is signed in; the admin panel listens for changes
const listeners = new Set();
const tell = (session) => listeners.forEach((fn) => fn("CHANGE", session));

const auth = {
  async getSession() {
    const r = await post("/api/auth", { action: "session" });
    return { data: { session: r.session || null } };
  },
  onAuthStateChange(fn) {
    listeners.add(fn);
    return { data: { subscription: { unsubscribe: () => listeners.delete(fn) } } };
  },
  async signInWithPassword({ email, password }) {
    const r = await post("/api/auth", { action: "login", email, password });
    if (r.error) return { data: null, error: { message: typeof r.error === "string" ? r.error : r.error.message } };
    tell(r.session);
    return { data: { session: r.session }, error: null };
  },
  async signOut() {
    await post("/api/auth", { action: "logout" });
    tell(null);
    return { error: null };
  },
};

const storage = {
  from: () => ({
    async upload(path, file) {
      try {
        const r = await fetch(`/api/upload?name=${encodeURIComponent(path)}`, { method: "POST", headers: { "Content-Type": file.type || "application/octet-stream" }, body: file });
        const j = await r.json().catch(() => ({}));
        return r.ok ? { data: { path }, error: null } : { data: null, error: new Error(j.error?.message || "Upload failed") };
      } catch {
        return { data: null, error: new Error("Upload failed. Please try again.") };
      }
    },
    getPublicUrl: (path) => ({ data: { publicUrl: `/uploads/${path}` } }),
  }),
};

export const supabase = { from: (table) => new Query(table), auth, storage };

// Save a website enquiry. Never throws.
export async function saveEnquiry({ name, phone, kind, message, source = "website" }) {
  try {
    const { error } = await supabase.from("enquiries").insert({
      name: (name || "").slice(0, 100),
      phone: (phone || "").slice(0, 20),
      kind: kind || null,
      message: (message || "").slice(0, 1000),
      source,
    });
    return !error;
  } catch {
    return false;
  }
}

// kept so older code that imports it still works; uploads are served from this same site
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
export const imgSrc = (u) => (!u ? "" : u.startsWith("/") ? `${SITE_URL}${u}` : u);
