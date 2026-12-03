"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import Select from "./Select";
import Footer from "./Footer";
import { WA_CHAT, waLink } from "../data";
import { saveEnquiry } from "../lib/supabase";
import { useSite } from "./SiteData";

// input with a leading icon
function Field({ icon, children }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-blue/70"><Icon name={icon} size={18} /></span>
      {children}
    </div>
  );
}
const input = "w-full rounded-2xl border border-slate-200 bg-[#f8faff] py-3.5 pl-12 pr-4 text-sm text-ink outline-none transition placeholder:text-ink/40 hover:border-blue/40 focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";

// The enquiry card: contact details on the left, the form on the right. Used on the home page and on /contact.
// `wrap` sets the spacing around the card (the home page tucks it under the call-to-action band).
export function ContactCard({ t, wrap = "-mt-20 pb-24" }) {
  const { contact: CONTACT } = useSite();
  const [f, setF] = useState({ name: "", phone: "", kind: 0, date: "", msg: "" });
  const [err, setErr] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const [about, setAbout] = useState(""); // the property the visitor tapped Enquire on
  const nameRef = useRef(null);

  // a property's Enquire button fills in the message and property type
  useEffect(() => {
    const on = (e) => {
      setF((p) => ({ ...p, msg: e.detail.msg, kind: e.detail.kind }));
      setAbout(e.detail.title || "");
      setState("idle");
      setErr("");
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("cp-enquire", on);
    return () => window.removeEventListener("cp-enquire", on);
  }, []);

  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr(""); };

  // the details go to the admin panel's Enquiries inbox; the owner calls back
  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const digits = f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (digits.length !== 10) { setErr(t.badPhone); return; }
    setState("sending");
    const ok = await saveEnquiry({ name: f.name.trim(), phone: digits, kind: t.types[f.kind], message: `${f.msg.trim()}${f.date ? ` (preferred visit: ${f.date})` : ""}` });
    if (ok) { setState("done"); setAbout(""); setF({ name: "", phone: "", kind: 0, date: "", msg: "" }); }
    else { setState("idle"); setErr(`We could not send your details. Please call ${CONTACT.phones[0]}.`); }
  };

  return (
    <div id="enquiry" className={`relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8 ${wrap}`}>
      <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_rgba(15,47,107,0.28)] ring-1 ring-slate-200 lg:grid-cols-[0.92fr_1.08fr]">

        {/* contact details */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0a2556] via-[#123f94] to-[#1d5bd6] p-8 text-white sm:p-11">
          {/* dawn over the plot layout, sitting under a blue wash so the text stays easy to read */}
          <img src="/media/contact-bg.webp" alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} className="pointer-events-none absolute inset-0 h-full w-full origin-top scale-[1.15] object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a2556]/25 via-[#0a2556]/50 to-[#0f2f6b]/85" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ee6b0]"><span className="h-1.5 w-1.5 rounded-full bg-[#8ee6b0]" />{t.enqKicker}</span>
            <h3 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{f.kind === 4 ? "Sell Your Property" : t.enqTitle}</h3>
            <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-white/80">{f.kind === 4 ? "Want to sell a plot, land or house? Share the details and we will call you back to discuss it." : t.enqSub}</p>

            <div className="mt-8 space-y-3">
              {CONTACT.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue transition group-hover:scale-110"><Icon name="phone" size={19} /></span>
                  <span><span className="block text-[11px] font-semibold uppercase tracking-wider text-white/60">{t.callNow}</span><span className="text-[17px] font-bold tracking-wide">{p}</span></span>
                </a>
              ))}
              <a href={WA_CHAT} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl bg-[#25D366] px-4 py-3.5 font-bold text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5 hover:brightness-105">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-xl transition group-hover:scale-110">💬</span>
                {t.chatWa}
                <Icon name="arrow" size={18} className="ml-auto transition group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-8 space-y-2.5 border-t border-white/15 pt-6 text-[13.5px] text-white/85">
              <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15"><Icon name="pin" size={15} /></span>{CONTACT.address}</div>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-white"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15"><Icon name="insta" size={15} /></span>@citypinbuilders</a>
            </div>
          </div>
        </div>

        {/* form */}
        {state === "done" ? (
          <div className="flex flex-col items-center justify-center p-8 text-center sm:p-11">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green/15 text-green"><Icon name="shield" size={30} /></span>
            <h3 className="mt-5 text-2xl font-extrabold text-heading">Thank you!</h3>
            <p className="mt-2 max-w-xs text-[14.5px] leading-relaxed text-ink/65">We have received your details and will call you back soon.</p>
            <button type="button" onClick={() => setState("idle")} className="btn btn-outline mt-6">Send another enquiry</button>
          </div>
        ) : (
        <form onSubmit={submit} noValidate className="space-y-3.5 p-8 sm:p-11">
          <div className="mb-1 text-[13px] font-bold uppercase tracking-[0.14em] text-green">{f.kind === 4 ? "Sell Your Property" : t.enqTitle}</div>
          {about && (
            <div className="flex items-center gap-2 rounded-2xl bg-green/10 px-4 py-2.5 text-[13px] font-semibold text-heading ring-1 ring-green/30">
              <Icon name="home" size={16} className="shrink-0 text-green" />
              <span className="min-w-0 flex-1 truncate">Enquiring about: {about}</span>
              <button type="button" onClick={() => { setAbout(""); setF((p) => ({ ...p, msg: "" })); }} aria-label="Clear" className="text-lg leading-none text-ink/50 hover:text-ink">×</button>
            </div>
          )}
          <Field icon="user"><input ref={nameRef} required className={input} placeholder={t.name} value={f.name} onChange={set("name")} autoComplete="name" /></Field>
          <Field icon="phone"><input required inputMode="numeric" className={`${input} ${err ? "!border-red-400 !ring-4 !ring-red-100" : ""}`} placeholder={t.phone} value={f.phone} onChange={set("phone")} autoComplete="tel" maxLength={14} /></Field>
          {err && <p className="-mt-2 flex items-center gap-1.5 text-[12px] font-medium text-red-600"><span className="h-1.5 w-1.5 rounded-full bg-red-500" />{err}</p>}
          <Select light icon="home" label={t.looking} value={f.kind} onChange={(v) => setF({ ...f, kind: v })} options={t.types.map((o, k) => ({ value: k, label: o }))} />
          {f.kind === 4 && <p className="-mt-1 rounded-2xl bg-green/10 px-4 py-2.5 text-[12.5px] font-medium text-heading ring-1 ring-green/30">Selling a plot, land or house? Tell us where it is, its size and your expected price below. We will call you.</p>}
          <textarea rows={3} className={`${input} !pl-4`} placeholder={f.kind === 4 ? "Where is the property, its size and your expected price" : t.message} value={f.msg} onChange={set("msg")} />
          <button disabled={state === "sending"} className="btn btn-primary group w-full !py-4 text-sm disabled:opacity-70">{state === "sending" ? "Sending…" : t.send} <Icon name="arrow" size={16} className="transition group-hover:translate-x-1" /></button>
          {f.kind !== 4
            ? <button type="button" onClick={() => setF({ ...f, kind: 4 })} className="block w-full text-center text-[13px] font-semibold text-blue hover:underline">Want to sell your property? Tap here</button>
            : <button type="button" onClick={() => setF({ ...f, kind: 0 })} className="block w-full text-center text-[13px] font-semibold text-blue hover:underline">← Looking to buy or rent? Tap here</button>}
          <p className="flex items-center justify-center gap-2 text-center text-[12px] text-ink/50"><Icon name="shield" size={14} className="text-green" />{t.sendHint}</p>
        </form>
        )}
      </motion.div>
    </div>
  );
}

