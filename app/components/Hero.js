"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Media from "./Media";
import Icon from "./Icons";
import TrustBar from "./TrustBar";
import { useSite } from "./SiteData";

// Instagram reel (Nov 13) where the owner speaks to camera. Shown through Instagram's official embed.
const TALK_REEL = "DftB4p8B87V";

// Pop-up that plays an Instagram reel through Instagram's official embed.
function EmbedModal({ reel, title, onClose }) {
  if (typeof document === "undefined") return null;
  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0a2556]/80 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="relative w-[min(92vw,420px)] overflow-hidden rounded-3xl bg-white shadow-2xl">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-lg text-white">×</button>
        <iframe src={`https://www.instagram.com/p/${reel}/embed`} title={title} allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="block h-[min(86vh,720px)] w-full border-0" />
      </div>
    </div>,
    document.body
  );
}

const fade = (d = 0) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.2, 0.8, 0.2, 1] } });

// A tile in the media row: photo / looping muted video, with a caption chip.
function Tile({ className = "", caption, scene, src, video, live, onOpen }) {
  return (
    <motion.div whileHover={{ y: -6 }} onClick={onOpen} onKeyDown={(e) => onOpen && e.key === "Enter" && onOpen()} role={onOpen ? "button" : undefined} tabIndex={onOpen ? 0 : undefined} aria-label={onOpen ? `${caption}: tap for details` : undefined}
      className={`group relative overflow-hidden rounded-3xl bg-slate-100 shadow-[0_16px_44px_rgba(15,47,107,0.16)] ring-1 ring-slate-200/70 ${onOpen ? "cursor-pointer" : ""} ${className}`}>
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><Media scene={scene} src={src} video={video} className="h-full w-full" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a2556]/70 via-transparent to-transparent" />
      <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11.5px] font-bold text-heading shadow-md">
        {live ? <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" /></span> : <span className="h-2 w-2 rounded-full bg-green" />}
        {caption}
      </span>
    </motion.div>
  );
}

// The team speaking to camera: poster + play button, click to watch with sound.
function TalkTile({ t, className = "" }) {
  const { contact: C } = useSite();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [embed, setEmbed] = useState(false);
  // the admin panel can set an uploaded video and/or an Instagram reel, a cover photo and a caption
  const custom = !!(C.talkVideo || C.talkReel);
  const videoSrc = C.talkVideo || "/media/hero/owner.mp4";
  const reel = C.talkReel || TALK_REEL;
  const cover = C.talkCover || (custom ? "" : "/media/listings/9.jpg");
  const caption = C.talkCaption || t.playTalk;
  const inlineReel = !!(C.talkReel && !C.talkVideo);
  // Instagram's embed has its own header and footer; draw it larger than the tile so only the video stays inside
  const boxRef = useRef(null);
  const [box, setBox] = useState({ w: 300, h: 400 });
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth || 300, h: el.clientHeight || 400 }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const iw = Math.max(box.w * 1.44, (box.h - 0) / 1.2 + 2);
  // an Instagram-only setup has no file to play, so it opens the reel pop-up straight away
  const onPlay = () => (failed || (C.talkReel && !C.talkVideo) ? setEmbed(true) : setPlaying(true));
  return (
    <motion.div ref={boxRef} whileHover={{ y: -6 }} className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue to-[#0f2f6b] shadow-[0_16px_44px_rgba(15,47,107,0.2)] ${className}`}>
      {/* illustrated placeholder until public/media/hero/owner.mp4 exists */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/15 ring-4 ring-white/30"><Icon name="user" size={46} stroke={1.4} /></div>
        <div className="flex h-10 items-end gap-1.5">
          {[0.5, 0.9, 0.6, 1, 0.7, 0.95, 0.55].map((h, i) => (<span key={i} className="w-1.5 origin-bottom rounded-full bg-[#34c26b]" style={{ height: `${h * 100}%`, animation: `rise ${0.5 + i * 0.09}s ease-in-out ${i * 0.06}s infinite alternate` }} />))}
        </div>
      </div>
      {/* poster: the reel's own cover from Instagram, or hero/owner.jpg if you add one */}
      {cover && <img src={cover} alt="" onError={(e) => (e.currentTarget.style.display = "none")} className="absolute inset-0 h-full w-full object-cover object-top" />}
      {/* an uploaded video plays by itself, muted and looping (browsers only allow sound after a tap) */}
      {C.talkVideo && !playing && <video src={C.talkVideo} poster={C.talkCover || undefined} autoPlay muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />}
      {!custom && <img src="/media/hero/owner.jpg" alt="" onError={(e) => (e.currentTarget.style.display = "none")} className="absolute inset-0 h-full w-full object-cover" />}
      {playing && !failed && (
        <video src={videoSrc} controls autoPlay playsInline onError={() => { setFailed(true); setPlaying(false); setEmbed(true); }} className="absolute inset-0 z-10 h-full w-full bg-black object-cover" />
      )}
      {embed && <EmbedModal reel={reel} title={caption} onClose={() => setEmbed(false)} />}
      {/* only an Instagram reel is set: show the reel itself in the tile (Instagram requires a tap to play) */}
      {inlineReel && (
        <iframe src={`https://www.instagram.com/p/${C.talkReel}/embed`} title={caption} allow="autoplay; encrypted-media; fullscreen" allowFullScreen scrolling="no"
          style={{ left: -(iw - box.w) / 2, width: iw, top: -64, height: 64 + iw * 1.2 + 320 }} className="absolute z-10 border-0 bg-black" />
      )}
      {!playing && !inlineReel && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2556]/75 via-transparent to-transparent" />
          <button onClick={onPlay} aria-label={caption}
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-blue shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition hover:scale-110">
            <span className="absolute inset-0 rounded-full bg-white/50" style={{ animation: "pulse-ring 2s ease-out infinite" }} />
            <Icon name="play" size={24} fill />
          </button>
          <span className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11.5px] font-bold text-heading shadow-md"><span className="h-2 w-2 rounded-full bg-green" />{caption}</span>
        </>
      )}
    </motion.div>
  );
}

