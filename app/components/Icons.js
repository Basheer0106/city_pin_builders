const paths = {
  calendar: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  road: "M9 3L5 21M15 3l4 18M12 5v3M12 11v3M12 17v3",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M9 12h6M9 16h6",
  shield: "M12 3l8 3v6c0 4.5-3.2 8-8 9.5C7.2 20 4 16.5 4 12V6zM8.5 12l2.5 2.5 4.5-5",
  pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  hands: "M3 12l4-4 4 2 3-2 4 3 3-1M7 8l-4 4 5 6 3-2 3 2 3-3 3-3M11 18l1.5 1.5",
  gem: "M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l-2 5 5 11 5-11-2-5",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1zM17 19c0 1.5-2 2-5 2",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  play: "M8 5v14l11-7z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  building: "M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2M3 8l6-4 5 5 7-6",
  key: "M14 10a4 4 0 1 0-3.5 4L21 14v3h-3v3h-3v-3l-4.5-1.5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  youtube: "M2.5 8a3.2 3.2 0 0 1 2.3-2.3C6.5 5.2 12 5.2 12 5.2s5.5 0 7.2.5A3.2 3.2 0 0 1 21.5 8c.5 1.8.5 4 .5 4s0 2.2-.5 4a3.2 3.2 0 0 1-2.3 2.3c-1.7.5-7.2.5-7.2.5s-5.5 0-7.2-.5A3.2 3.2 0 0 1 2.5 16C2 14.2 2 12 2 12s0-2.2.5-4zM10 9.2v5.6l4.8-2.8z",
  insta: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5v.01",
  up: "M12 19V5M5 12l7-7 7 7",
};

export default function Icon({ name, size = 22, className = "", fill = false, stroke = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
