"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";

const scenes = ["survey", "land", "keys", "build"];
const icons = ["home", "chart", "key", "building"];
const files = ["plot", "farm", "house", "commercial"];
const typeKeys = ["plot", "farm", "house", "commercial"];

// Home page "Our services", showcase version: a list of the four types on one side and one big photo on the other.
// Pick a type (tap or point) and the photo changes; the button filters the property cards below.
export default function ServicesShowcase({ t, setFilters }) {
  const [active, setActive] = useState(0);
  const pick = (k) => {
    setFilters((f) => ({ ...f, type: k }));
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };
  const [title, text] = t.services[active];

  return (
    <section id="services" className="relative">
      <div className="sec mx-auto max-w-[1300px] px-5 sm:px-8">
        <SectionHead kicker={t.servicesKicker} title={t.servicesTitle} sub={t.servicesText} />

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* photo (first on phones) */}
          <div className="relative order-first aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_rgba(15,47,107,0.25)] ring-1 ring-slate-200 lg:order-last lg:aspect-auto lg:min-h-[480px]">
            <AnimatePresence mode="sync">
              <motion.div key={active} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="absolute inset-0">
                <Media scene={scenes[active]} src={`/media/about/${files[active]}.jpg`} position="center 40%" still className="h-full w-full" />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a2556]/80 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <div className="text-2xl font-extrabold sm:text-3xl">{title}</div>
                    <div className="mt-1 text-[14px] text-white/80">{text}</div>
                  </div>
                  <button onClick={() => pick(typeKeys[active])} className="btn btn-green">See listings <Icon name="arrow" size={15} /></button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* the four types */}
          <div className="flex flex-col justify-center gap-3">
            {t.services.map(([name, desc], i) => {
              const on = active === i;
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-pressed={on}
                  className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${on ? "border-blue/30 bg-white shadow-[0_18px_50px_rgba(29,91,214,0.18)]" : "border-slate-200 bg-white/70 hover:bg-white"}`}
                >
                  <span className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-blue to-green transition-transform duration-300 ${on ? "scale-y-100" : "scale-y-0"}`} />
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${on ? "bg-gradient-to-br from-blue to-[#2b7bf0] text-white shadow-lg" : "bg-[#eaf1ff] text-blue"}`}><Icon name={icons[i]} size={22} stroke={1.7} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-extrabold tracking-[0.14em] text-green">0{i + 1}</span>
                    <span className="block text-[18px] font-bold text-heading">{name}</span>
                    <span className="block text-[13px] text-ink/60">{desc}</span>
                  </span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${on ? "bg-blue text-white" : "bg-slate-100 text-ink/40"}`}><Icon name="arrow" size={15} /></span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
