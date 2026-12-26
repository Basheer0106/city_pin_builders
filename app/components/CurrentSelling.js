"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icons";
import SectionHead from "./SectionHead";
import { useSite } from "./SiteData";

// "Currently selling": layouts / projects the owner adds in the admin panel (a plan image plus a few details).
// Nothing is shown here until at least one is added.
function enquire(l) {
  const msg = `I am interested in the layout: ${l.title}${l.area ? ` (${l.area})` : ""}. Please share plot details and prices.`;
  window.dispatchEvent(new CustomEvent("cp-enquire", { detail: { msg, title: l.title, kind: 0 } }));
  document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export default function CurrentSelling() {
  const { layouts } = useSite();
  const [zoom, setZoom] = useState(null);
  const rail = useRef(null);
  if (!layouts.length) return null;
  const many = layouts.length > 1; // two or more: the cards sit in a row that scrolls sideways
  const slide = (dir) => { const el = rail.current; if (el) el.scrollBy({ left: dir * (el.firstElementChild?.offsetWidth || 320), behavior: "smooth" }); };

  return (
    <section id="selling" className="mx-auto max-w-[1300px] px-5 pb-8 pt-3 sm:px-8">
      <SectionHead kicker="Open now" title="Currently Selling" sub="Approved layouts with plots available right now. Tap the plan to see it full size." line />

      <div className="relative mt-8">
        {many && (
          <>
            <button type="button" onClick={() => slide(-1)} aria-label="Previous layout" className="absolute -left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-blue shadow-[0_8px_24px_rgba(15,47,107,0.25)] transition hover:bg-blue hover:text-white sm:flex lg:-left-5"><Icon name="left" size={18} /></button>
            <button type="button" onClick={() => slide(1)} aria-label="Next layout" className="absolute -right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-blue shadow-[0_8px_24px_rgba(15,47,107,0.25)] transition hover:bg-blue hover:text-white sm:flex lg:-right-5"><Icon name="right" size={18} /></button>
          </>
        )}
        <div ref={rail} className={many ? "no-scrollbar -mx-5 flex items-stretch snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 pt-1 sm:-mx-8 sm:px-8" : "space-y-7"}>
        {layouts.map((l) => (
          <motion.article key={l.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className={`grid overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(15,47,107,0.14)] ring-1 ring-green/30 grid-rows-[auto_1fr] md:h-[500px] md:grid-cols-[1.25fr_1fr] md:grid-rows-[minmax(0,1fr)] ${many ? "w-[88%] shrink-0 snap-center md:w-[92%] lg:w-[calc(100%-3rem)]" : ""}`}>
            <button type="button" onClick={() => l.image && setZoom(l)} className="group relative block aspect-[4/3] w-full self-start overflow-hidden bg-[#eef3fb] md:aspect-auto md:h-full" aria-label={`View ${l.title} plan full size`}>
              {l.image ? <img src={l.image} alt={`${l.title} layout plan`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <span className="absolute inset-0 flex items-center justify-center text-ink/30">Plan coming soon</span>}
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-blue shadow">Tap to enlarge</span>
            </button>
            <div className="flex min-h-0 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green/12 px-3 py-1 text-[11px] font-bold text-green"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green" />{l.sold ? "Sold out" : "Selling now"}</span>
                {l.approval && <span className="rounded-full bg-blue/10 px-3 py-1 text-[11px] font-bold text-blue">{l.approval}</span>}
              </div>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight text-heading sm:text-3xl">{l.title}</h3>
              {l.area && <p className="mt-2 flex items-center gap-1.5 text-[14px] font-medium text-ink/60"><Icon name="pin" size={14} />{l.area}</p>}
              <div tabIndex={0} aria-label={`Details of ${l.title}`} className="mt-4 h-44 overflow-y-auto pr-2 [scrollbar-width:thin] md:h-auto md:min-h-0 md:flex-1">
                {l.detail && <p className="whitespace-pre-line text-[15px] leading-relaxed text-ink/75">{l.detail}</p>}
              </div>
              {l.price && <div className="mt-4"><div className="text-[11px] font-bold uppercase tracking-wider text-ink/45">Price</div><div className="text-2xl font-extrabold text-blue">{l.price}</div></div>}
              <div className="mt-4">
                {!l.sold && <button type="button" onClick={() => enquire(l)} className="btn btn-green">Enquire about this layout <Icon name="arrow" size={15} /></button>}
              </div>
            </div>
          </motion.article>
        ))}
        </div>
        {many && <p className="mt-1 text-center text-[12px] font-medium text-ink/45">Swipe or use the arrows to see all {layouts.length} layouts →</p>}
      </div>

      {zoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={() => setZoom(null)} role="dialog" aria-label={zoom.title}>
          <img src={zoom.image} alt={`${zoom.title} layout plan`} className="max-h-full max-w-full rounded-xl object-contain" />
          <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-ink" aria-label="Close">×</button>
        </div>
      )}
    </section>
  );
}
