"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { T, WA_CHAT } from "../data";
import Nav from "./Nav";
import Footer from "./Footer";
import SiteBg from "./SiteBg";

export default function PageShell({ children, current }) {
  const t = T.en;
  const router = useRouter();
  const filters = { type: "any", loc: "any", price: "any" };
  const [atFooter, setAtFooter] = useState(false);

  const setFilters = () => router.push("/#properties");

  useEffect(() => {
    const el = document.querySelector("footer");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <main id="top">
      <SiteBg />
      <Nav t={t} lang="en" setLang={() => {}} show filters={filters} setFilters={setFilters} current={current} />
      {typeof children === "function" ? children({ t, filters, setFilters }) : children}
      <Footer t={t} base="/" openContact={() => router.push("/#contact")} />
      <a href={WA_CHAT} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className={`fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-xl shadow-2xl transition duration-300 hover:scale-110 ${atFooter ? "pointer-events-none translate-y-4 opacity-0" : ""}`}>💬</a>
    </main>
  );
}
