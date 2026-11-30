// Brand lockup. variant="dark" is for dark backgrounds (white text); variant="light" for white backgrounds.
export function Pin({ h = 24 }) {
  return (
    <svg height={h} viewBox="0 0 12 26" aria-hidden className="mx-[4px]">
      <circle cx="6" cy="6" r="5.4" fill="#f44030" />
      <circle cx="4.3" cy="4.3" r="1.6" fill="#ff9d92" />
      <rect x="5.2" y="11" width="1.6" height="14" rx="0.8" fill="#8aa3c4" />
    </svg>
  );
}

export default function Logo({ size = 46, variant = "dark" }) {
  const light = variant === "light";
  return (
    <span className="flex items-center gap-2">
      <img src="/emblem.png" alt="" width={size} height={size} className={`shrink-0 ${light ? "" : "brightness-[1.35] saturate-[1.3]"}`} />
      <span className="flex flex-col leading-none">
        <span className={`flex items-center text-[19px] font-black uppercase tracking-[0.06em] ${light ? "text-[#006e70]" : "text-white"}`}>
          City<Pin />Pin
        </span>
        <span className={`mt-1 font-serif text-[11px] ${light ? "text-black/85" : "text-white/85"}`}>Builders Land &amp; Home&apos;s</span>
      </span>
    </span>
  );
}
