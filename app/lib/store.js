import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import seed from "./seed.json";

// The site's data lives in one JSON file on the server (no outside database needed).
// Set DATA_DIR to choose the folder. If it is not set, a live (production) server keeps the data in a "citypin-data" folder in the
// home directory, OUTSIDE the project, because hosts such as Hostinger replace the project folder on every deploy and would erase it.
// While developing on your own computer it stays in ./data.
export const DATA_DIR = process.env.DATA_DIR || (process.env.NODE_ENV === "production" ? path.join(os.homedir(), "citypin-data") : path.join(process.cwd(), "data"));
const FILE = path.join(DATA_DIR, "db.json");

export const TABLES = ["properties", "reviews", "layouts", "enquiries", "site_settings", "requests"];
const DEFAULTS = {
  properties: { type: "plot", status: "sale", sold: false, price: "On request", band: "request", published: true, sort: 0 },
  reviews: { published: true, sort: 0, rating: 5, source: "admin" },
  layouts: { sold: false, published: true, sort: 0 },
  enquiries: { source: "website", status: "new" },
  site_settings: {},
  requests: { status: "new" }, // "sell your property" / "rent your property" forms
};

let chain = Promise.resolve(); // changes are applied one at a time so two saves can never overwrite each other

async function read() {
  let db;
  try {
    db = JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    db = structuredClone(seed); // first run: start with the built-in starting data
  }
  for (const t of TABLES) db[t] ||= []; // data saved before a table was added does not have it yet
  return db;
}

async function write(db) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db));
  // on Windows the swap is refused for a moment while another request is reading the file, so try again
  for (let i = 0; ; i++) {
    try { return await fs.rename(tmp, FILE); }
    catch (e) { if (i >= 10 || !["EPERM", "EACCES", "EBUSY"].includes(e.code)) throw e; await new Promise((r) => setTimeout(r, 50)); }
  }
}

export const readDb = read;

// run a change on the data and save it
export function mutate(fn) {
  const run = chain.then(async () => {
    const db = await read();
    const out = await fn(db);
    await write(db);
    return out;
  });
  chain = run.catch(() => {});
  return run;
}

export const withDefaults = (table, row, db) => {
  if (table === "site_settings") return row;
  const id = Math.max(0, ...(db[table] || []).map((r) => r.id || 0)) + 1;
  return { id, created_at: new Date().toISOString(), ...DEFAULTS[table], ...row };
};
