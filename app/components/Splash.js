"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// How long the screen stays before it lifts away (milliseconds).
const DURATION = 3200;
// Taps in the first moments are ignored, so a stray touch on a phone cannot skip it.
const SKIP_AFTER = 1200;

// Plays the green-screen MP4 and removes the green from every frame, so the logo animation sits on the page with no background.
// Works in every browser (used for Safari / iPhone, which cannot play transparent WebM).
function KeyedVideo({ onEnd, onFail }) {
  const v = useRef(null);
  const c = useRef(null);
  useEffect(() => {
    const video = v.current, canvas = c.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let raf, last = -1, dead = false;
    const draw = () => {
      if (dead) return;
      if (video.readyState >= 2 && video.currentTime !== last) {
        last = video.currentTime;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height), d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const dist = Math.sqrt((r - 60) * (r - 60) + (g - 212) * (g - 212) + (b - 32) * (b - 32));
          const a = dist <= 45 ? 0 : dist >= 110 ? 1 : (dist - 45) / 65;
          if (a < 1) { const m = r > b ? r : b; if (g > m) d[i + 1] = m; } // remove the green tint from the soft edges
          d[i + 3] = a * 255;
        }
        ctx.putImageData(img, 0, 0);
      }
      raf = requestAnimationFrame(draw);
    };
    video.playbackRate = 1.4;
    video.play().then(() => { raf = requestAnimationFrame(draw); }).catch(onFail);
    return () => { dead = true; cancelAnimationFrame(raf); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <video ref={v} src="/media/splash-green.mp4?v=2" muted playsInline preload="auto" onEnded={onEnd} onError={onFail} style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />
      <canvas ref={c} width={640} height={487} className="relative h-auto translate-y-[6%]" style={{ width: "min(92vw, calc(min(62vh, 480px) * 1.3142))" }} />
    </>
  );
}

// Opening screen: the real logo is revealed from the bottom up with soft rings spreading behind it,
// then the whole screen lifts away. It plays on every fresh load of the site and can be skipped with a tap after a moment.
export default function Splash() {
  const [show, setShow] = useState(true);
  const start = useRef(0); // set when it appears (Date.now() cannot be read while the page is prerendered)
  // "video": the animated logo (transparent WebM). "still": the simple logo reveal, used where transparent video is not supported (Safari) or fails.
  const [mode, setMode] = useState("video");
  const vid = useRef(null);

  useEffect(() => {
    start.current = Date.now();
    document.body.style.overflow = "hidden";
    const ua = navigator.userAgent;
    const safari = /safari/i.test(ua) && !/chrome|chromium|crios|android|edg|fxios/i.test(ua);
    const ok = !safari && document.createElement("video").canPlayType('video/webm; codecs="vp9"');
    // Safari / iPhone cannot play transparent WebM, so there the green-screen MP4 is keyed to transparent in a canvas instead
    if (!ok) setMode("canvas");
    else if (vid.current) { vid.current.playbackRate = 1.4; vid.current.play?.().catch(() => setMode("still")); }
    return () => { document.body.style.overflow = ""; };
  }, []);

  // the still version lifts away after a few seconds; the video version lifts when it finishes (with a safety limit)
  useEffect(() => {
    const timer = setTimeout(() => setShow(false), mode === "still" ? DURATION : 12000);
    return () => clearTimeout(timer);
  }, [mode]);

  // give scrolling back once it has gone
  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  const skip = () => { if (Date.now() - start.current > SKIP_AFTER) setShow(false); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          onClick={skip}
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ borderRadius: "0 0 50% 50% / 0 0 5% 5%" }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white"
          role="status"
          aria-label="Loading City Pin Builders"
        >
          {/* soft colour washes and a faint plot-grid */}
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 50% at 20% 15%, rgba(29,91,214,0.14), transparent 70%), radial-gradient(55% 50% at 85% 90%, rgba(31,160,90,0.16), transparent 70%)" }} />
          <div className="pointer-events-none absolute inset-0 opacity-[0.5]" style={{ backgroundImage: "linear-gradient(rgba(29,91,214,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(29,91,214,0.07) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(circle at center, #000 10%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle at center, #000 10%, transparent 70%)" }} />

          <div className="relative flex w-full flex-col items-center px-4 text-center sm:px-6">
            {/* the real logo (transparent copy), revealed from the bottom up with soft rings spreading behind it */}
            {mode === "video" && (
              <video ref={vid} src="/media/splash-logo.webm?v=2" muted playsInline autoPlay preload="auto"
                onLoadedMetadata={(e) => { e.currentTarget.playbackRate = 1.4; }}
                onEnded={() => setTimeout(() => setShow(false), 600)}
                onError={() => setMode("still")}
                className="relative h-auto translate-y-[6%] object-contain" style={{ width: "min(92vw, calc(min(62vh, 480px) * 1.3142))", aspectRatio: "947 / 720" }} />
            )}
            {mode === "canvas" && <KeyedVideo onEnd={() => setTimeout(() => setShow(false), 600)} onFail={() => setMode("still")} />}
            <div className={`relative items-center justify-center ${mode === "still" ? "flex" : "hidden"}`}>
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className="absolute aspect-square w-[min(62vw,330px)] rounded-full border-2 border-blue/25"
                  initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1.1 + i * 0.3, opacity: [0, 0.6, 0] }}
                  transition={{ delay: 0.9 + i * 0.35, duration: 1.8, ease: "easeOut" }} />
              ))}
              <motion.img
                src="/logo-clear.png?v=3" alt="City Pin Builders Land & Home's"
                initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0, scale: 0.94 }}
                animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="relative h-[min(44vh,330px)] w-auto drop-shadow-[0_18px_30px_rgba(15,47,107,0.18)] [@media(max-height:520px)]:h-[52vh]" />
            </div>

            {mode === "still" && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.6 }} className="mt-5 max-w-[18rem] text-[10.5px] font-bold uppercase tracking-[0.18em] text-green sm:mt-6 sm:max-w-none sm:text-[13px] sm:tracking-[0.3em] [@media(max-height:520px)]:mt-2">Dream. Invest. Live Better.</motion.div>}

            {/* loading line */}
            {mode === "still" && <div className="mt-7 h-1 w-40 overflow-hidden rounded-full bg-slate-200 sm:mt-9 sm:w-52 [@media(max-height:520px)]:mt-4">
              <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ delay: 0.2, duration: 2.8, ease: "easeInOut" }} className="h-full rounded-full bg-gradient-to-r from-blue to-green" />
            </div>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
