"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { PHOTO_BUCKET, SITE_URL, imgSrc, supabase, supabaseConfigured } from "../lib/supabase";

// ---------------------------------------------------------------------------------------------------------------
// Admin panel for the website owner. Layout: a slim icon rail on the left, a title bar, properties as a photo gallery,
// and enquiries as a three-column board (New, Called, Closed). Earlier layouts are kept as AdminAppSidebar.js and
// AdminAppTopnav.js. Everything the panel manages is described in RESOURCES below (a table plus its form fields), so
// adding another section later means adding one entry there, one table in supabase/schema.sql, and reading it on the site.
// ---------------------------------------------------------------------------------------------------------------

// ---------- look and feel ----------

const input = "w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue focus:ring-2 focus:ring-blue/20";
const btn = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50";
const btnPrimary = `${btn} !rounded-xl bg-blue text-white hover:bg-[#164bb8]`;
const btnGhost = `${btn} !rounded-xl border border-black/15 bg-white text-slate-700 hover:bg-slate-50`;
const btnDanger = `${btn} !rounded-xl border border-black/15 bg-white text-red-600 hover:border-red-300 hover:bg-red-50`;
const panel = "rounded-3xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";

const PATHS = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  building: "M4 21V5l8-2v18M12 9l8 2v10M8 9h1M8 13h1M8 17h1M16 15h1M16 19h1",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19 12a7 7 0 00-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 00-2-1.2L14 3h-4l-.6 2.6a7 7 0 00-2 1.2l-2.3-.9-2 3.4 2 1.5A7 7 0 005 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-.9c.6.5 1.3.9 2 1.2L10 21h4l.6-2.6c.7-.3 1.4-.7 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z",
  plus: "M12 5v14M5 12h14",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3",
  out: "M9 21H5V3h4M16 17l5-5-5-5M21 12H9",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  pencil: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  chat: "M4 5h16v11H9l-5 4z",
  check: "M5 12.5l4.5 4.5L19 7",
  chevron: "M9 6l6 6-6 6",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  play: "M5 4l14 8-14 8zM5 4v16",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5a1 1 0 100-2 1 1 0 000 2z",
};
function Ic({ n, s = 18, className = "" }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[n]} />
    </svg>
  );
}

const TYPES = [["plot", "Plot"], ["farm", "Farm land"], ["house", "House"], ["commercial", "Commercial"]];
const BANDS = [["request", "Price on request"], ["lakh", "Plots in lakhs (e.g. ₹9-10 Lakhs)"], ["sqft", "Priced per sq ft"], ["rent", "For rent (per month)"]];
const label = (list, v) => list.find(([k]) => k === v)?.[1] || v;

const RESOURCES = {
  properties: {
    title: "Properties",
    singular: "property",
    table: "properties",
    order: [["id", false]],
    name: (r) => r.title,
    image: "image_url",
    gallery: true,
    toggles: [{ key: "published", label: "Visible", tone: "blue" }, { key: "sold", label: "Sold", tone: "red" }],
    chips: (r) => [label(TYPES, r.type), r.status === "rent" ? "For rent" : "For sale"],
    meta: (r) => [r.area || "No location", r.price].join(" · "),
    defaults: { title: "", type: "plot", status: "sale", sold: false, area: "", price: "On request", band: "request", detail: "", image_url: "", post_url: "", published: true },
    fields: [
      { key: "title", label: "Title", type: "text", required: true, hint: "Example: 22 Cent Land at ₹300 / sq ft" },
      { key: "type", label: "Type", type: "select", options: TYPES },
      { key: "status", label: "Sale or rent", type: "select", options: [["sale", "For sale"], ["rent", "For rent"]] },
      { key: "area", label: "Location", type: "location", hint: "Pick a town or type a new area. Visitors filter the website by this." },
      { key: "price", label: "Price (as shown)", type: "text", required: true, hint: "Example: ₹10 Lakhs, ₹300 / sq ft, On request" },
      { key: "band", label: "Price group", type: "select", options: BANDS, hint: "Used by the website's price filter." },
      { key: "detail", label: "Short detail", type: "text", hint: "Example: 40 Cents, 1,144 sq ft, Road access" },
      { key: "image_url", label: "Photo", type: "image" },
      { key: "post_url", label: "Instagram post link (optional)", type: "text" },
      { key: "sold", label: "Mark as sold", type: "check", hint: "Shows a Sold tag and replaces the Enquire button." },
      { key: "published", label: "Show on the website", type: "check" },
    ],
  },
  layouts: {
    title: "Currently selling",
    singular: "layout",
    table: "layouts",
    order: [["id", false]],
    name: (r) => r.title,
    image: "image_url",
    gallery: true,
    toggles: [{ key: "published", label: "Visible", tone: "blue" }, { key: "sold", label: "Sold out", tone: "red" }],
    chips: (r) => (r.approval ? [r.approval] : []),
    meta: (r) => [r.area, r.price].filter(Boolean).join(" · "),
    defaults: { title: "", area: "", approval: "", price: "", detail: "", image_url: "", sold: false, published: true },
    fields: [
      { key: "title", label: "Layout name", type: "text", required: true, hint: "Example: Green Garden" },
      { key: "image_url", label: "Layout plan image", type: "image", aspect: 4 / 3, hint: "Use a wide (landscape) picture in the size shown above. After choosing it you can crop it to the frame shown on the website. Visitors can tap it to see it full size." },
      { key: "area", label: "Location", type: "location", hint: "Example: Krishnagiri" },
      { key: "approval", label: "Approval (optional)", type: "text", hint: "Example: DTCP Approved, No. 134/2024" },
      { key: "price", label: "Price (as shown)", type: "text", hint: "Example: From ₹1,800 / sq ft, or leave empty" },
      { key: "detail", label: "Details", type: "textarea", hint: "Number of plots, plot sizes, roads, nearby places. Each line shows on its own line." },
      { key: "sold", label: "Sold out", type: "check", hint: "Shows Sold out and hides the Enquire button." },
      { key: "published", label: "Show on the website", type: "check" },
    ],
  },
  reviews: {
    title: "Reviews",
    singular: "review",
    table: "reviews",
    order: [["id", false]],
    name: (r) => r.name,
    initial: true,
    toggles: [{ key: "published", label: "Visible", tone: "blue" }],
    chips: (r) => (r.source === "customer" && r.published === false ? ["New · waiting for approval"] : []),
    approve: true,
    meta: (r) => `${r.role ? `${r.role} · ` : ""}“${r.text.length > 90 ? `${r.text.slice(0, 90)}…` : r.text}”`,
    defaults: { name: "", role: "", text: "", rating: "5", published: true },
    fields: [
      { key: "name", label: "Customer name", type: "text", required: true },
      { key: "role", label: "What they bought or rented", type: "text", hint: "Example: Plot buyer, Pennagaram" },
      { key: "rating", label: "Star rating", type: "select", options: [["5", "★★★★★  5 stars"], ["4", "★★★★☆  4 stars"], ["3", "★★★☆☆  3 stars"], ["2", "★★☆☆☆  2 stars"], ["1", "★☆☆☆☆  1 star"]] },
      { key: "text", label: "Their words", type: "textarea", required: true, hint: "Use a real customer's own words, with their permission." },
      { key: "published", label: "Show on the website", type: "check" },
    ],
  },
};

const SETTING_GROUPS = [
  {
    title: "Numbers on the home page",
    hint: "Shown in the bar under the hero photo.",
    items: [["years", "Years in the field", "number"], ["plots_sold", "Plots sold", "number"], ["customers", "Happy customers", "number"], ["listed", "Properties listed", "number"]],
  },
  {
    title: "Contact details",
    hint: "Used by the call buttons, the footer and the enquiry form.",
    items: [
      ["phone", "Phone number", "text", "Example: +91 96777 95110"],
      ["whatsapp", "WhatsApp number for enquiries", "text", "Digits only, with country code. Example: 919677795110"],
      ["address", "Address or area", "text"],
    ],
  },
];

// settings that can be emptied again (an empty value means "use the default")
const CLEARABLE = [];

// ---------- helpers ----------

// shrink big phone photos before uploading so the site stays fast
async function shrink(file, max = 1400) {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.85));
    return blob || file;
  } catch {
    return file;
  }
}

async function uploadPhoto(file) {
  const blob = await shrink(file);
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
  if (error) throw error;
  return supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
}

