"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";

const scenes = ["survey", "land", "keys", "build"];
const icons = ["home", "chart", "key", "building"];
const files = ["plot", "farm", "house", "commercial"];
const typeKeys = ["plot", "farm", "house", "commercial"];

// Home page "Our services", expanding panels: on a computer the panel you point at opens wide and the others fold
// into slim strips; on a phone the four panels are stacked. Each panel filters the property cards below.
export default function ServicesPanels({ t, setFilters }) {
  const [active, setActive] = useState(0);
  const pick = (k) => {
    setFilters((f) => ({ ...f, type: k }));
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative">
      <div className="sec mx-auto max-w-[1300px] px-5 sm:px-8">
        <SectionHead className="mx-auto text-center [&_.sec-title]:justify-center [&_.sec-sub]:mx-auto" kicker={t.servicesKicker} title={t.servicesTitle} sub={t.servicesText} />

        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8 }}
          className="mt-12 flex flex-col gap-4 lg:h-[500px] lg:flex-row" onMouseLeave={() => setActive(0)}>
          {t.services.map(([title, text], i) => {
            const on = active === i;
            return (
              <button
                key={i}
                onClick={() => pick(typeKeys[i])}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative h-60 w-full overflow-hidden rounded-[1.75rem] text-left shadow-[0_16px_44px_rgba(15,47,107,0.2)] ring-1 ring-slate-200 transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:h-full lg:min-w-0 lg:basis-0 ${on ? "lg:grow-[3.4]" : "lg:grow-[1]"}`}
              >
                <div className="absolute inset-0 transition-transform duration-[1200ms] group-hover:scale-105">
                  <Media scene={scenes[i]} src={`/media/about/${files[i]}.jpg`} position="center 40%" still className="h-full w-full" />
                </div>
                <div className={`absolute inset-0 transition-colors duration-500 ${on ? "bg-gradient-to-t from-[#0a2556]/90 via-[#0a2556]/25 to-transparent" : "bg-gradient-to-t from-[#0a2556]/85 via-[#0a2556]/45 to-[#0a2556]/30"} max-lg:bg-gradient-to-t max-lg:from-[#0a2556]/90 max-lg:via-[#0a2556]/20 max-lg:to-transparent`} />

                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue shadow-md"><Icon name={icons[i]} size={20} /></span>
                <span className="absolute right-4 top-4 text-[13px] font-extrabold tracking-[0.14em] text-white/70">0{i + 1}</span>

                {/* wide panel (or any panel on a phone): full text and button */}
                <div className={`absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 ${on ? "" : "lg:hidden"}`}>
                  <div className="text-2xl font-extrabold sm:text-3xl">{title}</div>
                  <div className="mt-1 max-w-sm text-[14px] text-white/80">{text}</div>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-blue transition group-hover:bg-green group-hover:text-white">See listings <Icon name="arrow" size={14} /></span>
                </div>

                {/* slim strip on a computer: the title runs up the side */}
                <div className={`absolute inset-x-0 bottom-0 hidden justify-center pb-6 text-white ${on ? "" : "lg:flex"}`}>
                  <span className="text-[17px] font-bold tracking-wide [writing-mode:vertical-rl] rotate-180">{title}</span>
                </div>
              </button>
            );
          })}
        </motion.div>

        <p className="mt-6 text-center text-[13px] text-ink/55">Pick a type to see its listings below.</p>
      </div>
    </section>
  );
}