// Call to action + enquiry card (details on the left, form on the right), then the footer.
export default function Contact({ t }) {
  const [atFooter, setAtFooter] = useState(false);
  useEffect(() => {
    const el = document.querySelector("footer");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section id="contact" className="relative">
        {/* call-to-action band */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0"><Media scene="dawn" src="/media/cta-bg.jpg" video="/media/cta.mp4" position="center 55%" still className="h-full w-full" /></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a2556]/85 via-[#1d5bd6]/55 to-[#1fa05a]/60" />
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mx-auto max-w-3xl px-5 pb-32 pt-16 text-center text-white">
            <div className="text-sm text-white/90">{t.ctaKicker}</div>
            <h2 className="mt-1 text-3xl font-bold sm:text-5xl">{t.ctaTitle[0]}<span className="text-[#8ee6b0]">{t.ctaTitle[1]}</span></h2>
          </motion.div>
        </div>

        {/* enquiry card, overlapping the band */}
        <ContactCard t={t} />
      </section>

      <Footer t={t} openContact={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} />

      <a href={WA_CHAT} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className={`fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-xl shadow-2xl transition duration-300 hover:scale-110 ${atFooter ? "pointer-events-none translate-y-4 opacity-0" : ""}`}>💬</a>
    </>
  );
}
