"use client";
import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion } from "framer-motion";
import { Pin } from "./Logo";

// six plots either side of a road, laid out like a survey sheet
const plots = [
  { x: 14, y: 12, w: 122, h: 58 }, { x: 14, y: 80, w: 122, h: 58 }, { x: 14, y: 148, w: 122, h: 58 },
  { x: 184, y: 12, w: 122, h: 58 }, { x: 184, y: 80, w: 122, h: 58 }, { x: 184, y: 148, w: 122, h: 58 },
];
const TARGET = 4; // the plot the pin lands on

// Opening screen, survey version: the plot layout is drawn line by line, the plots fill with colour, a pin drops onto
// one of them, and the name appears while a counter runs to 100. Then the screen lifts away. It plays every time the
// site is opened or refreshed, and can be skipped with a click.
export default function SplashSurvey() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    const counter = animate(0, 100, { duration: reduce ? 0.4 : 3, ease: "easeInOut", delay: reduce ? 0 : 0.2, onUpdate: (v) => setPct(Math.round(v)) });
    const timer = setTimeout(() => setShow(false), reduce ? 700 : 3700);
    return () => { counter.stop(); clearTimeout(timer); document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          onClick={() => setShow(false)}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ borderRadius: "0 0 50% 50% / 0 0 5% 5%" }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white"
          role="status"
          aria-label="Loading City Pin Builders"
        >
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 50% at 18% 12%, rgba(29,91,214,0.13), transparent 70%), radial-gradient(55% 50% at 88% 92%, rgba(31,160,90,0.16), transparent 70%)" }} />

          <div className="relative flex flex-col items-center px-6 text-center">
            {/* the survey sheet */}
            <svg viewBox="0 0 320 220" className="w-[min(78vw,380px)] overflow-visible" aria-hidden>
              {/* road: two edges and a dashed centre line */}
              {[135, 185].map((x, i) => (
                <motion.line key={x} x1={x} y1={4} x2={x} y2={216} stroke="#1d5bd6" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15 + i * 0.1, duration: 1, ease: "easeInOut" }} />
              ))}
              <motion.line x1={160} y1={8} x2={160} y2={212} stroke="#1fa05a" strokeWidth="1.8" strokeDasharray="7 7" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.7, duration: 1, ease: "easeInOut" }} />

              {/* plots: outlines draw in, then colour fills */}
              {plots.map((p, i) => (
                <g key={i}>
                  <motion.rect x={p.x} y={p.y} width={p.w} height={p.h} rx={5} fill={i === TARGET ? "#1fa05a" : i % 2 ? "#1d5bd6" : "#34c26b"}
                    initial={{ opacity: 0 }} animate={{ opacity: i === TARGET ? [0, 0, 0.9] : 0.13 }} transition={{ delay: 1.3 + i * 0.12, duration: i === TARGET ? 1.6 : 0.6 }} />
                  <motion.rect x={p.x} y={p.y} width={p.w} height={p.h} rx={5} fill="none" stroke="#1d5bd6" strokeWidth="1.8"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.9, ease: "easeInOut" }} />
                </g>
              ))}

              {/* corner stones */}
              {plots.flatMap((p, i) => [[p.x, p.y], [p.x + p.w, p.y], [p.x, p.y + p.h], [p.x + p.w, p.y + p.h]].map(([cx, cy], k) => (
                <motion.circle key={`${i}-${k}`} cx={cx} cy={cy} r={2.4} fill="#fff" stroke="#1d5bd6" strokeWidth="1.4"
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9 + i * 0.08, duration: 0.3 }} style={{ transformOrigin: `${cx}px ${cy}px` }} />
              )))}

              {/* the pin lands on one plot, with a ring */}
              <motion.circle cx={plots[TARGET].x + plots[TARGET].w / 2} cy={plots[TARGET].y + plots[TARGET].h / 2 + 12} r={6} fill="none" stroke="#fff" strokeWidth="2"
                initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: [0.3, 3.2], opacity: [0, 0.9, 0] }} transition={{ delay: 2.05, duration: 1.1, ease: "easeOut" }}
                style={{ transformOrigin: `${plots[TARGET].x + plots[TARGET].w / 2}px ${plots[TARGET].y + plots[TARGET].h / 2 + 12}px` }} />
              <motion.g initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 190, damping: 11, delay: 1.9 }}>
                <g transform={`translate(${plots[TARGET].x + plots[TARGET].w / 2 - 8} ${plots[TARGET].y + plots[TARGET].h / 2 - 36}) scale(1.35)`}>
                  <circle cx="6" cy="6" r="5.4" fill="#ef4a3c" /><circle cx="4.3" cy="4.3" r="1.6" fill="#ff9d92" />
                  <rect x="5.2" y="11" width="1.6" height="14" rx="0.8" fill="#8aa3c4" />
                </g>
              </motion.g>
            </svg>

            {/* name */}
            <div className="mt-7 flex items-center text-[2.3rem] font-black uppercase leading-none tracking-[0.06em] text-blue sm:text-6xl" aria-hidden>
              {"City".split("").map((c, i) => (
                <motion.span key={`a${i}`} initial={{ y: 36, opacity: 0, filter: "blur(8px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} transition={{ delay: 1.6 + i * 0.07, duration: 0.5 }}>{c}</motion.span>
              ))}
              <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 12, delay: 2 }} className="mx-1 inline-flex sm:mx-2"><Pin h={44} /></motion.span>
              {"Pin".split("").map((c, i) => (
                <motion.span key={`b${i}`} initial={{ y: 36, opacity: 0, filter: "blur(8px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} transition={{ delay: 2.1 + i * 0.07, duration: 0.5 }}>{c}</motion.span>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 0.6 }} className="mt-2 font-serif text-[15px] text-ink/70 sm:text-lg">Builders Land &amp; Home&apos;s</motion.div>

            {/* counter */}
            <div className="mt-8 flex w-56 items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-gradient-to-r from-blue to-green" style={{ width: `${pct}%` }} /></div>
              <span className="w-10 text-right text-[13px] font-bold tabular-nums text-ink/60">{pct}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
