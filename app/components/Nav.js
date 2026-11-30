"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import Icon from "./Icons";
import NavSearch, { NavLocation, typeKeys } from "./NavSearch";

// order matches t.nav (and the page): Home, About Us, Services, Plots, How it works, Videos, Contact
const ids = ["top", "about", "services", "properties", "process", "videos", "contact"];
const dropdown = new Set([3]);

function Chevron() {
  return <svg width="10" height="10" viewBox="0 0 10 10" className="ml-1 inline" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 3.5l3 3 3-3" /></svg>;
}

export default function Nav({ t, lang, setLang, show, filters, setFilters, current }) {
  const router = useRouter();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState(0);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const f = () => {
      setSolid(window.scrollY > 10);
      setMenu(false);
      let a = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 220) a = i;
      });
      setActive(a);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const act = current ?? active;
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  // on the home page the menu scrolls; on other pages it moves to the right page
  const pathFor = (id) => (id === "top" ? "/" : `/#${id}`);
  const go = (id) => {
    setOpen(null);
    if (onHome) return scrollTo(id);
    router.push(pathFor(id));
  };
  // "Book a Site Visit" goes straight to the contact form
  const book = () => {
    setMenu(false);
    if (onHome) document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "center" });
    else router.push("/#enquiry");
  };
  const pick = (k) => {
    setFilters({ ...filters, type: k });
    go("properties");
  };
  const items = {
    3: t.types.map((n, k) => ({ n, f: () => pick(typeKeys[k]) })),
  };

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={show ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${solid ? "shadow-[0_6px_30px_rgba(15,47,107,0.12)]" : "border-b border-slate-100"}`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-2.5">
        <div className="flex items-center gap-4">
          <a href={onHome ? "#top" : "/"} className="shrink-0 max-[430px]:[&_.font-serif]:hidden"><Logo variant="light" /></a>
          <div className="hidden md:block"><NavLocation t={t} filters={filters} setFilters={setFilters} /></div>
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex" onMouseLeave={() => setOpen(null)}>
          {t.nav.map((n, i) => (
            <div key={i} className="relative" onMouseEnter={() => setOpen(dropdown.has(i) ? i : null)}>
              <a href={onHome ? `#${ids[i]}` : pathFor(ids[i])} onClick={(e) => { e.preventDefault(); go(ids[i]); }}
                className={`flex cursor-pointer items-center whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${act === i ? "bg-[#eaf1ff] text-blue" : "text-ink/75 hover:text-blue"}`}>
                {n}{dropdown.has(i) && <Chevron />}
              </a>
              {open === i && items[i] && (
                <div className="absolute left-0 top-full z-10 mt-1 min-w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_rgba(15,47,107,0.18)]">
                  {items[i].map((it, k) => (
                    <button key={k} onClick={it.f} className="block w-full rounded-xl px-3 py-2 text-left text-[13px] font-medium text-ink/80 hover:bg-[#eaf1ff] hover:text-blue">{it.n}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <NavSearch t={t} filters={filters} setFilters={setFilters} />
          <div className="hidden md:block">
            <button onClick={book} className="btn btn-green !px-4 !py-2.5 text-[12.5px]">
              <span className="whitespace-nowrap">{t.cta}</span>
              <Icon name="arrow" size={15} />
            </button>
          </div>
          <button onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-heading lg:hidden">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* phone / tablet menu */}
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden border-t border-slate-100 lg:hidden">
            <div className="max-h-[calc(100vh-70px)] space-y-1 overflow-y-auto px-5 py-4">
              {t.nav.map((n, i) => (
                <button key={i} onClick={() => { setMenu(false); go(ids[i]); }} className={`flex w-full items-center rounded-xl px-4 py-3 text-left text-[15px] font-semibold ${act === i ? "bg-[#eaf1ff] text-blue" : "text-ink/80"}`}>{n}</button>
              ))}
              <div className="flex flex-wrap gap-2 px-1 pt-2">
                {t.types.map((n, k) => (
                  <button key={k} onClick={() => { setMenu(false); pick(typeKeys[k]); }} className="rounded-full border border-slate-200 px-3.5 py-1.5 text-[12.5px] font-medium text-ink/75 hover:border-blue hover:text-blue">{n}</button>
                ))}
              </div>
              <div className="pt-3 md:hidden"><NavLocation t={t} filters={filters} setFilters={setFilters} /></div>
              <div className="flex items-center gap-2 pt-3">
                <button onClick={book} className="btn btn-green flex-1 !py-3 text-[13.5px]">{t.cta} <Icon name="arrow" size={15} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
