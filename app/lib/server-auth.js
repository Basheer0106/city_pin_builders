import { createHmac, timingSafeEqual } from "node:crypto";

// Owner sign-in for the admin panel. The owner's email and password are set as environment variables on the server
// (ADMIN_EMAIL and ADMIN_PASSWORD), so nothing secret is stored in the code or in git.
export const COOKIE = "cp_admin";
const WEEK = 60 * 60 * 24 * 7;

const secret = () => process.env.ADMIN_SECRET || `${process.env.ADMIN_PASSWORD || ""}::city-pin`;
const sign = (body) => createHmac("sha256", secret()).update(body).digest("base64url");
const same = (a, b) => { const x = Buffer.from(String(a)); const y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };

export const configured = () => Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);

export function checkLogin(email, password) {
  if (!configured()) return false;
  return same((email || "").trim().toLowerCase(), process.env.ADMIN_EMAIL.trim().toLowerCase()) && same(password || "", process.env.ADMIN_PASSWORD);
}

export function makeToken(email) {
  const body = Buffer.from(JSON.stringify({ email, exp: Date.now() + WEEK * 1000 })).toString("base64url");
  return `${body}.${sign(body)}`;
}

// returns { email } for a valid, unexpired token, otherwise null
export function readToken(token) {
  if (!token || !configured()) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig || !same(sig, sign(body))) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return data.exp > Date.now() ? { email: data.email } : null;
  } catch {
    return null;
  }
}

export const cookieHeader = (token, secure) =>
  `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${token ? WEEK : 0}${secure ? "; Secure" : ""}`;

// the signed-in owner for a request, or null
export function ownerOf(request) {
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`));
  return readToken(m?.[1]);
}
