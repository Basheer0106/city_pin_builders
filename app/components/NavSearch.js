"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icons";
import Select from "./Select";
import { useSite } from "./SiteData";

export const typeKeys = ["plot", "farm", "house", "commercial"];

// Location chooser for the top bar: a pill that opens a short list of places.
export function NavLocation({ t, filters, setFilters }) {
  const { locations: LOCATIONS } = useSite();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const options = [{ value: "any", label: t.allLoc }, ...LOCATIONS.map((a) => ({ value: a, label: a }))];
  const current = options.find((o) => o.value === filters.loc) || options[0];
  const pick = (v) => { setFilters({ ...filters, loc: v }); setOpen(false); document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t.chooseLoc}
        className={`flex h-10 items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-semibold transition ${open ? "border-blue bg-[#eaf1ff] text-blue" : "border-slate-200 bg-white text-ink hover:border-blue/50"}`}>
        <Icon name="pin" size={16} className="text-green" />
        <span className="max-w-[9rem] truncate">{filters.loc === "any" ? t.chooseLoc : current.label}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" className={`opacity-60 transition-transform ${open ? "rotate-180" : ""}`}><path d="M2 3.5l3 3 3-3" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_60px_rgba(15,47,107,0.18)]">
            {options.map((o) => (
              <li key={o.value}>
                <button onClick={() => pick(o.value)} className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition ${filters.loc === o.value ? "bg-[#eaf1ff] text-blue" : "text-ink/80 hover:bg-slate-50"}`}>
                  <span className="flex items-center gap-2"><Icon name="pin" size={14} className="text-green" />{o.label}</span>
                  {filters.loc === o.value && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1fa05a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

// Search button in the top bar. Clicking it opens a panel with the property filters.
export default function NavSearch({ t, filters, setFilters }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const set = (k) => (v) => setFilters({ ...filters, [k]: v });
  const active = Object.values(filters).filter((v) => v !== "any").length;
  const typeOpts = [{ value: "any", label: t.fAnyType }, ...typeKeys.map((k, i) => ({ value: k, label: t.types[i] }))];
  const priceOpts = [{ value: "any", label: t.fAnyPrice }, ...t.prices.map(([k, n]) => ({ value: k, label: n }))];

  const go = (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };
  const clear = () => setFilters({ type: "any", loc: "any", price: "any" });

  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t.search}
        className={`relative flex h-10 items-center gap-2 rounded-full px-4 text-[12.5px] font-bold transition hover:-translate-y-0.5 ${open ? "bg-[#eaf1ff] text-blue ring-1 ring-blue/40" : "bg-blue text-white shadow-[0_6px_18px_rgba(29,91,214,0.3)]"}`}>
        <Icon name="search" size={16} />
        <span className="hidden sm:inline">{t.searchShort}</span>
        {active > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-green text-[10px] font-black text-white">{active}</span>}
      </button>

      <AnimatePresence>
        {open && (
          <motion.form
            onSubmit={go}
            role="search"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full z-50 mt-3 w-[min(92vw,400px)] max-sm:fixed max-sm:inset-x-3 max-sm:top-[76px] max-sm:mt-0 max-sm:w-auto space-y-2.5 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_rgba(15,47,107,0.2)]"
          >
            <Select light icon="home" label={t.fType} value={filters.type} onChange={set("type")} options={typeOpts} />
            <Select light icon="rupee" label={t.fPrice} value={filters.price} onChange={set("price")} options={priceOpts} />
            <div className="flex items-center gap-2 pt-1">
              <button type="button" onClick={clear} className="rounded-full px-4 py-3 text-xs font-semibold text-ink/60 transition hover:text-ink">{t.clear}</button>
              <button className="btn btn-primary flex-1"><Icon name="search" size={15} /> {t.search}</button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
