import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "../../lib/store";

// A quick self-check for the owner: can the site save data here, and are the login settings present?
// It never shows any password, email or data.
export async function GET(request) {
  void request.headers; // always runs live, never cached
  let writable = false, dbFile = false, error = null;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const probe = path.join(DATA_DIR, `.probe-${process.pid}`);
    await fs.writeFile(probe, "ok");
    await fs.rm(probe, { force: true });
    writable = true;
  } catch (e) {
    error = e.code || e.message;
  }
  try { await fs.access(path.join(DATA_DIR, "db.json")); dbFile = true; } catch {}
  return NextResponse.json({
    dataFolderOutsideProject: !path.resolve(DATA_DIR).startsWith(path.resolve(process.cwd())), // true = safe from being wiped by a redeploy
    canSave: writable,
    saveError: error,
    dataFileExists: dbFile,
    ADMIN_EMAIL_set: Boolean(process.env.ADMIN_EMAIL),
    ADMIN_PASSWORD_set: Boolean(process.env.ADMIN_PASSWORD),
  });
}
