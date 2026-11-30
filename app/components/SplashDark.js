"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const chips = ["Plots", "Farm land", "Homes"];
const sparks = [
  { x: -78, y: -40, c: "#8ee6b0", d: 0 }, { x: 84, y: -62, c: "#7fb2ff", d: 0.6 }, { x: 96, y: 22, c: "#8ee6b0", d: 1.1 },
  { x: -96, y: 30, c: "#7fb2ff", d: 0.3 }, { x: 18, y: -92, c: "#8ee6b0", d: 0.9 },
];

// Opening screen, dark and cinematic: the emblem glows inside thin rings, the name spreads out letter by letter,
// and three chips light up one after another. Then the screen fades away. It plays every time the site is opened
// or refreshed, and can be skipped with a click.
export default function SplashDark() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => setShow(false), reduce ? 700 : 3600);
    return () => { clearTimeout(timer); document.body.style.overflow = ""; };
  }, []);

  // give scrolling back once it has gone
  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          onClick={() => setShow(false)}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0b1226]"
          role="status"
          aria-label="Loading City Pin Builders"
        >
          {/* deep navy with a soft blue and green glow */}
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(48% 42% at 50% 34%, rgba(29,91,214,0.42), rgba(31,160,90,0.14) 55%, transparent 78%), linear-gradient(180deg, #0b1226 0%, #0a1a35 55%, #08121f 100%)" }} />

          <div className="relative flex flex-col items-center px-6 text-center">
            {/* emblem inside thin rings */}
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <motion.span className="absolute inset-0 rounded-full border border-white/10" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1.25, opacity: 1 }} transition={{ delay: 0.2, duration: 1.4, ease: "easeOut" }} />
              <motion.span className="absolute inset-[14%] rounded-full border border-[#7fb2ff]/35" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1, duration: 1.2, ease: "easeOut" }} />
              <motion.span className="absolute inset-[30%] rounded-full border border-[#8ee6b0]/25" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: [1, 1.06, 1], opacity: 1 }} transition={{ opacity: { delay: 0.4, duration: 1 }, scale: { delay: 1.2, duration: 2.4, repeat: Infinity, ease: "easeInOut" } }} />

              {sparks.map((s, i) => (
                <motion.span key={i} className="absolute h-1.5 w-1.5 rounded-full" style={{ background: s.c, boxShadow: `0 0 10px ${s.c}`, left: `calc(50% + ${s.x}px)`, top: `calc(50% + ${s.y}px)` }}
                  initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.3, 1, 0], y: [0, -10, 0] }} transition={{ delay: 0.9 + s.d, duration: 2.6, repeat: Infinity }} />
              ))}

              <motion.img src="/emblem.png" alt="" width={130} height={130}
                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.25, duration: 1, ease: "easeOut" }}
                className="relative h-[110px] w-[110px] brightness-[1.35] saturate-[1.3] drop-shadow-[0_0_28px_rgba(80,150,255,0.55)] sm:h-[130px] sm:w-[130px]" />
            </div>

            {/* name: spreads out as it appears */}
            <motion.h1 initial={{ opacity: 0, letterSpacing: "0.15em" }} animate={{ opacity: 1, letterSpacing: "0.42em" }} transition={{ delay: 0.8, duration: 1.4, ease: "easeOut" }}
              className="-mt-2 mr-[-0.42em] text-[2.4rem] font-medium uppercase leading-none text-[#f4f1ea] sm:text-6xl">
              City Pin
            </motion.h1>
            <motion.div initial={{ opacity: 0, letterSpacing: "0.12em" }} animate={{ opacity: 1, letterSpacing: "0.34em" }} transition={{ delay: 1.1, duration: 1.4, ease: "easeOut" }}
              className="mr-[-0.34em] mt-5 text-[11px] font-medium uppercase text-[#f4f1ea]/85 sm:mt-6 sm:text-[15px]">
              Builders Land &amp; Home&apos;s
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.7 }} className="mt-9 text-[14px] text-[#f4f1ea]/70 sm:text-[15px]">
              Dream. Invest. Live Better.
            </motion.p>

            {/* three chips that light up in turn */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {chips.map((c, i) => (
                <motion.span key={c} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 + i * 0.25, duration: 0.5 }}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-[#f4f1ea] backdrop-blur">
                  <motion.span className="h-2.5 w-2.5 rounded-full" initial={{ backgroundColor: "rgba(255,255,255,0.25)", boxShadow: "0 0 0 rgba(0,0,0,0)" }}
                    animate={{ backgroundColor: "#8ee6b0", boxShadow: "0 0 14px #8ee6b0" }} transition={{ delay: 2.3 + i * 0.4, duration: 0.4 }} />
                  {c}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
