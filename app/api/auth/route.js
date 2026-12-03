import { NextResponse } from "next/server";
import { checkLogin, configured, cookieHeader, makeToken, ownerOf } from "../../lib/server-auth";

// sign in / sign out / who am I, for the admin panel
const tries = new Map(); // ip -> [count, windowStart]
const secure = (req) => (req.headers.get("x-forwarded-proto") || new URL(req.url).protocol.replace(":", "")) === "https";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));

  if (body.action === "session") {
    const o = ownerOf(request);
    return NextResponse.json({ session: o ? { user: { email: o.email } } : null });
  }

  if (body.action === "logout") {
    const res = NextResponse.json({ ok: true });
    res.headers.append("Set-Cookie", cookieHeader("", secure(request)));
    return res;
  }

  if (body.action === "login") {
    if (!configured()) return NextResponse.json({ error: "The owner login is not set up on the server yet. Add ADMIN_EMAIL and ADMIN_PASSWORD in the hosting settings and restart." }, { status: 503 });
    // slow down guessing: 8 tries per 15 minutes from one address
    const ip = (request.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
    const now = Date.now();
    const t = tries.get(ip);
    const rec = t && now - t[1] < 15 * 60 * 1000 ? t : [0, now];
    if (rec[0] >= 8) return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
    if (!checkLogin(body.email, body.password)) {
      tries.set(ip, [rec[0] + 1, rec[1]]);
      return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
    }
    tries.delete(ip);
    const email = process.env.ADMIN_EMAIL.trim();
    const res = NextResponse.json({ session: { user: { email } } });
    res.headers.append("Set-Cookie", cookieHeader(makeToken(email), secure(request)));
    return res;
  }

  return NextResponse.json({ error: "Unknown request" }, { status: 400 });
}
