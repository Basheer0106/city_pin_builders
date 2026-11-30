// Soft curved edge between a dark band and the light page. Place inside a `relative` section.
export default function Wave({ pos = "top", color = "#f5f8ff" }) {
  return (
    <svg viewBox="0 0 1600 70" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 h-12 w-full sm:h-16 ${pos === "top" ? "top-0" : "bottom-0 rotate-180"}`} fill={color}>
      <path d="M0 0H1600V18C1250 80 900 -20 560 30C330 62 140 46 0 20Z" />
    </svg>
  );
}
