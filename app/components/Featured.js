"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";
import { useSite } from "./SiteData";

const kinds = ["plot", "farm", "house", "commercial"];

// Enquire: tell the contact form which property was picked, then scroll down to it.
function enquire(l) {
  const msg = `I am interested in: ${l.title}${l.area ? ` (${l.area})` : ""}, ${l.price}. Please share details.`;
  window.dispatchEvent(new CustomEvent("cp-enquire", { detail: { msg, title: l.title, kind: Math.max(0, kinds.indexOf(l.type)) } }));
  document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export default function Featured({ t, lang, filters }) {
  const { contact: CONTACT, listings: LISTINGS, ready } = useSite();
  const rail = useRef(null);
  const [page, setPage] = useState(0);
  // plots are the main business, so they come first (newest first within each group)
  const rank = (l) => (l.type === "plot" ? 0 : 1);
  const list = [...LISTINGS].sort((a, b) => Number(!!a.sold) - Number(!!b.sold) || rank(a) - rank(b)).filter((l) =>
    (filters.type === "any" || l.type === filters.type) &&
    (filters.loc === "any" || filters.loc === "Dharmapuri" || l.area === filters.loc) &&
    (filters.price === "any" || l.band === filters.price)
  );

  const step = () => (rail.current?.firstElementChild?.offsetWidth || 300) + 20;
  const scrollBy = (d) => rail.current?.scrollBy({ left: d * step(), behavior: "smooth" });
  const onScroll = (e) => setPage(Math.round(e.currentTarget.scrollLeft / step()));

  return (
    <section id="properties" className="mx-auto max-w-[1300px] px-5 pb-8 pt-2 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHead title={t.featured} sub={t.featuredSub} line />
        <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="btn btn-outline">{t.viewAll} →</a>
      </div>

      <div className="relative mt-5">
        <button onClick={() => scrollBy(-1)} aria-label="Previous" className="absolute -left-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_6px_20px_rgba(15,47,107,0.25)] sm:flex"><Icon name="left" size={16} /></button>
        <button onClick={() => scrollBy(1)} aria-label="Next" className="absolute -right-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_6px_20px_rgba(15,47,107,0.25)] sm:flex"><Icon name="right" size={16} /></button>

        <div ref={rail} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain px-1 pb-6 pt-3">
          {ready && list.length === 0 && <p className="w-full rounded-3xl bg-white/70 p-10 text-center text-ink/60">{LISTINGS.length === 0 ? "New properties will be listed here soon." : t.none}</p>}
          {list.map((l, i) => (
            <motion.article
              key={l.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative aspect-[9/16] w-[62%] shrink-0 snap-start overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(15,47,107,0.28)] ring-1 ring-green/40 sm:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)]"
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <Media scene={l.scene} src={l.image || `/media/listings/${l.id}.jpg`} position="center top" still className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/25 to-transparent" />
              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[#1d5bd6]/90 px-2.5 py-1 text-[10px] font-bold text-white shadow-[0_0_14px_rgba(31,160,90,0.5)]"><Icon name="home" size={10} />{l.sold ? "Sold" : l.status === "rent" ? t.forRent : t.forSale}</span>
              {l.post && <a href={l.post} target="_blank" rel="noreferrer" aria-label="View on Instagram" className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur transition hover:scale-110"><Icon name="insta" size={15} /></a>}
              <button type="button" onClick={() => enquire(l)} className={`absolute inset-0 z-10 cursor-pointer ${l.sold ? "bg-[#0a2556]/45" : ""}`} aria-label={`${l.title}: ${t.enquireShort}`} />
              <div className="absolute inset-x-3 bottom-3 text-white">
                <div className="flex items-center gap-1 text-[10px] text-white/80"><Icon name="pin" size={11} /> {l.area || t.locUnknown}</div>
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="line-clamp-2 text-[14px] font-bold leading-tight">{lang === "ta" && l.ta ? l.ta : l.title}</div>
                    <div className="truncate text-[10px] text-white/70">{l.detail}</div>
                  </div>
                  <span className="shrink-0 text-base font-extrabold">{l.price}</span>
                </div>
                <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-full bg-white py-2 text-[12px] font-bold text-blue transition group-hover:bg-green group-hover:text-white">{l.sold ? "Sold out" : t.enquireShort} {!l.sold && <Icon name="arrow" size={13} />}</div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-1 flex justify-center gap-2">
          {list.slice(0, Math.max(3, list.length - 3)).map((l, i) => (<span key={l.id} className={`h-2 w-2 rounded-full transition ${i === page ? "bg-green shadow-[0_0_8px_#34c26b]" : "bg-green/40"}`} />))}
        </div>
      </div>
    </section>
  );
}