// upload any file (photos are shrunk first; videos go up as they are)
async function uploadAny(file) {
  if ((file.type || "").startsWith("image/")) return uploadPhoto(file);
  const ext = (file.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(path, file, { contentType: file.type || "video/mp4", cacheControl: "31536000" });
  if (error) throw error;
  return supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
}

const when = (iso) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const wa = (p) => `https://wa.me/${p.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`;

const chipTones = { gray: "bg-slate-100 text-slate-600", blue: "bg-blue/10 text-blue", green: "bg-green/10 text-green", amber: "bg-amber-100 text-amber-800", red: "bg-red-100 text-red-700", white: "bg-white/95 text-slate-700 shadow-sm" };
const Chip = ({ tone = "gray", children }) => <span className={`rounded-md px-2 py-0.5 text-[11.5px] font-semibold ${chipTones[tone]}`}>{children}</span>;

function Notice({ children }) {
  return <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">{children}</div>;
}

function Switch({ on, onChange, label, tone = "blue" }) {
  const track = on ? (tone === "red" ? "bg-red-500" : "bg-blue") : "bg-slate-300";
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onChange} className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-600 hover:text-slate-900">
      <span className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${track}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

const avatarTones = ["bg-blue/10 text-blue", "bg-green/10 text-green", "bg-amber-100 text-amber-800", "bg-rose-100 text-rose-700", "bg-violet-100 text-violet-700", "bg-sky-100 text-sky-700"];
const Avatar = ({ name, size = "h-10 w-10" }) => <span className={`flex ${size} shrink-0 items-center justify-center rounded-full text-sm font-semibold ${avatarTones[((name || "?").charCodeAt(0) || 0) % avatarTones.length]}`}>{(name || "?")[0].toUpperCase()}</span>;

// ---------- not set up yet ----------

function NotConfigured() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className={`${panel} w-full max-w-xl p-8`}>
        <img src="/logo-clear.png" alt="" className="h-16 w-auto" />
        <h1 className="mt-5 text-lg font-semibold text-ink">Admin panel is not connected yet</h1>
        <p className="mt-2 leading-relaxed text-slate-600">
          The panel needs a free Supabase project to store its data. Follow <b>README.md</b> in this project folder (about 10 minutes), then restart it.
          The public website keeps working with its built-in content in the meantime.
        </p>
        <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-slate-600">
          <li>Create a Supabase project and run <code className="rounded bg-slate-100 px-1">supabase/schema.sql</code>, then <code className="rounded bg-slate-100 px-1">supabase/seed.sql</code>.</li>
          <li>Create the owner login in Supabase (Authentication → Users).</li>
          <li>Put the project URL and anon key in <code className="rounded bg-slate-100 px-1">.env.local</code>.</li>
        </ol>
      </div>
    </div>
  );
}

