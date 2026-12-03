import { promises as fs } from "node:fs";
import path from "node:path";
import seed from "./seed.json";

// The site's data lives in one JSON file on the server (no outside database needed).
// Set DATA_DIR to a folder OUTSIDE the project if your host replaces the project folder on every deploy.
export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "db.json");

export const TABLES = ["properties", "reviews", "layouts", "enquiries", "site_settings"];
const DEFAULTS = {
  properties: { type: "plot", status: "sale", sold: false, price: "On request", band: "request", published: true, sort: 0 },
  reviews: { published: true, sort: 0, rating: 5, source: "admin" },
  layouts: { sold: false, published: true, sort: 0 },
  enquiries: { source: "website", status: "new" },
  site_settings: {},
};

let chain = Promise.resolve(); // changes are applied one at a time so two saves can never overwrite each other

async function read() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return structuredClone(seed); // first run: start with the built-in starting data
  }
}

async function write(db) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db));
  await fs.rename(tmp, FILE);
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
