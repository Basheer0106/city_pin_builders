"use client";
import Media from "./Media";

// Fixed ambient background for the whole site: a looping land video (photo as fallback), washed with white
// so text stays readable, plus faint blue and green glows. Swap the files to change it.
export default function SiteBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-white">
      <Media scene="land" src="/media/hero/bg.webp" video="/media/hero/farm.mp4" still className="h-full w-full" />
      <div className="absolute inset-0 bg-white/[0.88]" />
      <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-blue/10 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-green/10 blur-3xl" />
    </div>
  );
}
