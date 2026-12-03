"use client";
import { motion } from "framer-motion";
import Icon from "./Icons";
import SectionHead from "./SectionHead";
import { WA_CHAT } from "../data";
import { useSite } from "./SiteData";

const stepIcons = ["pin", "key", "insta", "hands"];

// About Us: the story on the left, a milestone timeline on the right.
export default function About({ t }) {
  const { contact: CONTACT } = useSite();
  return (
    <section id="about" className="relative overflow-hidden ">
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-green/10 blur-3xl" />

      <div className="sec relative mx-auto max-w-[1300px] px-5 !pb-10 !pt-6 sm:px-8 sm:!pb-14 sm:!pt-8">
        <div className="grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* story */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:sticky lg:top-28">
            {/* logo (transparent copy, public/logo-clear.png) beside the heading; on phones the paragraph drops below the pair */}
            <div className="flex flex-row items-center gap-4 sm:gap-6 lg:gap-7">
              <img src="/logo-clear.png?v=3" alt="City Pin Builders Land & Home's" className="h-32 w-auto shrink-0 drop-shadow-[0_10px_18px_rgba(15,47,107,0.18)] sm:h-52 lg:h-60" />
              <SectionHead className="min-w-0 max-sm:[&_.sec-title]:text-[1.45rem] max-sm:[&_.sec-sub]:hidden" kicker={t.aboutKicker} title={t.aboutTitle} sub={t.aboutText} />
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-ink/65 sm:hidden">{t.aboutText}</p>

            <ul className="mt-7 space-y-3">
              {t.aboutPoints.map((p, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.1 }} className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-heading">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green text-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                  </span>
                  {p}
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`} className="btn btn-primary !px-7 !py-3.5 text-sm"><Icon name="phone" size={16} /> {t.callUs}</a>
              <a href={WA_CHAT} target="_blank" rel="noreferrer" className="btn btn-outline !px-7 !py-3.5 text-sm">{t.chatWa}</a>
            </div>
          </motion.div>

          {/* timeline */}
          <div className="relative rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,47,107,0.1)] sm:p-9">
            <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeOut" }}
              className="absolute bottom-12 left-[2.9rem] top-12 w-[3px] origin-top rounded-full bg-gradient-to-b from-blue via-[#2b7bf0] to-green sm:left-[3.55rem]" />

            <ol className="relative space-y-8">
              {t.timeline.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.12, duration: 0.7 }}
                  className="group flex gap-5"
                >
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue to-[#2b7bf0] text-white shadow-[0_10px_24px_rgba(29,91,214,0.3)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
                    <Icon name={stepIcons[i]} size={24} stroke={1.7} />
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl border border-transparent p-3 -m-3 pb-0 transition group-hover:border-slate-200 group-hover:bg-[#f5f8ff]">
                    <span className="inline-block rounded-full bg-green/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-green">{s.year || s.label}</span>
                    <h3 className="mt-2 text-lg font-bold text-heading">{s.title}</h3>
                    <p className="mt-1 pb-3 text-[13.5px] leading-relaxed text-ink/65">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