export default function Hero({ t, filters, setFilters }) {
  const { contact: CONTACT } = useSite();
  return (
    <section id="top" className="relative pb-4">
      {/* photo background: the owner on the marked plots. Headline sits on the open right-hand side. */}
      <div className="relative overflow-hidden bg-[#0a2556] lg:min-h-[660px] lg:bg-gradient-to-br lg:from-[#eaf1ff] lg:to-[#eaf7ef] lg:pt-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="blob absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-blue/10 blur-3xl" />
          <div className="blob absolute -right-24 top-24 h-[26rem] w-[26rem] rounded-full bg-green/10 blur-3xl" style={{ animationDelay: "-6s" }} />
        </div>
        <img src="/media/hero/bg.webp" alt="City Pin Builders: marked residential plots with road access" onError={(e) => (e.currentTarget.style.display = "none")}
          className="absolute inset-0 h-full w-full object-cover object-[22%_6%] sm:object-[28%_10%] lg:object-[22%_30%]" />
        <video src="/media/hero/ambient.mp4" autoPlay muted loop playsInline preload="metadata" onError={(e) => (e.currentTarget.style.display = "none")} className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0" />
        {/* readable text area: white fade from the right (full cover on small screens) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a2556]/10 via-[#0a2556]/35 via-30% to-[#0a2556]/95 to-70% lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-l from-white/70 from-10% via-white/25 via-40% to-transparent to-62% lg:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-white/50 to-transparent lg:block" />

        <div className="relative mx-auto grid min-h-[700px] max-w-[1300px] items-end px-5 pb-24 pt-28 sm:min-h-[790px] sm:px-8 lg:min-h-0 lg:grid-cols-2 lg:items-stretch lg:pb-28 lg:pt-0">
          <div className="hidden lg:block" />
          <div className="[&_h1]:[text-shadow:0_2px_16px_rgba(10,37,86,0.75)] [&_p]:[text-shadow:0_1px_10px_rgba(10,37,86,0.85)] [&_li]:[text-shadow:0_1px_8px_rgba(10,37,86,0.85)] lg:pl-6 lg:[&_h1]:[text-shadow:0_2px_18px_rgba(255,255,255,0.9)] lg:[&_p]:[text-shadow:0_1px_10px_rgba(255,255,255,0.95)] lg:[&_li]:[text-shadow:0_1px_8px_rgba(255,255,255,0.95)]">
            <motion.span {...fade(0.1)} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8ee6b0] backdrop-blur lg:bg-green/10 lg:text-green lg:backdrop-blur-none">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8ee6b0] lg:bg-green" />{t.kicker}
            </motion.span>
            <motion.h1 {...fade(0.2)} className="mt-4 text-[2.7rem] font-extrabold leading-[1.04] tracking-tight text-white sm:mt-5 sm:text-6xl lg:text-heading xl:text-7xl">
              {t.heroA}<br /><span className="text-[#8ee6b0] lg:hidden">{t.heroB}</span><span className="neon hidden lg:inline">{t.heroB}</span>
            </motion.h1>
            <motion.p {...fade(0.35)} className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:rounded-2xl lg:bg-white/70 lg:px-4 lg:py-3 lg:text-ink lg:backdrop-blur-[3px]">{t.sub}</motion.p>
            <motion.div {...fade(0.5)} className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <a href="#properties" className="btn btn-primary !px-7 !py-3.5 text-sm">{t.explore} <Icon name="arrow" size={16} /></a>
              <a href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`} className="btn btn-outline !px-7 !py-3.5 text-sm"><Icon name="phone" size={16} /> {t.callUs}</a>
            </motion.div>
            <motion.ul {...fade(0.65)} className="mt-6 flex w-fit flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-white sm:mt-7 lg:text-ink lg:gap-x-6 lg:rounded-2xl lg:bg-white/70 lg:px-4 lg:py-2.5 lg:backdrop-blur-[3px]">
              {t.trust.slice(0, 3).map(([a]) => (<li key={a} className="flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-green text-white"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>{a}</li>))}
            </motion.ul>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-16 max-w-[1300px] px-5 sm:px-8">
        <TrustBar t={t} />
      </div>
    </section>
  );
}

// The photo and video grid (land photo | construction video | team speaking | more photos).
// It sits on the home page just below "Currently Selling".
// What a tapped tile shows: a card with the full photo or video, its details and an Enquire button.
function TileCard({ tile, onClose }) {
  const [vid, setVid] = useState(true);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  if (typeof document === "undefined") return null;
  const enquire = () => {
    window.dispatchEvent(new CustomEvent("cp-enquire", { detail: { msg: `I am interested in: ${tile.caption}. Please share details.`, title: tile.caption, kind: 0 } }));
    onClose();
    setTimeout(() => document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  };
  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-[#0a2556]/80 p-4 backdrop-blur-sm" role="dialog" aria-label={tile.caption}>
      <div onClick={(e) => e.stopPropagation()} className="relative my-auto w-[min(94vw,460px)] overflow-hidden rounded-3xl bg-white shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-lg text-white">×</button>
        <div className="flex max-h-[62vh] min-h-[220px] items-center justify-center bg-black">
          {tile.video && vid ? (
            <video src={tile.video} poster={tile.src || undefined} controls autoPlay muted loop playsInline onError={() => setVid(false)} className="max-h-[62vh] w-full object-contain" />
          ) : tile.src ? (
            <img src={tile.src} alt={tile.caption} className="max-h-[62vh] w-full object-contain" />
          ) : (
            <div className="p-10 text-white/60">{tile.caption}</div>
          )}
        </div>
        <div className="p-5 sm:p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green/12 px-3 py-1 text-[11px] font-bold text-green"><span className="h-1.5 w-1.5 rounded-full bg-green" />City Pin Builders</span>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight text-heading">{tile.caption}</h3>
          <p className="mt-2 whitespace-pre-line text-[14.5px] leading-relaxed text-ink/70">{tile.detail}</p>
          <button type="button" onClick={enquire} className="btn btn-green mt-5 w-full !py-3.5 text-sm">Enquire now <Icon name="arrow" size={16} /></button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function HeroMedia({ t }) {
  const { contact: C } = useSite();
  const [open, setOpen] = useState(null);
  // a tile the owner changed in the admin panel: their own video and/or photo and caption; otherwise the original
  const mine = (i, base) => {
    const c = C.tiles?.[i];
    const custom = !!(c && (c.video || c.image));
    return { caption: c?.caption || base.caption, src: custom ? c.image : base.src, video: custom ? c.video : base.video, detail: c?.detail || base.detail };
  };
  const a = mine(0, { caption: t.tiles[0], detail: "Plots that are ready to buy, with clear documents and road access. Tap Enquire and we will call you with the details.", src: "/media/hero/land.jpg", video: "/media/hero/plots.mp4" });
  const b = mine(1, { caption: t.tiles[1], detail: "See the kind of homes that can be built on your plot. Tap Enquire to talk to us about plans and prices.", src: undefined, video: "/media/hero/future.mp4" });
  const c3 = mine(2, { caption: t.tiles[3], detail: "Our new approved layout with roads and marked plots. Tap Enquire for plot sizes and prices.", src: "/media/hero/layout.jpg", video: "/media/hero/layout.mp4" });
  const d = mine(3, { caption: t.tiles[4], detail: "Agricultural land with water and road access. Tap Enquire for size, price and a site visit.", src: "/media/hero/farm.jpg", video: "/media/hero/farm.mp4" });
  return (
    <section className="relative pb-6 pt-2">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <motion.div {...fade(0.2)} className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-[520px] lg:grid-cols-4 lg:grid-rows-2">
          <Tile className="col-span-2 h-60 lg:col-span-1 lg:h-auto lg:row-span-2" caption={a.caption} scene="survey" src={a.src} video={a.video} onOpen={() => setOpen(a)} />
          <Tile className="col-span-2 h-60 lg:h-auto lg:col-span-2" caption={b.caption} scene="build" src={b.src} video={b.video} onOpen={() => setOpen(b)} />
          <TalkTile t={t} className="col-span-2 h-80 lg:col-span-1 lg:h-auto lg:row-span-2" />
          <Tile className="h-44 sm:h-56 lg:h-auto" caption={c3.caption} scene="survey" src={c3.src} video={c3.video} onOpen={() => setOpen(c3)} />
          <Tile className="h-44 sm:h-56 lg:h-auto" caption={d.caption} scene="land" src={d.src} video={d.video} onOpen={() => setOpen(d)} />
        </motion.div>
      </div>
      {open && <TileCard tile={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
