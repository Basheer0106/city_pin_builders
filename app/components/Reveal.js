"use client";
import { motion } from "framer-motion";

export default function Reveal({ children, delay = 0, y = 40, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Title({ parts, kicker, center = true, light = false }) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${light ? "glass-dark text-white" : "glass text-ink/70"}`}>{kicker}</span>
      <h2 className={`h2 mt-4 text-4xl sm:text-6xl ${light ? "text-white" : "text-ink"}`}>
        {parts[0]}
        <span className={light ? "accent-light" : "accent"}>{parts[1]}</span>
      </h2>
    </Reveal>
  );
}
