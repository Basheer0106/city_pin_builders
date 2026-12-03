"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Icon from "./Icons";
import SectionHead from "./SectionHead";
import { useSite } from "./SiteData";

export default function Reviews({ t }) {
  const { reviews: REVIEWS } = useSite();
  const rail = useRef(null);
  const by = (d) => rail.current?.scrollBy({ left: d * 360, behavior: "smooth" });

  if (REVIEWS.length === 0) return null; // nothing to show until the owner adds a review

  return (
    <section id="reviews" className="relative overflow-hidden">
      <div className="sec relative mx-auto max-w-[1300px] px-5 sm:px-8">
        <div className="flex items-end justify-between">
          <SectionHead title={t.reviews} sub={t.reviewsSub} line />
          <div className="flex gap-2">
            <button onClick={() => by(-1)} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:border-blue hover:text-blue"><Icon name="left" size={15} /></button>
            <button onClick={() => by(1)} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:border-blue hover:text-blue"><Icon name="right" size={15} /></button>
          </div>
        </div>
        <div ref={rail} className="no-scrollbar mt-7 flex snap-x gap-5 overflow-x-auto overflow-y-hidden px-1 pb-4 pt-1">
          {REVIEWS.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} whileHover={{ y: -5 }}
              className="flex w-[88%] shrink-0 snap-start items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,47,107,0.08)] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue to-green text-2xl font-bold text-white">{r.name[0]}</span>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-[13px] font-medium leading-snug text-heading">“{r.text}”</p>
                <div className="mt-3 flex items-end justify-between gap-2">
                  <div><div className="text-[12px] font-bold">{r.name}</div><div className="text-[10px] text-ink/55">{r.role}</div></div>
                  <span className="text-sm tracking-tight text-amber-400" aria-label={`${r.rating || 5} out of 5 stars`}>{"★".repeat(r.rating || 5)}<span className="text-slate-300">{"★".repeat(5 - (r.rating || 5))}</span></span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