// ---------- login ----------

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setErr(error.message || "Wrong email or password.");
    setBusy(false);
  };

  const [show, setShow] = useState(false);
  const points = [["building", "Add properties and photos"], ["mail", "Answer enquiries in one inbox"], ["check", "Mark plots as sold in one tap"]];

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* left: plot photo under a blue wash */}
      <div className="relative hidden overflow-hidden bg-navy text-white lg:block">
        <img src={imgSrc("/media/about/plot.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" onError={(e) => (e.currentTarget.style.display = "none")} />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-[#123f94]/80" />
        <span className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-green/25 blur-3xl" />
        <span className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-blue/30 blur-3xl" />
        <div className="relative flex h-full flex-col p-10 xl:px-14 xl:py-10">
          <img src="/logo-footer.png" alt="City Pin Builders Land & Home's" className="h-[clamp(9rem,33vh,22rem)] w-auto self-center drop-shadow-lg" />

          <div className="my-auto py-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#7be0a4] ring-1 ring-white/15"><span className="h-1.5 w-1.5 rounded-full bg-[#7be0a4]" />Owner admin panel</span>
            <h2 className="mx-auto mt-4 max-w-xl text-[clamp(1.8rem,4.8vh,3.2rem)] font-extrabold leading-[1.1]">Keep your website up to date, <span className="text-[#7be0a4]">without touching any code.</span></h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-white/70">Everything your customers see on the website is managed from here.</p>
          </div>

          <div>
            <div className="grid grid-cols-3 gap-3">
              {points.map(([ic, t]) => (
                <div key={t} className="flex flex-col items-center rounded-2xl bg-white/10 p-3.5 text-center ring-1 ring-white/15 backdrop-blur-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#7be0a4]"><Ic n={ic} s={20} /></span>
                  <p className="mt-2.5 text-[13.5px] font-semibold leading-snug text-white">{t}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-white/50">City Pin Builders Land &amp; Home&apos;s · Dharmapuri, Tamil Nadu</p>
          </div>
        </div>
      </div>

      {/* right: sign-in card */}
      <div className="flex items-center justify-center bg-[#eef3fb] p-5 sm:p-8">
        <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_rgba(15,47,107,0.14)] sm:p-10">
          <img src="/logo-clear.png" alt="City Pin Builders Land & Home's" className="mx-auto mb-5 h-36 w-auto lg:hidden" />
          <h1 className="text-3xl font-extrabold text-navy">Welcome back</h1>
          <p className="mt-1.5 text-slate-500">Sign in to manage your website.</p>
          <div className="mt-8 space-y-5">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Email</label>
              <div className="relative"><Ic n="mail" s={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input className={`${input} !py-3 !pl-11`} type="email" required autoComplete="username" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Password</label>
              <div className="relative">
                <Ic n="lock" s={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className={`${input} !py-3 !pl-11 !pr-11`} type={show ? "text" : "password"} required autoComplete="current-password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"><Ic n="eye" s={18} /></button>
              </div>
            </div>
            {err && <Notice>{err}</Notice>}
            <button className={`${btnPrimary} w-full !py-3.5 text-[15px]`} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          </div>
          <p className="mt-6 text-center text-[12.5px] text-slate-400">Only the website owner can sign in here.</p>
        </form>
      </div>
    </div>
  );
}

// ---------- form field ----------

// Location: choose any location that is already on the website, or add a new one (it then appears in the website's location list)
function LocationPicker({ value, onChange, locations }) {
  const known = locations.includes(value);
  const [adding, setAdding] = useState(false);
  const custom = adding || (!!value && !known);
  return (
    <div className="space-y-2">
      <select className={input} value={custom ? "__new" : value} onChange={(e) => { if (e.target.value === "__new") { setAdding(true); onChange(""); } else { setAdding(false); onChange(e.target.value); } }}>
        <option value="">Choose a location</option>
        {locations.map((l) => (<option key={l} value={l}>{l}</option>))}
        <option value="__new">+ Add a new location…</option>
      </select>
      {custom && <input className={input} autoFocus value={value} onChange={(e) => onChange(e.target.value)} placeholder="Type the new location, e.g. Chennai" />}
    </div>
  );
}

// Crop tool, like a photo editor: the whole picture is shown dimmed, with a bright crop box (the exact shape used on the website).
// Drag inside the box to move it; drag a corner or an edge handle to make it bigger or smaller. Only the boxed part is uploaded.
function CropModal({ file, aspect, onDone, onCancel }) {
  const [img, setImg] = useState(null);
  const [box, setBox] = useState({ x: 0, y: 0, w: 0 }); // crop box in stage pixels (height = w / aspect)
  const drag = useRef(null);
  const stage = useRef(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => setImg(im);
    im.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const MAXW = Math.max(240, Math.min(540, (typeof window !== "undefined" ? window.innerWidth : 600) - 90)), MAXH = 380, MINW = 60;
  const fit = img ? Math.min(MAXW / img.naturalWidth, MAXH / img.naturalHeight, 1.5) : 1;
  const dw = img ? Math.round(img.naturalWidth * fit) : MAXW, dh = img ? Math.round(img.naturalHeight * fit) : 200;
  useEffect(() => {
    if (!img) return;
    const w = Math.min(dw, dh * aspect) * 0.8;
    setBox({ x: (dw - w) / 2, y: (dh - w / aspect) / 2, w });
  }, [img]); // eslint-disable-line react-hooks/exhaustive-deps
  const h = box.w / aspect;
  const pt = (e) => { const r = stage.current.getBoundingClientRect(); return { x: (e.clientX - r.left) * (dw / r.width), y: (e.clientY - r.top) * (dh / r.height) }; };
  const start = (e, mode) => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); drag.current = { mode, p: pt(e), box: { ...box } }; };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const p = pt(e), b = d.box, bh = b.w / aspect;
    if (d.mode === "move") {
      setBox({ ...b, x: Math.min(dw - b.w, Math.max(0, b.x + p.x - d.p.x)), y: Math.min(dh - bh, Math.max(0, b.y + p.y - d.p.y)) });
      return;
    }
    const m = d.mode;
    const sx = m.includes("r") ? 1 : m.includes("l") ? -1 : 0, sy = m.includes("b") ? 1 : m.includes("t") ? -1 : 0;
    // the opposite corner / edge stays put
    const ax = sx > 0 ? b.x : sx < 0 ? b.x + b.w : b.x + b.w / 2;
    const ay = sy > 0 ? b.y : sy < 0 ? b.y + bh : b.y + bh / 2;
    let w;
    if (sx && sy) w = Math.max(Math.abs(p.x - ax), Math.abs(p.y - ay) * aspect);
    else if (sx) w = Math.abs(p.x - ax);
    else w = Math.abs(p.y - ay) * aspect;
    // the most room the box can grow into without leaving the picture
    let room = Infinity;
    if (sx) room = Math.min(room, sx > 0 ? dw - ax : ax); else room = Math.min(room, 2 * Math.min(ax, dw - ax));
    if (sy) room = Math.min(room, (sy > 0 ? dh - ay : ay) * aspect); else room = Math.min(room, 2 * Math.min(ay, dh - ay) * aspect);
    w = Math.min(w, room); w = Math.max(w, Math.min(MINW, room));
    const nh = w / aspect;
    setBox({ x: sx > 0 ? ax : sx < 0 ? ax - w : ax - w / 2, y: sy > 0 ? ay : sy < 0 ? ay - nh : ay - nh / 2, w });
  };
  const end = () => { drag.current = null; };
  const done = () => {
    const k = img.naturalWidth / dw;
    const sw = box.w * k, sh = h * k;
    const ow = Math.min(1600, Math.round(sw)), oh = Math.round(ow / aspect);
    const c = document.createElement("canvas"); c.width = ow; c.height = oh;
    c.getContext("2d").drawImage(img, box.x * k, box.y * k, sw, sh, 0, 0, ow, oh);
    c.toBlob((bl) => onDone(new File([bl], "crop.jpg", { type: "image/jpeg" })), "image/jpeg", 0.92);
  };
  const cur = { tl: "nwse-resize", br: "nwse-resize", tr: "nesw-resize", bl: "nesw-resize", t: "ns-resize", b: "ns-resize", l: "ew-resize", r: "ew-resize" };
  const corner = (m, st) => <span key={m} onPointerDown={(e) => start(e, m)} onPointerMove={move} onPointerUp={end} className="absolute z-10 touch-none" style={{ width: 28, height: 28, cursor: cur[m], ...st }}><span className="absolute h-[18px] w-[18px]" style={{ [m.includes("t") ? "top" : "bottom"]: 6, [m.includes("l") ? "left" : "right"]: 6, borderStyle: "solid", borderColor: "#fff", borderWidth: 0, [m.includes("t") ? "borderTopWidth" : "borderBottomWidth"]: 4, [m.includes("l") ? "borderLeftWidth" : "borderRightWidth"]: 4 }} /></span>;
  const edge = (m, st, bar) => <span key={m} onPointerDown={(e) => start(e, m)} onPointerMove={move} onPointerUp={end} className="absolute z-10 flex touch-none items-center justify-center" style={{ cursor: cur[m], ...st }}><span className="rounded-full bg-white shadow" style={bar} /></span>;
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-[620px] rounded-2xl bg-white p-5 shadow-2xl">
        <div className="text-[15px] font-bold text-ink">Crop the picture</div>
        <p className="mt-1 text-xs text-slate-500">Drag inside the box to move it. Drag its corners or edges to make it bigger or smaller. The box has the same shape as the website, so what is inside is what visitors will see.</p>
        <div className="mt-3 flex justify-center overflow-hidden rounded-lg bg-neutral-900 p-5">
          <div ref={stage} className="relative select-none" style={{ width: dw, height: dh, maxWidth: "100%" }}>
            {img ? <img src={img.src} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full" /> : <div className="p-10 text-center text-sm text-white/60">Loading…</div>}
            {img && (
              <div onPointerDown={(e) => start(e, "move")} onPointerMove={move} onPointerUp={end} className="absolute cursor-move touch-none" style={{ left: `${(box.x / dw) * 100}%`, top: `${(box.y / dh) * 100}%`, width: `${(box.w / dw) * 100}%`, height: `${(h / dh) * 100}%`, boxShadow: "0 0 0 9999px rgba(0,0,0,0.6)", outline: "1px solid rgba(255,255,255,0.9)" }}>
                <span className="pointer-events-none absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)", backgroundSize: "33.333% 33.333%" }} />
                {corner("tl", { left: -8, top: -8 })}{corner("tr", { right: -8, top: -8 })}{corner("bl", { left: -8, bottom: -8 })}{corner("br", { right: -8, bottom: -8 })}
                {edge("t", { left: "50%", top: -10, width: 44, height: 20, transform: "translateX(-50%)" }, { width: 28, height: 4 })}
                {edge("b", { left: "50%", bottom: -10, width: 44, height: 20, transform: "translateX(-50%)" }, { width: 28, height: 4 })}
                {edge("l", { top: "50%", left: -10, height: 44, width: 20, transform: "translateY(-50%)" }, { width: 4, height: 28 })}
                {edge("r", { top: "50%", right: -10, height: 44, width: 20, transform: "translateY(-50%)" }, { width: 4, height: 28 })}
              </div>
            )}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="text-xs text-slate-500">{img ? `${Math.round((box.w / dw) * img.naturalWidth)} × ${Math.round((h / dh) * img.naturalHeight)} px` : ""}</span>
          <div className="flex gap-2">
            <button type="button" className={btnGhost} onClick={onCancel}>Cancel</button>
            <button type="button" className={btnPrimary} disabled={!img} onClick={done}>Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ f, value, onChange, locations }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [cropFile, setCropFile] = useState(null);
  const send = async (file) => {
    setBusy(true); setErr("");
    try { onChange(await uploadPhoto(file)); } catch (x) { setErr(x.message || "Upload failed"); }
    setBusy(false);
  };

  if (f.type === "check") {
    return (
      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3 hover:bg-slate-50">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#1d5bd6]" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
        <span><span className="block text-sm font-semibold text-slate-800">{f.label}</span>{f.hint && <span className="text-xs text-slate-500">{f.hint}</span>}</span>
      </label>
    );
  }

  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">{f.label}{f.required && <span className="text-red-500"> *</span>}</label>
      {f.type === "select" && (
        <select className={input} value={value} onChange={(e) => onChange(e.target.value)}>{f.options.map(([k, n]) => (<option key={k} value={k}>{n}</option>))}</select>
      )}
      {f.type === "text" && <input className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />}
      {f.type === "textarea" && <textarea rows={4} className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />}
      {f.type === "location" && <LocationPicker value={value ?? ""} onChange={onChange} locations={locations} />}
      {f.type === "image" && (
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-slate-400" style={f.aspect ? { height: Math.round(96 / f.aspect) } : undefined}>
            {value ? <img src={imgSrc(value)} alt="" className="h-full w-full object-cover" /> : <Ic n="image" s={26} />}
          </div>
          <div className="min-w-0 flex-1">
            <label className={`${btnGhost} cursor-pointer`}>
              {value ? "Change photo" : "Upload photo"}
              <input type="file" accept="image/*" disabled={busy} className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  if (f.aspect) setCropFile(file); else send(file);
                }} />
            </label>
            {f.aspect && !busy && (
              <p className="mt-2 rounded-lg bg-blue/10 px-2.5 py-1.5 text-xs font-semibold text-blue">
                Best image size: {1600} × {Math.round(1600 / f.aspect)} px (wide, 4:3 shape). Not smaller than {800} × {Math.round(800 / f.aspect)} px.
              </p>
            )}
            {busy && <p className="mt-1.5 text-xs text-slate-500">Uploading…</p>}
            {err && <p className="mt-1.5 text-xs text-red-600">{err}</p>}
            {value && !busy && <button type="button" className="ml-3 text-[13px] font-medium text-red-600 hover:underline" onClick={() => onChange("")}>Remove</button>}
          </div>
          {cropFile && <CropModal file={cropFile} aspect={f.aspect} onCancel={() => setCropFile(null)} onDone={(b) => { setCropFile(null); send(b); }} />}
        </div>
      )}
      {f.hint && <p className="mt-1.5 text-xs text-slate-500">{f.hint}</p>}
    </div>
  );
}

// Link the owner sends to customers. What they write shows up below as "New" until the owner approves it.
function ReviewLink({ notify }) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(`${window.location.origin}/review`), []);
  const copy = async () => { try { await navigator.clipboard.writeText(url); notify("Link copied"); } catch { notify("Select the link and copy it"); } };
  const text = `Thank you for choosing City Pin Builders Land & Home's. Please share your experience here (takes one minute): ${url}`;
  return (
    <div className={`${panel} mb-5 flex flex-wrap items-center gap-4 p-4 sm:p-5`}>
      <div className="min-w-[220px] flex-1">
        <div className="text-[14.5px] font-semibold text-ink">Review form link</div>
        <p className="mt-0.5 text-[13px] text-slate-500">Send this link to your customers. What they write appears below as “New”. Tap Approve to show it on the website.</p>
        <input readOnly value={url} onFocus={(e) => e.target.select()} className={`${input} mt-2.5`} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button className={btnPrimary} onClick={copy}>Copy link</button>
        <a className={btnGhost} href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
        <a className={btnGhost} href="/review" target="_blank" rel="noreferrer">Preview</a>
      </div>
    </div>
  );
}

