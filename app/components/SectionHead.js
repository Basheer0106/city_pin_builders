"use client";
import { motion } from "framer-motion";

// One heading style for every section: small kicker, bold title (optional green rule), muted subtitle.
export default function SectionHead({ kicker, title, sub, dark = false, line = false, className = "" }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className={className}>
      {kicker && <div className={`sec-kicker ${dark ? "text-[#8ee6b0]" : "text-sky"}`}>{kicker}</div>}
      <h2 className={`sec-title ${dark ? "text-white" : "text-heading"}`}>
        <span>{title}</span>
        {line && <span className="sec-line" />}
      </h2>
      {sub && <p className={`sec-sub ${dark ? "text-white/70" : "text-ink/60"}`}>{sub}</p>}
    </motion.div>
  );
}
