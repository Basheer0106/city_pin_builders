"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import Icon from "./Icons";
import { useSite } from "./SiteData";

function Count({ to, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(+v.toFixed(decimals)) });
    return () => c.stop();
  }, [inView, to, decimals]);
  return <span ref={ref}>{decimals ? n.toFixed(decimals) : n}</span>;
}

// Trust numbers bar that overlaps the bottom of the hero: years in the field, plots sold, happy families, properties listed.
// The first three come from CONTACT in app/data.js (currently placeholders: replace with the client's real figures).
export default function TrustBar({ t }) {
  const { contact: CONTACT, listings: LISTINGS } = useSite();
  const [year, setYear] = useState(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const years = CONTACT.years ?? (CONTACT.since && year ? year - CONTACT.since : null);
  const items = [
    years != null && { icon: "trophy", n: years, suffix: "+", label: t.yearsLabel },
    CONTACT.plotsSold != null && { icon: "pin", n: CONTACT.plotsSold, suffix: "+", label: t.plotsLabel },
    CONTACT.families != null && { icon: "heart", n: CONTACT.families, suffix: "+", label: t.familiesLabel },
    { icon: "building", n: CONTACT.listed ?? LISTINGS.length, suffix: "", label: t.listedLabel },
  ].filter(Boolean);

  const cols = { 6: "lg:grid-cols-6", 5: "lg:grid-cols-5", 4: "lg:grid-cols-4", 3: "lg:grid-cols-3" }[items.length] || "lg:grid-cols-3";

  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_44px_rgba(15,47,107,0.14)]">
        {/* thin brand accent along the top edge */}
        <div className="h-1 w-full bg-gradient-to-r from-blue to-green" />

        <div className={`grid grid-cols-2 ${cols}`}>
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 + i * 0.08, duration: 0.6 }}
              className="group flex flex-col items-center px-3 py-4 text-center sm:py-5 transition-colors hover:bg-[#f5f8ff] lg:border-r lg:border-slate-100 lg:last:border-0"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue to-[#2b7bf0] text-white shadow-[0_6px_14px_rgba(29,91,214,0.25)] transition-transform duration-300 group-hover:scale-110">
                <Icon name={it.icon} size={17} stroke={1.7} fill={it.icon === "play"} />
              </span>
              <div className="mt-2.5 flex items-baseline justify-center text-2xl font-extrabold leading-none tracking-tight text-heading sm:text-3xl">
                <Count to={it.n} decimals={it.decimals || 0} />
                <span className="ml-0.5 text-green">{it.suffix}</span>
              </div>
              <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/55">{it.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
