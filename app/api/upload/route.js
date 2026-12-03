import { NextResponse } from "next/server";
import { createWriteStream, promises as fs } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { DATA_DIR } from "../../lib/store";
import { ownerOf } from "../../lib/server-auth";

// Photo and video uploads from the admin panel (owner only). Files are kept in DATA_DIR/uploads
// and served from /uploads/<name>.
const OK = new Set(["jpg", "jpeg", "png", "webp", "gif", "mp4", "webm", "mov"]);
const MAX = 150 * 1024 * 1024;

export async function POST(request) {
  if (!ownerOf(request)) return NextResponse.json({ error: { message: "Please sign in again." } }, { status: 401 });
  const name = path.basename(new URL(request.url).searchParams.get("name") || "").replace(/[^a-zA-Z0-9._-]/g, "");
  const ext = name.split(".").pop().toLowerCase();
  if (!name || !OK.has(ext)) return NextResponse.json({ error: { message: "That file type is not allowed." } }, { status: 400 });
  if (Number(request.headers.get("content-length") || 0) > MAX || !request.body) return NextResponse.json({ error: { message: "That file is too big (150 MB limit)." } }, { status: 413 });

  const dir = path.join(DATA_DIR, "uploads");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, name);
  let size = 0;
  const stream = Readable.fromWeb(request.body);
  stream.on("data", (c) => { size += c.length; if (size > MAX) stream.destroy(new Error("too big")); });
  try {
    await pipeline(stream, createWriteStream(file));
  } catch {
    await fs.rm(file, { force: true });
    return NextResponse.json({ error: { message: "The upload did not finish. Please try again." } }, { status: 413 });
  }
  return NextResponse.json({ path: name, error: null });
}
