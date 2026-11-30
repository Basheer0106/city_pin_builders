"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icons";

// Themed dropdown (replaces the browser's native menu). light = for white backgrounds.
// options: [{ value, label }]. icon: an Icon name or "rupee". label is the small caption above the value.
export default function Select({ icon, label, value, onChange, options, className = "", light = false }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const box = useRef(null);
  const current = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  const pick = (v) => { onChange(v); setOpen(false); };
  const key = (e) => {
    if (e.key === "Escape") { if (open) { e.stopPropagation(); setOpen(false); } return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) { setOpen(true); setHi(options.findIndex((o) => o.value === value)); return; }
      setHi((h) => (h + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open && hi >= 0) { e.preventDefault(); pick(options[hi].value); }
  };

  const btn = light
    ? open ? "border-blue bg-[#f1f6ff] shadow-[0_0_0_4px_rgba(29,91,214,0.12)]" : "border-slate-200 bg-white hover:border-blue/50"
    : open ? "border-green/70 bg-white/10" : "border-white/15 bg-white/5 hover:border-green/40";
  const cap = light ? "text-ink/50" : "text-white/55";
  const val = light ? "text-ink" : "text-white";
  const list = light ? "border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,47,107,0.18)]" : "border-white/20 bg-[#0f2f6b] shadow-[0_18px_50px_rgba(5,20,60,0.6)]";
  const item = (on, h) => light
    ? on ? "bg-[#eaf1ff] text-blue" : h ? "bg-slate-50 text-ink" : "text-ink/80"
    : on ? "bg-gradient-to-r from-[#1d5bd6]/70 to-[#1fa05a]/50 text-white" : h ? "bg-white/10 text-white" : "text-white/80";

  return (
    <div ref={box} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => { setOpen((o) => !o); setHi(options.findIndex((o) => o.value === value)); }}
        onKeyDown={key}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-2.5 text-left transition ${btn}`}
      >
        {icon === "rupee" ? <span className="w-5 shrink-0 text-center text-lg font-bold text-green">₹</span> : <Icon name={icon} size={20} className={`shrink-0 ${light ? "text-blue" : "text-green"}`} />}
        <span className="min-w-0 flex-1">
          <span className={`block text-[10px] font-medium ${cap}`}>{label}</span>
          <span className={`block truncate text-[13px] font-semibold ${val}`}>{current?.label}</span>
        </span>
        <svg width="11" height="11" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" className={`shrink-0 opacity-60 transition-transform ${val} ${open ? "rotate-180" : ""}`}><path d="M2 3.5l3 3 3-3" /></svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{ transformOrigin: "top" }}
            className={`no-scrollbar absolute inset-x-0 top-full z-30 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border p-1.5 ${list}`}
          >
            {options.map((o, i) => {
              const on = o.value === value;
              return (
                <li key={o.value} role="option" aria-selected={on}>
                  <button type="button" onClick={() => pick(o.value)} onMouseEnter={() => setHi(i)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition ${item(on, hi === i)}`}>
                    <span className="truncate">{o.label}</span>
                    {on && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1fa05a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
