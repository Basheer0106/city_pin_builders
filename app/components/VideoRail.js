"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import SectionHead from "./SectionHead";
import { useSite } from "./SiteData";
import { REELS } from "../data";

// Cinematic reel carousel: the centre reel is big and plays inline (Instagram's official embed),
// the others sit smaller and dimmed on both sides. Click a side card, use the arrows, drag, or wait.
export default function VideoRail({ t, lang }) {
  const { contact: CONTACT } = useSite();
  // Shorts come straight from the business's YouTube channel (see app/api/youtube/route.js).
  // If YouTube cannot be reached, the built-in reels are shown instead.
  const [fromInstagram, setFromInstagram] = useState(null);
  const first = useRef(true);
  const [active, setActive] = useState(0);
  useEffect(() => {
    let off = false;
    const load = () => fetch("/api/youtube").then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (off || !d?.reels?.length) return;
      // start on the newest Short the first time; later refreshes keep the current one playing
      setFromInstagram((old) => (old && old.map((x) => x.id).join() === d.reels.map((x) => x.id).join() ? old : d.reels));
      if (first.current) { first.current = false; setActive(0); }
    }).catch(() => {});
    load();
    const id = setInterval(load, 5 * 60 * 1000); // pick up newly uploaded Shorts while the page stays open
    const vis = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", vis);
    return () => { off = true; clearInterval(id); document.removeEventListener("visibilitychange", vis); };
  }, []);
  const codeOf = (u) => (u || "").match(new RegExp("instagram\\.com/(?:[^/?#]+/)?(?:reels?|p|tv)/([^/?#]+)"))?.[1];
  const reels = (fromInstagram || REELS).filter((l) => l.yt || codeOf(l.post));
  const n = reels.length;
  useEffect(() => { setActive((a) => Math.min(a, Math.max(0, n - 1))); }, [n]);
  const [playing, setPlaying] = useState(false);
  const iframes = useRef({});
  const [hover, setHover] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // the YouTube player is only created once the card has settled in the centre at full size (created mid-animation it can render small, in the corner)
  const [liveYt, setLiveYt] = useState(null);
  const curYt = reels[active]?.yt;
  // the player also keeps the size it was created at, so it is rebuilt whenever the window is resized or turned
  const [rk, setRk] = useState(0);
  useEffect(() => {
    let t;
    const on = () => { clearTimeout(t); setLiveYt(null); t = setTimeout(() => setRk((k) => k + 1), 350); };
    window.addEventListener("resize", on);
    return () => { clearTimeout(t); window.removeEventListener("resize", on); };
  }, []);
  useEffect(() => {
    setLiveYt(null);
    if (!curYt) return;
    const t = setTimeout(() => setLiveYt(curYt), 900);
    return () => clearTimeout(t);
  }, [curYt, active, narrow, rk]);

  const go = (i) => { setPlaying(false); setActive(((i % n) + n) % n); };

  // a Short that has finished moves the row on to the next one (YouTube tells us through its player messages)
  useEffect(() => {
    if (n < 2) return;
    const on = (e) => {
      if (e.origin !== "https://www.youtube.com" || typeof e.data !== "string") return;
      let d; try { d = JSON.parse(e.data); } catch { return; }
      if (e.source !== iframes.current.live?.contentWindow) return;
      const ended = (d.event === "onStateChange" && d.info === 0) || (d.event === "infoDelivery" && (d.info?.playerState === 0 || (d.info?.duration > 1 && d.info?.currentTime >= d.info.duration - 0.35)));
      if (ended) setActive((a) => (a + 1) % n);
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [n]);

  // gentle auto-advance until someone hovers or presses play
  useEffect(() => {
    if (playing || hover || n < 2 || reels[active]?.yt) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 4500);
    return () => clearInterval(id);
  }, [playing, hover, n, active, reels]);

  // coverflow geometry: centre card is full size, each step outwards is smaller and tucked right against its neighbour
  const w = narrow ? 215 : 300;
  const h = Math.round((w * 16) / 9);
  const sc = (k) => Math.max(1 - 0.12 * k, 0.5);
  const xOf = (off) => {
    const k = Math.abs(off);
    if (k === 0) return 0;
    let d = w / 2;
    for (let j = 1; j < k; j++) d += w * sc(j);
    d += (w * sc(k)) / 2 + (narrow ? -8 : 2);
    return Math.sign(off) * d;
  };

  if (n === 0) return null;
  return (
    <section id="videos" className="py-4">
      <div className="relative overflow-hidden bg-gradient-to-b from-[#071a3d] via-[#0a2556] to-[#0c3a52] pb-8 pt-8">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-green/25 blur-3xl" />

        <div className="relative flex flex-wrap items-end justify-between gap-4 px-6 sm:px-12">
          <SectionHead dark title={t.videos} sub={t.videosSub} line />
          <a href={CONTACT.youtube || CONTACT.instagram} target="_blank" rel="noreferrer" className="btn btn-outline-dark !py-2.5">{t.viewChannel} →</a>

        </div>

        {/* stage */}
        <div className="relative mt-8" style={{ height: h + 30 }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <motion.div
            className="absolute inset-0"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => { if (info.offset.x < -60) go(active + 1); else if (info.offset.x > 60) go(active - 1); }}
          >
            {reels.map((r, i) => {
              let off = i - active;
              if (off > n / 2) off -= n;
              if (off < -n / 2) off += n;
              const abs = Math.abs(off);
              const centre = off === 0;
              const code = codeOf(r.post);
              return (
                <motion.div
                  key={r.id}
                  initial={false}
                  animate={{ x: xOf(off), scale: sc(abs), opacity: abs > 3 ? 0 : 1 - abs * 0.12, zIndex: 10 - abs }}
                  transition={{ type: "spring", stiffness: 110, damping: 20, mass: 0.9 }}
                  style={{ width: w, height: h, left: `calc(50% - ${w / 2}px)`, top: 15, pointerEvents: abs > 3 ? "none" : "auto" }}
                  className="absolute"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={r.title}
                    onClick={() => (centre ? setPlaying(true) : go(i))}
                    onKeyDown={(e) => e.key === "Enter" && (centre ? setPlaying(true) : go(i))}
                    className={`group relative h-full w-full cursor-pointer overflow-hidden rounded-[1.6rem] bg-black ring-1 transition-shadow duration-500 ${centre ? "shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-white/40" : "ring-white/10"}`}
                  >
                    {centre && r.yt && liveYt === r.yt ? (
                      // a YouTube Short: starts by itself (muted), and the row moves on when it ends
                      <iframe key={r.yt} ref={(el) => { if (el) iframes.current.live = el; }}
                        src={`https://www.youtube.com/embed/${r.yt}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&origin=${typeof window !== "undefined" ? window.location.origin : ""}`}
                        onLoad={(e) => {
                          // ask the player to report its state; repeat a few times in case it was not ready yet
                          const w = e.currentTarget.contentWindow; let k = 0;
                          const ping = () => { w?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "https://www.youtube.com"); w?.postMessage(JSON.stringify({ event: "command", func: "addEventListener", args: ["onStateChange"] }), "https://www.youtube.com"); };
                          ping(); const t = setInterval(() => { ping(); if (++k > 8) clearInterval(t); }, 700);
                        }}
                        title={r.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="absolute left-0 top-0 origin-top-left border-0 bg-black" style={{ width: 360, height: 640, transform: `scale(${w / 360})` }} />
                    ) : centre && playing && code ? (
                      <iframe src={`https://www.instagram.com/p/${code}/embed`} title={r.title} allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full border-0 bg-white" />
                    ) : (
                      <>
                        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                          <Media scene={r.scene} src={r.image || `/media/listings/${r.id}.jpg`} position="center 30%" still className="h-full w-full" />
                        </div>
                        <div className={`absolute inset-0 transition-colors duration-500 ${centre ? "bg-gradient-to-t from-black/75 via-black/5 to-black/20" : "bg-gradient-to-t from-black/80 via-black/30 to-black/45"}`} />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className={`flex items-center justify-center rounded-full bg-white text-blue shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition duration-300 group-hover:scale-110 ${centre ? "h-16 w-16" : "h-12 w-12 opacity-90"}`}><Icon name="play" size={centre ? 24 : 18} fill /></span>
                        </span>
                        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                          <div className={`font-bold leading-snug ${centre ? "text-[16px]" : "text-[13px]"} line-clamp-2`}>{lang === "ta" ? r.ta : r.title}</div>
                          {centre && <div className="mt-1 text-[12px] text-white/70">{[r.date, r.price].filter(Boolean).join(" · ")}</div>}
                        </div>
                        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-white backdrop-blur">Reel</span>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <button onClick={() => go(active - 1)} aria-label="Previous" className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-blue sm:left-8"><Icon name="left" size={18} /></button>
          <button onClick={() => go(active + 1)} aria-label="Next" className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-blue sm:right-8"><Icon name="right" size={18} /></button>
        </div>

        {/* dots */}
        <div className="relative mt-6 flex justify-center gap-2">
          {reels.map((r, i) => (
            <button key={r.id} onClick={() => go(i)} aria-label={`Reel ${i + 1}`} className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-[#34c26b]" : "w-2 bg-white/35 hover:bg-white/60"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
