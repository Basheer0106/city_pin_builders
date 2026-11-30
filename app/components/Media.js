"use client";
import Scene from "./Scene";

// Layered media: illustrated scene (fallback) < photo (src) < looping muted video (video).
// Each layer hides itself if its file is missing, so you can drop files into public/media any time.
export default function Media({ scene, src, video, className = "", position = "center", still = false }) {
  const hide = (e) => (e.currentTarget.style.display = "none");
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Scene name={scene} still={still} />
      {src && <img src={src} alt="" onError={hide} style={{ objectPosition: position }} className={`${still ? "" : "kenburns"} absolute inset-0 h-full w-full object-cover`} />}
      {video && <video src={video} autoPlay muted loop playsInline preload="metadata" onError={hide} style={{ objectPosition: position }} className="absolute inset-0 h-full w-full object-cover" />}
    </div>
  );
}
