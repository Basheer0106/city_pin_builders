"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Icon from "./Icons";

const icons = ["phone", "pin", "doc", "key"];

// seconds in buying-scrub.mp4 where each step starts: phone enquiry, site visit, document check under the tent, registration and keys
const CUTS = [0, 2.5, 5, 7.5, 10];

// one segment of the progress bar: fills while its step is on screen
function Seg({ progress, i, on, onClick, title, n }) {
  const w = useTransform(progress, [i / 4, (i + 1) / 4], ["0%", "100%"]);
  return (
    <button onClick={onClick} className="group min-w-0 text-left" aria-label={title}>
      <div className="h-1 overflow-hidden rounded-full bg-white/25"><motion.div style={{ width: w }} className="h-full rounded-full bg-gradient-to-r from-[#8ee6b0] to-white" /></div>
      <div className={`mt-3 flex items-center gap-2 transition-opacity duration-300 ${on ? "opacity-100" : "opacity-55 group-hover:opacity-90"}`}>
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold transition-colors ${on ? "bg-green text-white" : "bg-white/25 text-white"}`}>{n}</span>
        <span className="hidden truncate text-[13px] font-bold text-white sm:block">{title}</span>
      </div>
    </button>
  );
}

// "How buying works": the road video is pinned to the screen and plays forward or backward as you scroll.
// The four steps line up with the four moments in the video (0, 25, 50 and 75%).
export default function HowItWorks({ t }) {
  const sec = useRef(null);
  const vid = useRef(null);
  const target = useRef(0);
  const cur = useRef(0);
  const [step, setStep] = useState(0);
  const [failed, setFailed] = useState(false);
  // phones get the lighter copy of the video so it loads fast on mobile data
  const [small, setSmall] = useState(false);
  useEffect(() => setSmall(window.matchMedia("(max-width: 700px)").matches), []);
  // the big video only starts downloading when the visitor scrolls close to this section
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = sec.current;
    if (!el || !("IntersectionObserver" in window)) { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "1500px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    target.current = v;
    setStep(Math.min(3, Math.max(0, Math.floor(v * 4))));
  });

  // ease the video towards the scroll position so it feels smooth rather than jumpy
  useEffect(() => {
    let raf;
    let last = performance.now();
    const loop = (now = performance.now()) => {
      // frame-rate independent easing, so the video keeps up with the scroll even when frames are dropped
      const dt = Math.min((now - last) / 1000, 0.5);
      last = now;
      cur.current += (target.current - cur.current) * (1 - Math.exp(-dt * 12));
      const v = vid.current;
      if (v && v.duration) {
        // each step owns an equal slice of scroll, mapped to the stretch of video where that moment happens
        const p = Math.min(cur.current, 0.999) * 4;
        const i = Math.floor(p);
        const want = (CUTS[i] + (CUTS[i + 1] - CUTS[i]) * (p - i)) * (v.duration / 10);
        if (Math.abs(v.currentTime - want) > 0.008) v.currentTime = want;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  const jump = (i) => {
    const el = sec.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + span * ((i + 0.5) / 4), behavior: "smooth" });
  };

  return (
    <section id="process" ref={sec} className="relative h-[460vh] bg-[#0a2556]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:gap-4 max-sm:pt-[68px] max-sm:bg-gradient-to-b max-sm:from-[#0a2556] max-sm:via-[#0d3d73] max-sm:to-[#071a3d]">
        {!failed && (
          <video ref={vid} src={near ? (small ? "/media/buying-scrub-sm.mp4?v=3" : "/media/buying-scrub.mp4?v=3") : undefined} poster="/media/buying-poster.jpg" muted playsInline preload="auto" onError={() => setFailed(true)} className="absolute object-cover max-sm:relative max-sm:order-2 max-sm:mx-3 max-sm:shrink-0 max-sm:aspect-[10/9] max-sm:h-auto max-sm:w-[calc(100%-1.5rem)] max-sm:rounded-2xl max-sm:shadow-[0_20px_50px_rgba(0,0,0,0.45)] max-sm:ring-1 max-sm:ring-white/15 sm:inset-0 sm:h-full sm:w-full" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a2556]/60 via-transparent to-[#0a2556]/80 max-sm:from-[#0a2556]/0 max-sm:via-transparent max-sm:to-[#0a2556]/0" />

        {/* heading */}
        <div className="absolute inset-x-0 top-0 px-5 pt-24 text-center sm:pt-28 max-sm:static max-sm:order-1 max-sm:pt-0">
          <div className="sec-kicker text-[#8ee6b0]">{t.howKicker}</div>
          <h2 className="mx-auto mt-1 max-w-3xl text-[1.7rem] font-extrabold leading-tight text-white sm:text-5xl">{t.howTitle}</h2>
          <p className="mx-auto mt-3 hidden max-w-xl text-[15px] text-white/75 sm:block">{t.howSub}</p>
        </div>

        {/* current step + progress */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-7 sm:pb-10 max-sm:static max-sm:order-3 max-sm:pb-0">
          <div className="mx-auto max-w-[1100px]">
            <div className="relative mx-auto mb-7 min-h-[132px] max-w-xl sm:min-h-[150px] max-sm:mb-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-3xl border border-white/20 bg-white/15 p-5 text-center text-white shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-7"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue shadow-lg"><Icon name={icons[step]} size={22} stroke={1.8} /></span>
                  <h3 className="mt-3 text-xl font-extrabold sm:text-2xl">{t.steps[step][0]}</h3>
                  <p className="mx-auto mt-1.5 max-w-md text-[13.5px] leading-relaxed text-white/85 sm:text-[14.5px]">{t.steps[step][1]}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-4 gap-3 sm:gap-5">
              {t.steps.map(([title], i) => (
                <Seg key={i} i={i} n={i + 1} title={title} on={step === i} progress={scrollYProgress} onClick={() => jump(i)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