// ---------- one table: gallery (properties) or list (reviews), plus the add / edit form ----------

function Resource({ cfg, locations, notify, autoOpen }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const [edit, setEdit] = useState(null); // null = closed, {} = new, row = editing
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");

  const load = useCallback(async () => {
    let query = supabase.from(cfg.table).select("*");
    cfg.order.forEach(([c, asc]) => { query = query.order(c, { ascending: asc }); });
    const { data, error } = await query;
    if (error) setErr(error.message); else { setRows(data); setErr(""); }
  }, [cfg]);
  useEffect(() => { load(); }, [load]);

  const open = useCallback((row) => { setEdit(row || {}); setForm(row ? { ...row } : { ...cfg.defaults }); setErr(""); }, [cfg]);
  useEffect(() => { if (autoOpen) open(null); }, [autoOpen, open]);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    const missing = cfg.fields.find((f) => f.required && !String(form[f.key] ?? "").trim());
    if (missing) { setErr(`Please fill in: ${missing.label}`); return; }
    setSaving(true);
    const body = {};
    cfg.fields.forEach((f) => { const v = form[f.key]; body[f.key] = f.type === "check" ? !!v : typeof v === "string" ? v.trim() || (f.required ? "" : null) : v; });
    const { error } = edit.id ? await supabase.from(cfg.table).update(body).eq("id", edit.id) : await supabase.from(cfg.table).insert(body);
    setSaving(false);
    if (error) { setErr(error.message); return; }
    setEdit(null);
    notify(edit.id ? "Changes saved" : `${cfg.singular[0].toUpperCase()}${cfg.singular.slice(1)} added`);
    load();
  };

  const toggle = async (r, key) => { await supabase.from(cfg.table).update({ [key]: !r[key] }).eq("id", r.id); load(); };
  const remove = async (r) => {
    if (!window.confirm(`Delete "${cfg.name(r)}"? This cannot be undone.`)) return;
    const { error } = await supabase.from(cfg.table).delete().eq("id", r.id);
    if (error) setErr(error.message); else { notify("Deleted"); load(); }
  };

  const shown = (rows || []).filter((r) => !q || `${cfg.name(r)} ${cfg.meta(r)}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Ic n="search" s={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className={`${input} !pl-9`} placeholder={`Search ${cfg.title.toLowerCase()}`} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <span className="text-[13px] text-slate-500">{rows ? `${shown.length} ${shown.length === 1 ? cfg.singular : cfg.title.toLowerCase()}` : "Loading…"}</span>
        <button className={`${btnPrimary} ml-auto`} onClick={() => open(null)}><Ic n="plus" s={16} /> Add {cfg.singular}</button>
      </div>
      {err && !edit && <div className="mt-4"><Notice>{err}</Notice></div>}

      {rows && shown.length === 0 && <div className={`${panel} mt-4 px-6 py-14 text-center text-slate-500`}>Nothing here yet. Use “Add {cfg.singular}”.</div>}

      {cfg.gallery ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((r) => (
            <article key={r.id} className={`${panel} group overflow-hidden transition-shadow hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_18px_40px_rgba(15,47,107,0.12)] ${r.published === false ? "opacity-70" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                {r[cfg.image] ? <img src={imgSrc(r[cfg.image])} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" /> : <div className="flex h-full items-center justify-center text-slate-300"><Ic n="image" s={40} /></div>}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">{cfg.chips(r).map((c) => (<Chip key={c} tone="white">{c}</Chip>))}</div>
                {(r.sold || r.published === false) && <div className="absolute right-3 top-3 flex gap-1.5">{r.sold && <Chip tone="red">Sold</Chip>}{r.published === false && <Chip>Hidden</Chip>}</div>}
                {r.price && <span className="absolute bottom-3 left-3 rounded-lg bg-white px-2.5 py-1 text-[13px] font-bold text-navy shadow-sm">{r.price}</span>}
              </div>
              <div className="px-4 pt-3.5">
                <h3 className="line-clamp-2 min-h-[2.6rem] text-[15px] font-semibold leading-snug text-ink">{cfg.name(r)}</h3>
                {cfg.noLocation ? <p className="mt-1 truncate text-[13px] text-slate-500">{r.post_url}</p> : <p className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-500"><Ic n="pin" s={14} className="text-slate-400" />{r.area || "No location"}{r.detail ? ` · ${r.detail}` : ""}</p>}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">{cfg.toggles.map((t) => (<Switch key={t.key} on={!!r[t.key]} tone={t.tone} label={t.label} onChange={() => toggle(r, t.key)} />))}</div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button className={`${btnGhost} !px-2.5 !py-1.5`} onClick={() => open(r)} aria-label={`Edit ${cfg.name(r)}`} title="Edit"><Ic n="pencil" s={15} /></button>
                  <button className={`${btnDanger} !px-2.5 !py-1.5`} onClick={() => remove(r)} aria-label={`Delete ${cfg.name(r)}`} title="Delete"><Ic n="trash" s={15} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={`${panel} mt-4 overflow-hidden`}>
          {shown.map((r) => (
            <div key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-slate-100 px-4 py-3.5 last:border-b-0 hover:bg-slate-50/70">
              {cfg.initial && <Avatar name={cfg.name(r)} />}
              <div className="min-w-[200px] flex-1">
                <div className="flex flex-wrap items-center gap-2"><span className="text-[14.5px] font-semibold text-ink">{cfg.name(r)}</span>{cfg.table === "reviews" && <span className="text-[15px] leading-none tracking-tight text-amber-400" aria-label={`${r.rating || 5} out of 5 stars`}>{"★".repeat(r.rating || 5)}<span className="text-slate-300">{"★".repeat(5 - (r.rating || 5))}</span></span>}{cfg.chips(r).map((c) => (<Chip key={c}>{c}</Chip>))}</div>
                <div className="mt-0.5 text-[13px] text-slate-500">{cfg.meta(r)}</div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {cfg.approve && r.source === "customer" && r.published === false && <button className={`${btnPrimary} !px-3 !py-1.5`} onClick={async () => { await toggle(r, "published"); notify("Approved: now showing on the website"); }}>Approve</button>}
                {cfg.toggles.map((t) => (<Switch key={t.key} on={!!r[t.key]} tone={t.tone} label={t.label} onChange={() => toggle(r, t.key)} />))}
                <div className="flex items-center gap-1.5">
                  <button className={`${btnGhost} !px-3 !py-1.5`} onClick={() => open(r)}><Ic n="pencil" s={14} /> Edit</button>
                  <button className={`${btnDanger} !px-2.5 !py-1.5`} onClick={() => remove(r)} aria-label={`Delete ${cfg.name(r)}`} title="Delete"><Ic n="trash" s={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {edit && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 sm:p-8" onClick={() => setEdit(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-base font-semibold text-ink">{edit.id ? "Edit" : "Add"} {cfg.singular}</h2>
              <button type="button" className="flex h-8 w-8 items-center justify-center rounded-md text-xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700" onClick={() => setEdit(null)} aria-label="Close">×</button>
            </div>
            <div className="space-y-4 px-6 py-5">
              {cfg.fields.map((f) => (<Field key={f.key} f={f} value={form[f.key]} onChange={set(f.key)} locations={locations} />))}
              {err && <Notice>{err}</Notice>}
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
              <button type="button" className={btnGhost} onClick={() => setEdit(null)}>Cancel</button>
              <button className={btnPrimary} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// ---------- enquiries: a board with three columns ----------

const COLUMNS = [
  ["new", "New", "bg-blue", "Need a call", "bg-blue/[0.06]", "border-t-blue"],
  ["called", "Called", "bg-amber-400", "Waiting on them", "bg-amber-50", "border-t-amber-400"],
  ["closed", "Closed", "bg-slate-400", "Done", "bg-slate-100", "border-t-slate-400"],
];

function Enquiries({ notify }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const [view, setView] = useState("all"); // all | buy | sell

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("enquiries").select("*").order("id", { ascending: false });
    if (error) setErr(error.message); else { setRows(data); setErr(""); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const setStatus = async (r, status) => { await supabase.from("enquiries").update({ status }).eq("id", r.id); load(); };
  const remove = async (r) => {
    if (!window.confirm("Delete this enquiry? This cannot be undone.")) return;
    await supabase.from("enquiries").delete().eq("id", r.id);
    notify("Deleted");
    load();
  };

  const isSell = (r) => r.kind === "Sell my property";
  const counts = { all: (rows || []).length, sell: (rows || []).filter(isSell).length };
  counts.buy = counts.all - counts.sell;
  const pills = [["all", "All enquiries"], ["buy", "Buying or renting"], ["sell", "Sell my property"]];

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {pills.map(([k, n]) => (
          <button key={k} onClick={() => setView(k)} aria-pressed={view === k}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${view === k ? (k === "sell" ? "bg-green text-white shadow-md" : "bg-blue text-white shadow-md") : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-[#eef3fb]"}`}>
            {n}<span className={`rounded-full px-2 py-0.5 text-[11px] ${view === k ? "bg-white/25" : "bg-slate-100 text-slate-600"}`}>{counts[k]}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-slate-500">{rows ? (view === "sell" ? "People who want to sell their property to you or through you. " : view === "buy" ? "People looking to buy or rent. " : "") + `${(rows || []).filter((r) => view === "all" || (view === "sell") === isSell(r)).length} shown. Move each one along as you deal with it.` : "Loading…"}</p>
        <button className={`${btnGhost} !py-1.5`} onClick={load}>Refresh</button>
      </div>
      {err && <div className="mt-4"><Notice>{err}</Notice></div>}

      <div className="mt-4 grid gap-5 lg:grid-cols-3">
        {COLUMNS.map(([key, name, dot, sub, tint, edge], ci) => {
          const list = (rows || []).filter((r) => r.status === key && (view === "all" || (view === "sell") === isSell(r)));
          return (
            <section key={key} className={`rounded-2xl border-t-[3px] p-3 ${tint} ${edge}`}>
              <div className="flex items-center gap-2 px-1.5 pb-3 pt-1">
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                <h2 className="text-sm font-semibold text-ink">{name}</h2>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600">{list.length}</span>
                <span className="ml-auto text-xs text-slate-500">{sub}</span>
              </div>
              <div className="space-y-3">
                {rows && list.length === 0 && <div className="rounded-lg border border-dashed border-slate-300 px-4 py-8 text-center text-[13px] text-slate-500">Nothing here</div>}
                {list.map((r) => (
                  <article key={r.id} className={`rounded-xl border bg-white p-3.5 ${isSell(r) ? "border-green/50 ring-1 ring-green/30" : "border-slate-200/70"} shadow-[0_1px_2px_rgba(16,24,40,0.05),0_6px_16px_rgba(15,47,107,0.06)]`}>
                    <div className="flex items-start gap-3">
                      <Avatar name={r.name} size="h-9 w-9" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold text-ink">{r.name || "No name"}</div>
                        <div className="text-xs text-slate-500">{when(r.created_at)}</div>
                      </div>
                      {r.kind && (isSell(r) ? <span className="rounded-full bg-green px-2.5 py-0.5 text-[11px] font-bold text-white">{r.kind}</span> : <Chip>{r.kind}</Chip>)}
                    </div>
                    {r.message && <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-slate-600">{r.message}</p>}
                    <div className="mt-1 text-[13px] font-medium tabular-nums text-slate-700">{r.phone}</div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <a className={`${btnPrimary} !px-3 !py-1.5`} href={`tel:${r.phone}`}><Ic n="phone" s={14} /> Call</a>
                      <a className={`${btnGhost} !px-3 !py-1.5`} href={wa(r.phone)} target="_blank" rel="noreferrer"><Ic n="chat" s={14} /> WhatsApp</a>
                    </div>
                    <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
                      {ci > 0 && <button onClick={() => setStatus(r, COLUMNS[ci - 1][0])} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-ink"><Ic n="left" s={14} /> {COLUMNS[ci - 1][1]}</button>}
                      {ci < COLUMNS.length - 1 && <button onClick={() => setStatus(r, COLUMNS[ci + 1][0])} className="inline-flex items-center gap-1 text-xs font-semibold text-blue hover:underline">Mark {COLUMNS[ci + 1][1].toLowerCase()} <Ic n="right" s={14} /></button>}
                      <button className="ml-auto text-slate-400 hover:text-red-600" onClick={() => remove(r)} aria-label="Delete enquiry" title="Delete"><Ic n="trash" s={15} /></button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

// ---------- a single photo or video upload used on the Settings page ----------

function MediaInput({ kind, value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-slate-400">
        {value ? (kind === "video" ? <video src={imgSrc(value)} muted className="h-full w-full object-cover" /> : <img src={imgSrc(value)} alt="" className="h-full w-full object-cover" />) : <Ic n={kind === "video" ? "play" : "image"} s={26} />}
      </div>
      <div className="min-w-0 flex-1">
        <label className={`${btnGhost} cursor-pointer`}>
          {value ? `Change ${kind}` : `Upload ${kind}`}
          <input type="file" accept={kind === "video" ? "video/*" : "image/*"} disabled={busy} className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setBusy(true); setErr("");
              try { onChange(await uploadAny(file)); } catch (x) { setErr(x.message || "Upload failed"); }
              setBusy(false);
            }} />
        </label>
        {busy && <p className="mt-1.5 text-xs text-slate-500">Uploading… a video can take a minute.</p>}
        {err && <p className="mt-1.5 text-xs text-red-600">{err}</p>}
        {value && !busy && <button type="button" className="ml-3 text-[13px] font-medium text-red-600 hover:underline" onClick={() => onChange("")}>Remove</button>}
      </div>
    </div>
  );
}

// ---------- the video tile on the home page (its own page) ----------

function HomeVideo({ notify }) {
  const [vals, setVals] = useState(null);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);
  const KEYS = ["talk_reel", "talk_video", "talk_cover", "talk_caption"];

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("site_settings").select("key,value").in("key", ["talk_reel", "talk_video", "talk_cover", "talk_caption"]);
      if (error) { setErr(error.message); setVals({}); return; }
      setVals(Object.fromEntries((data || []).filter((x) => KEYS.includes(x.key)).map((x) => [x.key, x.value])));
    })();
  }, []);

  const put = async (k, v) => {
    const { error } = await supabase.from("site_settings").upsert({ key: k, value: v }, { onConflict: "key" });
    if (error) { setErr(error.message); return false; }
    setErr(""); return true;
  };
  // uploads and Remove are saved the moment they finish
  const media = (k) => async (v) => { setVals((p) => ({ ...p, [k]: v })); if (await put(k, v)) notify(v ? "Saved. It is now on the website." : "Removed from the website."); };
  const saveText = async (e) => {
    e.preventDefault();
    setSaving(true);
    const a = await put("talk_reel", (vals.talk_reel || "").trim());
    const b = await put("talk_caption", (vals.talk_caption || "").trim());
    setSaving(false);
    if (a && b) notify("Saved. The website shows it within a minute.");
  };

  if (!vals) return <p className="text-slate-500">Loading…</p>;
  return (
    <div className="max-w-5xl space-y-8">
    <div>
      <h2 className="mb-3 text-[15px] font-bold text-navy">Video tile on the right: “Watch: who we are”</h2>
    <div className="grid gap-5 lg:grid-cols-2">
      <section className={`${panel} self-start`}>
        <div className="border-b border-slate-100 px-6 py-4">
          <h3 className="text-[15px] font-semibold text-ink">Recorded video</h3>
          <p className="mt-0.5 text-[13px] text-slate-500">Plays by itself on the home page (muted, looping). Visitors tap it to hear the sound.</p>
        </div>
        <div className="space-y-5 px-6 py-5">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Video file</label>
            <MediaInput kind="video" value={vals.talk_video ?? ""} onChange={media("talk_video")} />
            <p className="mt-1.5 text-xs text-slate-500">MP4 under 50 MB works best. Saved as soon as the upload finishes.</p>
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Cover photo (optional)</label>
            <MediaInput kind="image" value={vals.talk_cover ?? ""} onChange={media("talk_cover")} />
            <p className="mt-1.5 text-xs text-slate-500">Shown until the video starts.</p>
          </div>
        </div>
      </section>

      <form onSubmit={saveText} className={`${panel} self-start`}>
        <div className="border-b border-slate-100 px-6 py-4">
          <h3 className="text-[15px] font-semibold text-ink">Instagram reel and caption</h3>
          <p className="mt-0.5 text-[13px] text-slate-500">Use a reel link instead of a file. If a video file is uploaded, the file is used.</p>
        </div>
        <div className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Instagram reel link</label>
            <input className={input} value={vals.talk_reel ?? ""} onChange={(e) => setVals({ ...vals, talk_reel: e.target.value })} placeholder="https://www.instagram.com/reel/AbC123/" />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Caption on the tile</label>
            <input className={input} value={vals.talk_caption ?? ""} onChange={(e) => setVals({ ...vals, talk_caption: e.target.value })} placeholder="Watch: who we are" />
          </div>
          {err && <Notice>{err}</Notice>}
          <button className={btnPrimary} disabled={saving}>{saving ? "Saving…" : "Save link and caption"}</button>
        </div>
      </form>
    </div>
    </div>
    <HomeTiles notify={notify} />
    </div>
  );
}

// one picker for a tile: the owner chooses a photo OR a video, and the right kind is detected
function TileMedia({ video, image, onPick, onClear }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const cur = video || image;
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-slate-400">
        {video ? <video src={imgSrc(video)} muted autoPlay loop playsInline className="h-full w-full object-cover" /> : image ? <img src={imgSrc(image)} alt="" className="h-full w-full object-cover" /> : <Ic n="image" s={28} />}
      </div>
      <div className="min-w-0 flex-1">
        <label className={`${btnGhost} cursor-pointer`}>
          {cur ? "Change photo or video" : "Upload photo or video"}
          <input type="file" accept="image/*,video/*" disabled={busy} className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              setBusy(true); setErr("");
              try { await onPick(await uploadAny(file), (file.type || "").startsWith("video/")); } catch (x) { setErr(x.message || "Upload failed"); }
              setBusy(false);
            }} />
        </label>
        {busy && <p className="mt-1.5 text-xs text-slate-500">Uploading… a video can take a minute.</p>}
        {err && <p className="mt-1.5 text-xs text-red-600">{err}</p>}
        {cur && !busy && <button type="button" className="ml-3 text-[13px] font-medium text-red-600 hover:underline" onClick={onClear}>Remove</button>}
        {!cur && !busy && <p className="mt-1.5 text-xs text-slate-500">Showing the original picture.</p>}
        {video && !busy && <p className="mt-1.5 text-xs text-green">Video: plays by itself on the website.</p>}
      </div>
    </div>
  );
}

// the four photo / video tiles in the home page grid (the "Watch: who we are" tile is managed above)
const GRID_TILES = [
  [1, "Ready plots", "Tall tile on the left"],
  [2, "Future homes on your plot", "Wide tile at the top"],
  [3, "Our new layout", "Small tile, bottom row"],
  [4, "Farm land", "Small tile, bottom row"],
];

function HomeTiles({ notify }) {
  const [vals, setVals] = useState(null);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);
  const KEYS = GRID_TILES.flatMap(([n]) => [`tile${n}_video`, `tile${n}_image`, `tile${n}_caption`, `tile${n}_detail`]);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("site_settings").select("key,value").in("key", KEYS);
      if (error) { setErr(error.message); setVals({}); return; }
      setVals(Object.fromEntries((data || []).map((x) => [x.key, x.value])));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const put = async (k, v) => {
    const { error } = await supabase.from("site_settings").upsert({ key: k, value: v }, { onConflict: "key" });
    if (error) { setErr(error.message); return false; }
    setErr(""); return true;
  };
  // choosing a video replaces any photo and the other way round; Remove goes back to the original picture
  const pick = (n) => async (url, isVideo) => {
    const next = { [`tile${n}_video`]: isVideo ? url : "", [`tile${n}_image`]: isVideo ? "" : url };
    setVals((p) => ({ ...p, ...next }));
    const a = await put(`tile${n}_video`, next[`tile${n}_video`]);
    const b = await put(`tile${n}_image`, next[`tile${n}_image`]);
    if (a && b) notify("Saved. It is now on the website.");
  };
  const clear = (n) => async () => {
    setVals((p) => ({ ...p, [`tile${n}_video`]: "", [`tile${n}_image`]: "" }));
    const a = await put(`tile${n}_video`, ""); const b = await put(`tile${n}_image`, "");
    if (a && b) notify("Back to the original picture.");
  };
  const saveOne = async (n) => {
    const a = await put(`tile${n}_caption`, (vals[`tile${n}_caption`] || "").trim());
    const b = await put(`tile${n}_detail`, (vals[`tile${n}_detail`] || "").trim());
    if (a && b) notify("Saved.");
  };
  const saveCaptions = async (e) => {
    e.preventDefault();
    setSaving(true);
    let ok = true;
    for (const [n] of GRID_TILES) {
      ok = (await put(`tile${n}_caption`, (vals[`tile${n}_caption`] || "").trim())) && ok;
      ok = (await put(`tile${n}_detail`, (vals[`tile${n}_detail`] || "").trim())) && ok;
    }
    setSaving(false);
    if (ok) notify("Titles saved. The website shows them within a minute.");
  };

  if (!vals) return <p className="text-slate-500">Loading…</p>;
  return (
    <form onSubmit={saveCaptions}>
      <h2 className="mb-1 text-[15px] font-bold text-navy">Photo and video tiles</h2>
      <p className="mb-3 text-[13px] text-slate-500">Change the picture and the title of any tile. Upload a photo or a video: a video plays by itself on the website (muted, looping). Titles and details save when you click away from the box. Remove the upload to go back to the original picture.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {GRID_TILES.map(([n, name, where]) => (
          <section key={n} className={`${panel} self-start`}>
            <div className="border-b border-slate-100 px-5 py-3.5">
              <h3 className="text-[14.5px] font-semibold text-ink">{name}</h3>
              <p className="text-xs text-slate-500">{where}</p>
            </div>
            <div className="space-y-4 px-5 py-4">
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Photo or video</label>
                <TileMedia video={vals[`tile${n}_video`] ?? ""} image={vals[`tile${n}_image`] ?? ""} onPick={pick(n)} onClear={clear(n)} />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Title on the tile</label>
                <input className={input} value={vals[`tile${n}_caption`] ?? ""} onChange={(e) => setVals({ ...vals, [`tile${n}_caption`]: e.target.value })} onBlur={() => saveOne(n)} placeholder={name} />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Details shown when a visitor taps the tile</label>
                <textarea rows={3} className={input} value={vals[`tile${n}_detail`] ?? ""} onChange={(e) => setVals({ ...vals, [`tile${n}_detail`]: e.target.value })} onBlur={() => saveOne(n)} placeholder="Size, price, location, approval... Leave empty for the standard text." />
              </div>
            </div>
          </section>
        ))}
      </div>
      {err && <div className="mt-4"><Notice>{err}</Notice></div>}
      <button className={`${btnPrimary} mt-5`} disabled={saving}>{saving ? "Saving…" : "Save all titles"}</button>
    </form>
  );
}

// ---------- site numbers and contact details ----------

function Settings({ notify }) {
  const [vals, setVals] = useState(null);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("site_settings").select("key,value");
      if (error) { setErr(error.message); setVals({}); return; }
      setVals(Object.fromEntries((data || []).map((x) => [x.key, x.value])));
    })();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    const rows = SETTING_GROUPS.flatMap((g) => g.items).filter(([k]) => CLEARABLE.includes(k) || String(vals[k] ?? "").trim() !== "").map(([k]) => ({ key: k, value: String(vals[k] ?? "").trim() }));
    const { error } = await supabase.from("site_settings").upsert(rows, { onConflict: "key" });
    setSaving(false);
    if (error) setErr(error.message); else { setErr(""); notify("Settings saved. The website shows them within a minute."); }
  };

  if (!vals) return <p className="text-slate-500">Loading…</p>;
  return (
    <form onSubmit={save} className="grid max-w-5xl gap-5 lg:grid-cols-2">
      {SETTING_GROUPS.map((g) => (
        <section key={g.title} className={`${panel} self-start`}>
          <div className="border-b border-slate-100 px-6 py-4">
            <h3 className="text-[15px] font-semibold text-ink">{g.title}</h3>
            <p className="mt-0.5 text-[13px] text-slate-500">{g.hint}</p>
          </div>
          <div className={`grid gap-4 px-6 py-5 ${g.items.every((i) => i[2] === "number") ? "sm:grid-cols-2" : ""}`}>
            {g.items.map(([k, name, type, hint]) => (
              <div key={k}>
                <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">{name}</label>
                {type === "video" || type === "image" ? (
                  <MediaInput kind={type} value={vals[k] ?? ""} onChange={async (v) => {
                    // a finished upload (or Remove) is saved straight away, so it can't be forgotten
                    setVals((p) => ({ ...p, [k]: v }));
                    const { error } = await supabase.from("site_settings").upsert({ key: k, value: v }, { onConflict: "key" });
                    if (error) setErr(error.message); else { setErr(""); notify(v ? "Saved. It is now on the website." : "Removed from the website."); }
                  }} />
                ) : (
                  <input className={input} type={type} inputMode={type === "number" ? "numeric" : undefined} value={vals[k] ?? ""} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} />
                )}
                {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="lg:col-span-2">
        {err && <div className="mb-4"><Notice>{err}</Notice></div>}
        <button className={btnPrimary} disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
      </div>
    </form>
  );
}

// ---------- overview ----------

// small bar chart of enquiries per day
function Bars({ days }) {
  const max = Math.max(1, ...days.map((d) => d.n));
  return (
    <div className="flex h-32 items-end gap-1.5">
      {days.map((d, i) => (
        <div key={i} className="group relative flex h-full flex-1 items-end" title={`${d.d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}: ${d.n}`}>
          <div className={`w-full rounded-full transition-colors ${d.n ? (d.n === max ? "bg-green" : "bg-blue") : "bg-black/[0.07]"}`} style={{ height: `${d.n ? Math.max(16, (d.n / max) * 100) : 7}%` }} />
        </div>
      ))}
    </div>
  );
}

function Ring({ pct }) {
  const r = 22, c = 2 * Math.PI * r;
  return (
    <span className="relative flex h-[58px] w-[58px] shrink-0 items-center justify-center">
      <svg width="58" height="58" viewBox="0 0 58 58" className="-rotate-90" aria-hidden>
        <circle cx="29" cy="29" r={r} fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="5" />
        <circle cx="29" cy="29" r={r} fill="none" stroke="#1fa05a" strokeWidth="5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, pct / 100))} />
      </svg>
      <span className="absolute text-[13px] font-bold tabular-nums text-ink">{pct}%</span>
    </span>
  );
}

const pillLime = "inline-flex items-center justify-center gap-1.5 rounded-xl bg-green px-4 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#188a4c]";
const card = "rounded-3xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";

function Overview({ go }) {
  const [s, setS] = useState(null);
  const [todo, setTodo] = useState([]);
  const [props, setProps] = useState([]);
  const [days, setDays] = useState([]);
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    (async () => {
      const [p, e, r] = await Promise.all([
        supabase.from("properties").select("id,title,price,area,detail,image_url,sold,published,status").order("id", { ascending: false }),
        supabase.from("enquiries").select("id,name,phone,kind,message,status,created_at").order("id", { ascending: false }),
        supabase.from("reviews").select("id,published"),
      ]);
      const pr = p.data || [], enq = e.data || [], rev = r.data || [];
      setS({
        total: pr.length,
        available: pr.filter((x) => !x.sold && x.published).length,
        sold: pr.filter((x) => x.sold).length,
        fresh: enq.filter((x) => x.status === "new").length,
        reviews: rev.filter((x) => x.published).length,
        enquiries: enq.length,
      });
      setTodo(enq.filter((x) => x.status === "new").slice(0, 6));
      setLatest(enq.slice(0, 3));
      setProps(pr.slice(0, 5));
      const d = Array.from({ length: 14 }, (_, i) => { const t = new Date(); t.setHours(0, 0, 0, 0); t.setDate(t.getDate() - (13 - i)); return { d: t, n: 0 }; });
      enq.forEach((x) => { const t = new Date(x.created_at); t.setHours(0, 0, 0, 0); const slot = d.find((y) => y.d.getTime() === t.getTime()); if (slot) slot.n += 1; });
      setDays(d);
    })();
  }, []);

  const fresh = s?.fresh ?? 0;
  const week = days.slice(-7).reduce((t, x) => t + x.n, 0);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  const rings = [
    ["Live", "Properties on the website", s ? pct(s.available, s.total) : 0, s ? `${s.available} of ${s.total} properties are live` : "", "Manage", "properties"],
    ["Sold", "Marked as sold", s ? pct(s.sold, s.total) : 0, s ? `${s.sold} ${s.sold === 1 ? "property" : "properties"} sold` : "", "View", "properties"],
    ["Enquiries", "Already handled", s ? pct(s.enquiries - fresh, s.enquiries) : 0, s ? `${fresh} still ${fresh === 1 ? "needs" : "need"} a call` : "", "Open", "enquiries"],
  ];

  return (
    <div className="space-y-7">
      <section>
        <p className="text-[13px] font-medium text-slate-500">{today}</p>
        <h2 className="mt-1 text-[34px] font-extrabold leading-[1.12] tracking-tight text-navy sm:text-[44px]">Welcome back!<br />What do you want to <span className="text-blue">update</span> today?</h2>
        <p className="mt-3 max-w-md text-[15px] text-slate-500">{s ? (fresh > 0 ? `${fresh} new ${fresh === 1 ? "enquiry is" : "enquiries are"} waiting for a call${week ? `, ${week} came in this week` : ""}.` : "You are all caught up. No new enquiries.") : "Loading…"}</p>
      </section>


      <section className="grid gap-4 md:grid-cols-3">
        {rings.map(([name, sub, p, note, cta, tab]) => (
          <div key={name} className={`${card} p-5`}>
            <div className="flex items-center gap-3.5">
              <Ring pct={p} />
              <div className="min-w-0"><div className="text-[11px] font-bold uppercase tracking-wider text-green">{name}</div><div className="text-[16px] font-bold text-navy">{sub}</div></div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3"><span className="text-[13px] text-slate-500">{note}</span><button className={pillLime} onClick={() => go(tab)}>{cta}</button></div>
          </div>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_330px]">
        <div className="min-w-0 space-y-6">
          <section className={`${card} p-5 sm:p-6`}>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-[20px] font-bold text-navy">To call back <span className="h-1.5 w-1.5 rounded-full bg-blue" /></h2>
              <button className="text-[13px] font-semibold text-slate-500 hover:text-ink" onClick={() => go("enquiries")}>Open board →</button>
            </div>
            {todo.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-[#eef3fb] px-4 py-10 text-center text-slate-500">All caught up. New enquiries from the website appear here.</p>
            ) : (
              <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
                {todo.map((r, i) => (
                  <article key={r.id} className={`flex w-[270px] shrink-0 flex-col rounded-3xl p-4 ${i === 0 ? "bg-navy text-white shadow-[0_14px_28px_rgba(0,0,0,0.18)]" : "bg-[#eef3fb] text-ink"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0"><div className="truncate text-[16px] font-bold">{r.name || "No name"}</div><div className={`text-xs ${i === 0 ? "text-white/60" : "text-slate-500"}`}>{when(r.created_at)}</div></div>
                      {r.kind && <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${i === 0 ? "bg-white text-ink" : "bg-white text-slate-600"}`}>{r.kind}</span>}
                    </div>
                    <p className={`mt-3 line-clamp-2 min-h-[2.6rem] text-[13px] leading-relaxed ${i === 0 ? "text-white/75" : "text-slate-600"}`}>{r.message || r.phone}</p>
                    <div className="mt-4 flex gap-2">
                      <a className={`flex-1 ${pillLime}`} href={`tel:${r.phone}`}><Ic n="phone" s={14} /> Call</a>
                      <a className={`flex-1 rounded-xl px-3 py-1.5 text-center text-[13px] font-semibold ${i === 0 ? "bg-white/15 text-white hover:bg-white/25" : "bg-white text-ink hover:bg-slate-50"}`} href={wa(r.phone)} target="_blank" rel="noreferrer">WhatsApp</a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className={`${card} p-5 sm:p-6`}>
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold text-navy">Your properties</h2>
              <button className="text-[13px] font-semibold text-slate-500 hover:text-ink" onClick={() => go("properties")}>Manage all →</button>
            </div>
            <div className="mt-4 space-y-3">
              {props.map((r) => (
                <button key={r.id} onClick={() => go("properties")} className="flex w-full items-center gap-4 rounded-2xl bg-[#eef3fb] p-3 text-left transition-colors hover:bg-[#e3ebf8]">
                  <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white">{r.image_url ? <img src={imgSrc(r.image_url)} alt="" className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-slate-300"><Ic n="image" s={22} /></span>}</span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-bold text-navy">{r.title}</span><span className="block truncate text-[12.5px] text-slate-500">{r.area || "No location"}{r.detail ? ` · ${r.detail}` : ""}</span></span>
                  <span className="hidden text-[13px] font-semibold text-navy sm:block">{r.price}</span>
                  <span className={`rounded-full px-3 py-1 text-[11.5px] font-bold ${r.sold ? "bg-red-100 text-red-700" : r.published === false ? "bg-slate-200 text-slate-600" : "bg-green/15 text-green"}`}>{r.sold ? "Sold" : r.published === false ? "Hidden" : "Live"}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className={`${card} p-5`}>
            <h2 className="text-[20px] font-bold text-navy">Enquiries</h2>
            <p className="mt-0.5 text-[13px] text-slate-500">{s ? `${week} in the last 7 days · ${s.enquiries} in total` : ""}</p>
            <div className="mt-5">{days.length > 0 && <Bars days={days} />}</div>
            <div className="mt-2 flex justify-between text-[11.5px] text-slate-400">{days.length > 0 && <><span>{days[0].d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span><span>Today</span></>}</div>
          </section>

          <section className={`${card} p-5`}>
            <div className="flex items-center justify-between"><h2 className="text-[20px] font-bold text-navy">Latest</h2><button className="text-[13px] font-semibold text-slate-500 hover:text-ink" onClick={() => go("enquiries")}>All</button></div>
            <div className="mt-3 space-y-2.5">
              {latest.length === 0 && <p className="rounded-2xl bg-[#eef3fb] px-4 py-6 text-center text-[13px] text-slate-500">No enquiries yet.</p>}
              {latest.map((r) => (
                <div key={r.id} className="rounded-2xl bg-[#eef3fb] p-3.5">
                  <div className="flex items-center justify-between gap-2"><span className="truncate text-[14px] font-bold text-navy">{r.name || "No name"}</span><span className="shrink-0 text-[11.5px] text-slate-500">{when(r.created_at)}</span></div>
                  <p className="mt-0.5 line-clamp-1 text-[12.5px] text-slate-500">{r.kind ? `${r.kind} · ` : ""}{r.message || r.phone}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} p-5`}>
            <h2 className="text-[20px] font-bold text-navy">Website</h2>
            <p className="mt-1 flex items-center gap-2 text-[13px] text-slate-500"><span className="h-2 w-2 rounded-full bg-[#7ac143]" />Changes go live within a minute.</p>
            <div className="mt-4 flex gap-2">
              <a href={SITE_URL || "/"} target="_blank" rel="noreferrer" className="flex-1 rounded-xl border border-black/15 px-3 py-2 text-center text-[13px] font-semibold text-ink hover:bg-[#eef3fb]">View website</a>
              <button onClick={() => go("settings")} className={`flex-1 ${pillLime} !py-2`}>Edit phone</button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

// ---------- the signed-in panel: floating sidebar card + one big rounded workspace ----------

const TABS = [
  ["overview", "Dashboard", "home", "Dashboard", "How your website is doing today."],
  ["properties", "Properties", "building", "Properties", "Plots, land and houses shown on the website."],
  ["layouts", "Currently selling", "pin", "Currently selling", "Layouts shown under the top banner of your website."],
  ["homevideo", "Home gallery", "play", "Home gallery", "The photo and video tiles shown on the home page."],
  ["enquiries", "Enquiries", "mail", "Enquiries", "People who sent the website form."],
  ["reviews", "Reviews", "star", "Reviews", "What customers say about you."],
  ["settings", "Settings", "gear", "Settings", "Numbers, phone number and address."],
];

function AccountMenu({ email }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Account" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue text-sm font-semibold text-white">{(email || "?")[0].toUpperCase()}</button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-black/10 bg-white p-1.5 text-ink shadow-lg">
            <div className="truncate px-3 py-2 text-xs text-slate-500">{email}</div>
            <a href={SITE_URL || "/"} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"><Ic n="external" s={16} /> View website</a>
            <button onClick={() => supabase.auth.signOut()} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"><Ic n="out" s={16} /> Sign out</button>
          </div>
        </>
      )}
    </div>
  );
}

function Panel({ session }) {
  const [tab, setTab] = useState("overview");
  const [intent, setIntent] = useState(0); // changes when a shortcut wants a form opened
  const [locations, setLocations] = useState([]);
  const [fresh, setFresh] = useState(0);
  const [toast, setToast] = useState("");

  useEffect(() => {
    Promise.all([supabase.from("properties").select("area"), supabase.from("layouts").select("area")]).then(([p, l]) =>
      setLocations([...new Set([...["Dharmapuri", "Krishnagiri", "Salem", "Hosur"], ...(p.data || []).map((r) => r.area), ...(l.data || []).map((r) => r.area)].filter(Boolean))]));
  }, [tab]);
  useEffect(() => {
    supabase.from("enquiries").select("id,status").then(({ data }) => setFresh((data || []).filter((x) => x.status === "new").length));
  }, [tab]);

  const notify = (m) => { setToast(m); setTimeout(() => setToast(""), 3000); };
  const go = (t, openForm = false) => { setTab(t); setIntent(openForm ? Date.now() : 0); window.scrollTo({ top: 0 }); };
  const cur = TABS.find((t) => t[0] === tab);
  const email = session.user.email;

  return (
    <div className="min-h-screen gap-5 p-2.5 md:flex md:p-5">
      {/* floating sidebar card (computer) */}
      <aside className="sticky top-5 hidden h-[calc(100vh-2.5rem)] w-[264px] shrink-0 flex-col overflow-y-auto overscroll-contain rounded-[2rem] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex">
        <img src="/logo-clear.png" alt="City Pin Builders Land & Home's" className="mx-auto w-[clamp(110px,20vh,176px)] max-w-full shrink-0" />
        <div className="mt-1 truncate text-center text-[12.5px] text-slate-500">{email}</div>
        <nav className="mt-3 flex shrink-0 flex-col gap-1 [@media(min-height:760px)]:mt-4 [@media(min-height:760px)]:gap-1.5">
          {TABS.map(([k, name, icon]) => (
            <button key={k} onClick={() => go(k)} aria-current={tab === k ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14.5px] font-semibold transition-colors ${tab === k ? "bg-blue text-white shadow-md" : "text-slate-600 hover:bg-[#eef3fb]"}`}>
              <Ic n={icon} s={18} />{name}
              {k === "enquiries" && fresh > 0 && <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-blue px-1.5 text-[11px] font-bold text-white">{fresh}</span>}
            </button>
          ))}
        </nav>
        <div className="mt-auto shrink-0 pt-4">
          <div className="rounded-3xl bg-navy p-4 text-center text-white">
            <div className="text-[15px] font-bold">See your website</div>
                        <a href={SITE_URL || "/"} target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-lg bg-white px-4 py-1.5 text-[12.5px] font-semibold text-navy hover:bg-green hover:text-white">Open website</a>
          </div>
          <button onClick={() => supabase.auth.signOut()} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-[13px] font-semibold text-slate-500 hover:bg-[#eef3fb] hover:text-red-600"><Ic n="out" s={16} /> Sign out</button>
        </div>
      </aside>

      {/* the big rounded workspace */}
      <div className="min-w-0 flex-1 rounded-[1.75rem] bg-[#f6f9ff] px-4 pb-28 pt-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-8 md:rounded-[2rem] md:pb-10 md:pt-7">
        <header className="mb-7 flex items-center gap-3">
          <img src="/emblem.png" alt="" className="h-10 w-10 rounded-xl bg-white object-contain p-0.5 md:hidden" />
          <div className="min-w-0 flex-1">
            <h1 className="inline-block truncate text-[19px] font-bold text-navy shadow-[inset_0_-3px_0_#1fa05a]">{cur[3]}</h1>
            <p className="mt-1 hidden truncate text-[13px] text-slate-500 sm:block">{cur[4]}</p>
          </div>
          <a href={SITE_URL || "/"} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-xl border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-[#eef3fb] lg:inline-flex"><Ic n="external" s={15} /> View website</a>
          <div className="md:hidden"><AccountMenu email={email} /></div>
        </header>

        <main>
          {tab === "overview" && <Overview go={go} />}
          {tab === "properties" && <Resource key={`p${intent}`} cfg={RESOURCES.properties} locations={locations} notify={notify} autoOpen={intent} />}
          {tab === "layouts" && <Resource key={`l${intent}`} cfg={RESOURCES.layouts} locations={locations} notify={notify} autoOpen={intent} />}
          {tab === "reviews" && <ReviewLink notify={notify} />}
          {tab === "reviews" && <Resource key={`r${intent}`} cfg={RESOURCES.reviews} locations={locations} notify={notify} autoOpen={intent} />}
          {tab === "homevideo" && <HomeVideo notify={notify} />}
          {tab === "enquiries" && <Enquiries notify={notify} />}
          {tab === "settings" && <Settings notify={notify} />}
        </main>
      </div>

      {/* phone: floating tab bar at the bottom */}
      <nav className="fixed inset-x-2.5 bottom-2.5 z-40 grid grid-cols-7 rounded-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_8px_30px_rgba(0,0,0,0.15)] md:hidden">
        {TABS.map(([k, name, icon]) => (
          <button key={k} onClick={() => go(k)} aria-current={tab === k ? "page" : undefined} className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[10.5px] font-semibold ${tab === k ? "text-blue" : "text-slate-400"}`}>
            <span className={`flex h-7 w-11 items-center justify-center rounded-full ${tab === k ? "bg-blue/10 text-blue" : ""}`}><Ic n={icon} s={19} /></span>{name === "Dashboard" ? "Home" : name === "Properties" ? "Plots" : name === "Currently selling" ? "Selling" : name}
            {k === "enquiries" && fresh > 0 && <span className="absolute right-[18%] top-1 rounded-full bg-blue px-1.5 text-[10px] font-bold leading-4 text-white">{fresh}</span>}
          </button>
        ))}
      </nav>

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 md:bottom-6" role="status">
          <div className="flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-medium text-white shadow-lg"><Ic n="check" s={16} className="text-[#7be0a4]" /> {toast}</div>
        </div>
      )}
    </div>
  );
}

export default function AdminApp() {
  const [session, setSession] = useState(undefined); // undefined = still checking

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) return <NotConfigured />;
  if (session === undefined) return <div className="flex min-h-screen items-center justify-center text-slate-500">Loading…</div>;
  if (!session) return <Login />;
  return <Panel session={session} />;
}
