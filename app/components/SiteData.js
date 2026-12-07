"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { supabase, supabaseConfigured } from "../lib/supabase";
import { AREAS, CITIES, CONTACT, LISTINGS, REVIEWS } from "../data";

// Live content for the public site. With Supabase set up, properties, reviews, numbers and contact details come from
// the database that the admin panel edits. Without it (or if it cannot be reached) the site shows the built-in
// content from app/data.js, exactly as before.

const scene = { plot: "survey", farm: "land", house: "keys", commercial: "build" };
const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

const toListing = (r) => ({
  id: r.id,
  type: r.type,
  band: r.band,
  status: r.status,
  sold: r.sold,
  scene: scene[r.type] || "survey",
  title: r.title,
  area: r.area || null,
  price: r.price,
  detail: r.detail || "",
  post: r.post_url || "",
  image: r.image_url || null,
  date: fmtDate(r.created_at),
});

const toLayout = (r) => ({ id: r.id, title: r.title, area: r.area || "", approval: r.approval || "", price: r.price || "", detail: r.detail || "", image: r.image_url || "", sold: !!r.sold });


const num = (v, fallback) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
};

const initial = {
  ready: !supabaseConfigured,
  live: false,
  listings: [],
  layouts: [],
  reviews: supabaseConfigured ? [] : REVIEWS,
  contact: CONTACT,
};

const Ctx = createContext({ ...initial, locations: [...CITIES, ...AREAS] });

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(initial);

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;
    const load = async () => {
      try {
        const [p, r, s, lay] = await Promise.all([
          supabase.from("properties").select("*").eq("published", true).order("sold", { ascending: true }).order("sort", { ascending: true }).order("id", { ascending: false }),
          supabase.from("reviews").select("*").eq("published", true).order("sort", { ascending: true }).order("id", { ascending: false }),
          supabase.from("site_settings").select("key,value"),
          supabase.from("layouts").select("*").eq("published", true).order("sort", { ascending: true }).order("id", { ascending: false }),
        ]);
        if (cancelled) return;
        if (p.error || r.error || s.error) throw p.error || r.error || s.error;

        const st = Object.fromEntries((s.data || []).map((x) => [x.key, x.value]));
        const contact = {
          ...CONTACT,
          phones: st.phone ? [st.phone] : CONTACT.phones,
          whatsapp: st.whatsapp || CONTACT.whatsapp,
          address: st.address || CONTACT.address,
          years: num(st.years, CONTACT.years),
          plotsSold: num(st.plots_sold, CONTACT.plotsSold),
          families: num(st.customers, CONTACT.families),
          listed: num(st.listed, CONTACT.listed),
          // the video tile in the hero's photo row (all optional)
          talkReel: (st.talk_reel || "").match(/(?:reel|p)\/([^/?#]+)/)?.[1] || "",
          talkVideo: st.talk_video || "",
          talkCover: st.talk_cover || "",
          talkCaption: st.talk_caption || "",
          // the four other tiles in the photo grid (all optional): own video, own photo, own caption
          tiles: [1, 2, 3, 4].map((n) => ({ video: st[`tile${n}_video`] || "", image: st[`tile${n}_image`] || "", caption: st[`tile${n}_caption`] || "", detail: st[`tile${n}_detail`] || "" })),
        };
        setData({
          ready: true,
          live: true,
          listings: (p.data || []).map(toListing),
          layouts: lay.error ? [] : (lay.data || []).map(toLayout),
          reviews: (r.data || []).map((x) => ({ name: x.name, role: x.role || "", text: x.text, rating: Math.min(5, Math.max(1, Number(x.rating) || 5)) })),
          contact,
        });
      } catch {
        // could not reach the database: fall back to the built-in content
        if (!cancelled) setData({ ready: true, live: false, listings: [], layouts: [], reviews: REVIEWS, contact: CONTACT });
      }
    };
    load();
    // pick up admin changes whenever the visitor comes back to this tab
    const again = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", again);
    window.addEventListener("focus", again);
    return () => { cancelled = true; document.removeEventListener("visibilitychange", again); window.removeEventListener("focus", again); };
  }, []);

  const value = useMemo(() => {
    const areas = [...new Set([...data.listings, ...data.layouts].map((l) => l.area).filter(Boolean))];
    return { ...data, locations: [...CITIES, ...areas.filter((a) => !CITIES.includes(a))] };
  }, [data]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSite = () => useContext(Ctx);
