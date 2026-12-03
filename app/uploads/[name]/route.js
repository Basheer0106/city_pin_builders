import { createReadStream, promises as fs } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { DATA_DIR } from "../../lib/store";

// Serves the photos and videos the owner uploaded (with range support so videos can play and skip around).
const TYPES = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime" };

export async function GET(request, { params }) {
  const { name: raw } = await params;
  const name = path.basename(decodeURIComponent(raw)).replace(/[^a-zA-Z0-9._-]/g, "");
  const file = path.join(DATA_DIR, "uploads", name);
  let st;
  try { st = await fs.stat(file); } catch { return new Response("Not found", { status: 404 }); }
  const type = TYPES[name.split(".").pop().toLowerCase()] || "application/octet-stream";
  const base = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=31536000, immutable" };
  const m = (request.headers.get("range") || "").match(/bytes=(\d*)-(\d*)/);
  if (m) {
    const start = m[1] ? Number(m[1]) : 0;
    const end = m[2] ? Math.min(Number(m[2]), st.size - 1) : st.size - 1;
    if (start > end || start >= st.size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${st.size}` } });
    return new Response(Readable.toWeb(createReadStream(file, { start, end })), { status: 206, headers: { ...base, "Content-Range": `bytes ${start}-${end}/${st.size}`, "Content-Length": String(end - start + 1) } });
  }
  return new Response(Readable.toWeb(createReadStream(file)), { headers: { ...base, "Content-Length": String(st.size) } });
}
