"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import PageShell from "./PageShell";
import Icon from "./Icons";
import { CONTACT } from "../data";
import { LEGAL_UPDATED } from "../legal";

const slug = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Shared layout for the Privacy Policy and Terms pages: banner, contents list, numbered sections, contact box.
export default function LegalPage({ doc, other }) {
  return (
    <PageShell current={-1}>
      {() => (
        <>
          <section className="relative overflow-hidden bg-gradient-to-br from-[#0a2556] via-[#123f94] to-[#1d5bd6] pb-20 pt-32 text-white sm:pt-36">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#fff 1.2px, transparent 1.2px)", backgroundSize: "22px 22px" }} />
            <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
              <nav className="mb-5 flex items-center gap-2 text-[12.5px] text-white/70"><Link href="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white">{doc.title}</span></nav>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-3xl font-extrabold sm:text-5xl">{doc.title}</motion.h1>
              <p className="mt-3 text-[13.5px] text-white/70">Last updated: {LEGAL_UPDATED}</p>
            </div>
          </section>

          <div className="mx-auto grid max-w-[1100px] items-start gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[250px_1fr] lg:gap-14">
            {/* contents */}
            <aside className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,47,107,0.07)]">
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-ink/45">On this page</div>
                <ol className="space-y-1.5">
                  {doc.sections.map((s, i) => (
                    <li key={s.h}><a href={`#${slug(s.h)}`} className="flex gap-2 rounded-lg px-2 py-1 text-[13px] text-ink/70 transition hover:bg-[#eaf1ff] hover:text-blue"><span className="font-bold text-green">{i + 1}.</span>{s.h}</a></li>
                  ))}
                </ol>
              </div>
              <Link href={other.href} className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-3 text-[13px] font-semibold text-blue shadow-[0_10px_30px_rgba(15,47,107,0.07)] transition hover:border-blue">{other.label} <Icon name="arrow" size={14} /></Link>
            </aside>

            {/* text */}
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(15,47,107,0.08)] sm:p-10">
              <p className="text-[15.5px] leading-relaxed text-ink/75">{doc.intro}</p>
              {doc.sections.map((s, i) => (
                <section key={s.h} id={slug(s.h)} className="scroll-mt-28 pt-9">
                  <h2 className="flex items-center gap-3 text-xl font-extrabold text-heading">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf1ff] text-[13px] text-blue">{i + 1}</span>{s.h}
                  </h2>
                  {s.p?.map((t) => (<p key={t} className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{t}</p>))}
                  {s.ul && (
                    <ul className="mt-3 space-y-2">
                      {s.ul.map((u) => (
                        <li key={u} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink/70"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-green" />{u}</li>
                      ))}
                    </ul>
                  )}
                  {s.after?.map((t) => (<p key={t} className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{t}</p>))}
                </section>
              ))}

              <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#0a2556] via-[#123f94] to-[#1d5bd6] p-6 text-white sm:p-8">
                <h2 className="text-lg font-extrabold">Questions about this page?</h2>
                <p className="mt-1 text-[14px] text-white/80">Call or message us and we will be glad to help.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {CONTACT.phones.map((p) => (<a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="btn btn-outline-dark"><Icon name="phone" size={15} /> {p}</a>))}
                  <Link href="/#contact" className="btn btn-green">Contact us <Icon name="arrow" size={15} /></Link>
                </div>
                <p className="mt-4 text-[12.5px] text-white/65">City Pin Builders Land &amp; Home&apos;s, {CONTACT.address}</p>
              </div>
            </article>
          </div>
        </>
      )}
    </PageShell>
  );
}
