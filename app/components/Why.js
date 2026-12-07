"use client";
import { motion } from "framer-motion";
import Icon from "./Icons";
import Media from "./Media";
import SectionHead from "./SectionHead";

const icons = ["doc", "road", "chart", "pin"];

export default function Why({ t }) {
  return (
    <section id="why" className="relative overflow-hidden py-2">
      <div className="relative mx-auto flex min-h-[310px] max-w-[1700px] items-center overflow-hidden">
        {/* green fields and hills across the strip */}
        <div className="absolute inset-0"><Media scene="land" src="/media/plot-to-home.webp" position="center 60%" still className="h-full w-full" /></div>

        {/* deep green glass: strong on the left, letting the landscape show through towards the right */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,37,86,0.96) 0%, rgba(15,47,107,0.9) 34%, rgba(29,91,214,0.68) 62%, rgba(31,160,90,0.38) 88%, rgba(31,160,90,0.12) 100%)" }} />

        {/* soft cream waves top and bottom */}
        <svg viewBox="0 0 1600 90" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-14 w-full sm:h-20" aria-hidden>
          <defs><linearGradient id="whyTopGlow" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.6" stopColor="#8ee6b0" stopOpacity="0.9" /><stop offset="1" stopColor="#cdf3dc" stopOpacity="0.5" /></linearGradient></defs>
          <path d="M0 0H1600V14C1380 4 1180 62 900 52C640 44 420 78 220 62C120 54 50 34 0 40Z" fill="#ffffff" />
          <path d="M0 40C50 34 120 54 220 62C420 78 640 44 900 52C1180 62 1380 4 1600 14" fill="none" stroke="url(#whyTopGlow)" strokeWidth="3" />
        </svg>
        <svg viewBox="0 0 1600 90" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full rotate-180 sm:h-20" aria-hidden>
          <path d="M0 0H1600V24C1300 70 1000 8 700 44C440 74 200 40 0 62Z" fill="#ffffff" />
          <path d="M0 62C200 40 440 74 700 44C1000 8 1300 70 1600 24" fill="none" stroke="url(#whyTopGlow)" strokeWidth="3" />
        </svg>

        <div className="relative z-10 grid w-full items-center gap-8 px-8 py-10 sm:px-14 lg:grid-cols-[0.85fr_2fr] lg:pr-[20%] xl:px-24 xl:pr-[21%]">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-white">
            <SectionHead dark kicker={t.why[0]} title={<>{t.why[1]}<span className="text-[#8ee6b0]">{t.why[2]}</span></>} sub={t.whyText} />
            <a href="#contact" className="btn btn-outline-dark mt-5">{t.learn} <Icon name="arrow" size={14} /></a>
          </motion.div>

          <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
            {t.trust.map(([a, b], i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="flex flex-col items-center gap-2 px-3 text-center text-white sm:border-r sm:border-white/30 sm:last:border-0"
              >
                <Icon name={icons[i]} size={38} stroke={1.4} className="text-white" />
                <div className="text-[13px] font-bold">{a}</div>
                <div className="text-[10.5px] text-white/80">{b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
