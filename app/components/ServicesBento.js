"use client";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";

const scenes = ["survey", "land", "keys", "build"];
const icons = ["home", "chart", "key", "building"];
const files = ["plot", "farm", "house", "commercial"];
const typeKeys = ["plot", "farm", "house", "commercial"];

// grid placement on a computer: plots get the big tile (our main business), farm land a wide one, the other two small
const place = [
  "col-span-2 h-64 sm:h-80 lg:row-span-2 lg:h-auto",
  "col-span-2 h-44 sm:h-52 lg:h-auto",
  "h-44 sm:h-52 lg:h-auto",
  "h-44 sm:h-52 lg:h-auto",
];

// Home page "Our services", bento version: one big tile and three smaller ones, each a full photo with a glass label.
// A tile filters the property cards below to that type.
export default function ServicesBento({ t, setFilters }) {
  const pick = (k) => {
    setFilters((f) => ({ ...f, type: k }));
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative">
      <div className="sec mx-auto max-w-[1300px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead kicker={t.servicesKicker} title={t.servicesTitle} sub={t.servicesText} />
          <a href="#properties" className="btn btn-outline">View all properties <Icon name="arrow" size={14} /></a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:h-[540px] lg:grid-cols-4 lg:grid-rows-2">
          {t.services.map(([title, text], i) => (
            <motion.button
              key={i}
              onClick={() => pick(typeKeys[i])}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className={`group relative overflow-hidden rounded-[1.5rem] text-left shadow-[0_16px_44px_rgba(15,47,107,0.2)] ring-1 ring-slate-200 ${place[i]}`}
            >
              <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110">
                <Media scene={scenes[i]} src={`/media/about/${files[i]}.jpg`} position="center 40%" still className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2556]/75 via-transparent to-transparent transition-opacity duration-500 group-hover:from-[#0a2556]/90" />

              {/* glass label */}
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 p-3 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-blue sm:h-11 sm:w-11"><Icon name={icons[i]} size={19} /></span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-extrabold leading-tight ${i === 0 ? "text-[17px] sm:text-xl" : "text-[15px] sm:text-[17px]"}`}>{title}</span>
                  <span className={`block truncate text-[11.5px] text-white/80 sm:text-[12.5px] ${i > 1 ? "lg:hidden xl:block" : ""}`}>{text}</span>
                </span>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/25 transition duration-300 group-hover:translate-x-1 group-hover:bg-green ${i > 1 ? "max-sm:hidden lg:hidden xl:flex" : ""}`}><Icon name="arrow" size={15} /></span>
              </div>

              <span className="absolute left-4 top-4 rounded-full bg-black/35 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.14em] text-white backdrop-blur">0{i + 1}</span>
              {i === 0 && <span className="absolute right-4 top-4 rounded-full bg-green px-3 py-1 text-[11px] font-bold text-white shadow-md">Our main work</span>}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
