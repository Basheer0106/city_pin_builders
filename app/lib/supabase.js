import { createClient } from "@supabase/supabase-js";

// The two values come from .env.local (see SETUP-ADMIN.md). The "anon" key is meant to be public:
// what visitors and the owner can actually do is decided by the row level security rules in supabase/schema.sql.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && key);
export const supabase = supabaseConfigured ? createClient(url, key) : null;

export const PHOTO_BUCKET = "property-photos";

// Save a website enquiry. Never throws: the visitor's WhatsApp message must go out even if this fails.
export async function saveEnquiry({ name, phone, kind, message, source = "website" }) {
  if (!supabase) return false;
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

// The admin panel lives inside this site (/admin), so photos copied in by seed.sql (paths like /media/listings/1.jpg)
// are served from the same address. Set NEXT_PUBLIC_SITE_URL only if the admin is hosted somewhere else.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
export const imgSrc = (u) => (!u ? "" : u.startsWith("/") ? `${SITE_URL}${u}` : u);
