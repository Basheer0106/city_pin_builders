"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "./Icons";
import { WA_CHAT, waLink } from "../data";
import { useSite } from "./SiteData";

const head = "mb-4 text-[13px] font-bold text-white";
const link = "text-[12px] font-medium text-white transition hover:text-[#8ee6b0]";

export default function Footer({ t, openContact, base = "" }) {
  const { contact: CONTACT } = useSite();
  const [mail, setMail] = useState("");
  const quick = [["top", t.nav[0]], ["about", t.nav[1]], ["services", t.nav[2]], ["properties", t.nav[3]], ["process", t.nav[4]], ["videos", t.nav[5]]];

  const subscribe = (e) => {
    e.preventDefault();
    window.open(waLink(`Hello City Pin Builders, please send me property updates. My email: ${mail}`, CONTACT.whatsapp), "_blank", "noopener");
    setMail("");
  };

  return (
    <footer className="relative bg-[#0a2a62] px-5 pt-14 text-white sm:px-8">
      {/* curved top edge over the band above */}
      <svg viewBox="0 0 1600 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-5 h-6 w-full" fill="#0a2a62" aria-hidden>
        <path d="M0 40V16C260 2 520 30 840 14S1380 -4 1600 12V40Z" />
      </svg>

      <div className="mx-auto grid max-w-[1300px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_0.9fr_1.3fr_1.6fr]">
        <div>
          {/* the real logo, footer version (public/logo-footer.png): same artwork with the black text turned white and the teal brightened */}
          <img src="/logo-footer.png?v=1" alt="City Pin Builders Land & Home's" className="h-44 w-auto sm:h-48" />
          <p className="mt-4 text-[13px] font-medium text-[#8ee6b0]">{t.tag}</p>
          <div className="mt-5 flex items-center gap-6 text-white">
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-[#8ee6b0]"><Icon name="insta" size={19} /></a>
            <a href={CONTACT.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="transition hover:text-[#8ee6b0]"><Icon name="youtube" size={22} /></a>
            <a href={WA_CHAT} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="transition hover:text-[#8ee6b0]"><Icon name="phone" size={19} /></a>
          </div>
        </div>

        <div>
          <div className={head}>{t.quick}</div>
          <ul className="space-y-2.5">
            {quick.map(([id, label]) => (<li key={id}><Link href={id === "top" ? (base ? "/" : "#top") : `${base}#${id}`} className={link}>{label}</Link></li>))}
          </ul>
        </div>

        <div>
          <div className={head}>{t.resources}</div>
          <ul className="space-y-2.5">
            <li><a href={CONTACT.instagram} target="_blank" rel="noreferrer" className={link}>{t.resList[0]}</a></li>
            <li><a href={`${CONTACT.instagram}reels/`} target="_blank" rel="noreferrer" className={link}>{t.resList[1]}</a></li>
            <li><a href={WA_CHAT} target="_blank" rel="noreferrer" className={link}>{t.resList[2]}</a></li>
            <li><a href={CONTACT.blog} target="_blank" rel="noreferrer" className={link}>{t.resList[3]}</a></li>
            <li><button onClick={openContact} className={link}>{t.resList[4]}</button></li>
          </ul>
        </div>

        <div>
          <div className={head}>{t.contactCol}</div>
          <ul className="space-y-3">
            {CONTACT.phones.map((p) => (
              <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className={`${link} flex items-center gap-2.5`}><Icon name="phone" size={15} fill className="shrink-0 text-[#8ee6b0]" /> {p}</a></li>
            ))}
            <li><a href={CONTACT.instagram} target="_blank" rel="noreferrer" className={`${link} flex items-center gap-2.5`}><Icon name="insta" size={15} className="shrink-0 text-[#8ee6b0]" /> @citypinbuilders</a></li>
            <li><a href={CONTACT.youtube} target="_blank" rel="noreferrer" className={`${link} flex items-center gap-2.5`}><Icon name="youtube" size={15} className="shrink-0 text-[#8ee6b0]" /> YouTube channel</a></li>
            <li className={`${link} flex items-start gap-2.5 hover:text-white`}><Icon name="pin" size={15} fill className="mt-0.5 shrink-0 text-white" /> {CONTACT.address}</li>
          </ul>
        </div>

        <div>
          <div className="mb-1 text-[13px] font-bold text-white">{t.newsletter}</div>
          <p className="mb-4 text-[11px] text-white/80">{t.newsSub}</p>
          <form onSubmit={subscribe} className="flex items-center rounded-full bg-white p-1 pl-5">
            <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder={t.email} aria-label={t.email} className="min-w-0 flex-1 bg-transparent text-[12px] text-ink outline-none placeholder:text-ink/40" />
            <button aria-label="Subscribe" className="flex h-9 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#1fa05a] to-[#34c26b] text-navy shadow-[0_0_16px_rgba(31,160,90,0.5)] transition hover:scale-105"><Icon name="arrow" size={16} stroke={2.4} /></button>
          </form>
        </div>
      </div>

      {/* divider with back-to-top ring, then copyright and legal */}
      <div className="relative mx-auto mt-12 max-w-[1300px]">
        <div className="h-px w-full bg-white/30" />
        <a href="#top" aria-label="Back to top" className="absolute -top-6 right-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-green bg-[#0a2a62] text-white shadow-[0_0_18px_rgba(31,160,90,0.55)] transition hover:scale-110"><Icon name="up" size={18} stroke={2.2} /></a>
        <div className="flex flex-wrap items-center justify-between gap-3 py-5 text-[11px] font-medium text-white">
          <span>{t.rights}</span>
          <span className="flex items-center gap-3 pr-16">
            {t.legal.map((l, i) => (<span key={l} className="flex items-center gap-3">{i > 0 && <span className="h-3 w-px bg-white/50" />}{["/privacy", "/terms"][i] ? <Link href={["/privacy", "/terms"][i]} className="transition hover:text-[#8ee6b0]">{l}</Link> : l}</span>))}
          </span>
        </div>
      </div>
    </footer>
  );
}
