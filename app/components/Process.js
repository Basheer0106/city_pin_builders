"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Media from "./Media";
import { Title } from "./Reveal";

const scenes = ["land", "survey", "build", "keys"];

export default function Process({ t }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setI(Math.min(scenes.length - 1, Math.floor(p * scenes.length))));
  const [title, text] = t.stages[i];

  return (
    <section id="process" ref={ref} className="relative bg-ink" style={{ height: `${scenes.length * 100 + 40}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden p-3">
        <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
          <AnimatePresence>
            <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }}>
              <Media scene={scenes[i]} src={`/media/process/${i + 1}.jpg`} className="h-full w-full" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/40" />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 pt-28 sm:p-12 sm:pt-32">
            <Title parts={t.process} kicker={t.processKicker} center={false} light />

            <div>
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 40, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}
                  className="glass-dark max-w-md rounded-3xl p-6 text-white">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-ink">0{i + 1}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60">{i + 1} / {scenes.length}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-white/75">{text}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center gap-3">
                {t.stages.map(([n], k) => (
                  <div key={k} className="flex-1">
                    <div className="h-1 overflow-hidden rounded-full bg-white/25">
                      <motion.div className="h-full bg-white" animate={{ width: k <= i ? "100%" : "0%" }} transition={{ duration: 0.6 }} />
                    </div>
                    <div className={`mt-2 hidden text-[11px] font-medium sm:block ${k === i ? "text-white" : "text-white/50"}`}>{n}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
