"use client";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";

const scenes = ["survey", "land", "keys", "build"];
const icons = ["home", "chart", "key", "building"];
const files = ["plot", "farm", "house", "commercial"];
const typeKeys = ["plot", "farm", "house", "commercial"];

// Home page "Our services": one card per property type, each opens the properties page for that type.
export default function ServicesCards({ t, setFilters }) {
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.map(([title, text], i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}>
              <button onClick={() => pick(typeKeys[i])} className="group block w-full overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-[0_10px_30px_rgba(15,47,107,0.08)] transition-shadow hover:shadow-[0_20px_50px_rgba(29,91,214,0.2)]">
                <div className="relative aspect-[1.05] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    <Media scene={scenes[i]} src={`/media/about/${files[i]}.jpg`} position="center 40%" still className="h-full w-full" />
                  </div>
                  <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue shadow-md"><Icon name={icons[i]} size={18} /></span>
                </div>
                <div className="p-5">
                  <div className="text-[17px] font-bold text-heading">{title}</div>
                  <div className="mt-1 text-[13px] text-ink/60">{text}</div>
                  <div className="mt-4 flex items-center gap-1.5 text-[13px] font-bold text-green">See listings <Icon name="arrow" size={14} /></div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
