"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Media from "./Media";
import OwnerRequest from "./OwnerRequest";
import SectionHead from "./SectionHead";
import Icon from "./Icons";
import TrustBar from "./TrustBar";
import { useSite } from "./SiteData";

// Instagram reel (Nov 13) where the owner speaks to camera. Shown through Instagram's official embed.
const TALK_SHORT = "8t36t63ph3g"; // shown until the owner sets a video in the admin panel

const fade = (d = 0) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.2, 0.8, 0.2, 1] } });

// The "who we are" video. It starts by itself (muted, as browsers require) when the visitor scrolls to it and stops when they scroll away.
// Plays the video file uploaded in the admin panel; if there is none, the YouTube link set there.
function TalkTile({ t, className = "" }) {
  const { contact: C } = useSite();
  const id = C.talkYoutube || TALK_SHORT;
  const box = useRef(null);
  const vid = useRef(null);
  const yt = useRef(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false); // the YouTube player is only loaded once the visitor gets here
  // Sound is wanted by default, but browsers only allow it once the visitor has tapped, clicked or pressed a key somewhere on the page
  // (scrolling does not count). Until then the video plays silently; the first tap turns the sound on by itself.
  const [wanted, setWanted] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const sound = wanted && allowed;
  useEffect(() => {
    // iPhones pause a video that is un-muted from outside the player, so there only the button turns sound on
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) return;
    if (navigator.userActivation?.hasBeenActive) { setAllowed(true); return; }
    const events = ["pointerup", "keydown"];
    const on = (e) => { if (e.target.closest?.("[data-sound]")) return; if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; setAllowed(true); };
    events.forEach((n) => window.addEventListener(n, on));
    return () => events.forEach((n) => window.removeEventListener(n, on));
  }, []);
  const [width, setWidth] = useState(300);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { setInView(e.intersectionRatio >= 0.5); if (e.intersectionRatio >= 0.5) setSeen(true); }, { threshold: [0, 0.5] });
    io.observe(el);
    const ro = new ResizeObserver(() => setWidth(el.clientWidth || 300));
    ro.observe(el);
    return () => { io.disconnect(); ro.disconnect(); };
  }, []);

  const tell = (func) => yt.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "https://www.youtube.com");
  const sync = () => {
    const v = vid.current;
    if (v) {
      v.muted = !sound;
      // if the browser refuses to play with sound, play silently rather than not at all
      if (inView) v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); else v.pause();
    }
    tell(inView ? "playVideo" : "pauseVideo");
    tell(sound ? "unMute" : "mute");
  };
  useEffect(sync, [inView, sound, C.talkVideo, seen]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={box} className={`relative overflow-hidden rounded-3xl bg-[#0a2556] ${className}`}>
      {C.talkVideo ? (
        <video ref={vid} src={C.talkVideo} muted loop playsInline preload="metadata" onLoadedData={sync} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <img src={`https://i.ytimg.com/vi/${id}/oar2.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          {seen && (
            // drawn at a fixed phone size and scaled to the frame, so the YouTube player never renders small in a corner
            <iframe ref={yt} key={id} title={t.playTalk} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
              src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1&loop=1&playlist=${id}`}
              onLoad={() => { sync(); setTimeout(sync, 800); }}
              className="absolute left-0 top-0 origin-top-left border-0" style={{ width: 360, height: 640, transform: `scale(${width / 360})` }} />
          )}
        </>
      )}
      <button type="button" data-sound onClick={() => { setWanted(!sound); setAllowed(true); }} aria-pressed={sound}
        className="absolute bottom-3 right-3 z-10 rounded-full bg-white/95 px-3.5 py-2 text-[12px] font-bold text-heading shadow-lg transition hover:scale-105">
        {sound ? "🔊" : "🔇"} {sound ? t.talk.soundOn : t.talk.soundOff}
      </button>
    </div>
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
        <img src="/media/hero/bg.webp?v=2" alt="City Pin Builders: marked residential plots with road access" onError={(e) => (e.currentTarget.style.display = "none")}
          className="absolute inset-0 h-full w-full object-cover object-[22%_6%] sm:object-[28%_10%] lg:object-[22%_30%]" />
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

export function HeroMedia({ t }) {
  // sell / rent your property on one side, the "who we are" video in a phone-shaped frame on the other
  return (
    <section id="sell" className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-8 sm:px-8">
      <SectionHead kicker={t.owner.kicker} title={t.owner.heading} sub={t.owner.headingSub} line />
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
        className="mt-7 grid overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(15,47,107,0.14)] ring-1 ring-green/30 lg:grid-cols-[minmax(0,1fr)_380px]">
        <OwnerRequest t={t} />
        <div className="flex items-center justify-center bg-gradient-to-br from-[#eaf1ff] to-[#eaf7ef] p-6">
          <div className="w-full max-w-[320px] rounded-[2rem] bg-white p-2 shadow-[0_20px_50px_rgba(15,47,107,0.22)]">
            <TalkTile t={t} className="aspect-[9/16] w-full" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
