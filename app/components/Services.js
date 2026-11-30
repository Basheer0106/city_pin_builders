"use client";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";

const scenes = ["survey", "land", "keys", "build"];
const icons = ["home", "chart", "key", "building"];
const files = ["plot", "farm", "house", "commercial"];
const typeKeys = ["plot", "farm", "house", "commercial"];

// Home page "Our services", small-boxes version: four compact boxes, each with a small photo, an icon badge,
// the name, one line, and a link. A box filters the property cards below to that type.
export default function Services({ t, setFilters }) {
  const pick = (k) => {
    setFilters((f) => ({ ...f, type: k }));
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative">
      <div className="sec mx-auto max-w-[1300px] px-5 sm:px-8">
        <SectionHead className="mx-auto text-center [&_.sec-title]:justify-center [&_.sec-sub]:mx-auto" kicker={t.servicesKicker} title={t.servicesTitle} sub={t.servicesText} />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {t.services.map(([title, text], i) => (
            <motion.button
              key={i}
              onClick={() => pick(typeKeys[i])}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-[0_10px_30px_rgba(15,47,107,0.1)] transition-shadow hover:border-blue/30 hover:shadow-[0_20px_50px_rgba(29,91,214,0.2)] sm:p-4"
            >
              <div className="relative h-32 overflow-hidden rounded-2xl sm:h-48 lg:h-56">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <Media scene={scenes[i]} src={`/media/about/${files[i]}.jpg`} position="center 40%" still className="h-full w-full" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2556]/40 to-transparent" />
              </div>

              <span className="relative -mt-6 ml-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-[#2b7bf0] text-white shadow-[0_8px_18px_rgba(29,91,214,0.35)] ring-4 ring-white transition-all duration-300 group-hover:from-green group-hover:to-[#34c26b]">
                <Icon name={icons[i]} size={22} stroke={1.8} />
              </span>

              <div className="px-2 pb-2 pt-3">
                <div className="text-[16px] font-extrabold leading-tight text-heading sm:text-[20px]">{title}</div>
                <div className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-ink/60 sm:text-[14px]">{text}</div>
                <div className="mt-3 flex items-center gap-1.5 text-[13px] font-bold text-green sm:text-[14px]">See listings <Icon name="arrow" size={14} className="transition group-hover:translate-x-1" /></div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
