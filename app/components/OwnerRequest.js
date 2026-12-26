"use client";
import { useState } from "react";
import Icon from "./Icons";
import { useSite } from "./SiteData";
import { waLink } from "../data";
import { supabase } from "../lib/supabase";

// "Sell your property" and "Rent your property" in one place: two tabs over one form (shown beside the video).
// What owners send lands in the admin panel under Sell requests / Rent requests.
const input = "w-full rounded-2xl border border-slate-200 bg-[#f8faff] py-3 pl-12 pr-4 text-sm text-ink outline-none transition placeholder:text-ink/40 hover:border-blue/40 focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";
const EMPTY = { name: "", phone: "", property: 0, location: "", size: "", price: "", message: "" };
// saved in English whatever language the visitor uses, so the admin list reads the same
const KINDS = ["Plot", "House", "Farm land", "Commercial", "Other"];

function Field({ icon, className = "", children }) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-blue/70">{icon === "rupee" ? <span className="block w-[18px] text-center text-[17px] font-bold">₹</span> : <Icon name={icon} size={18} />}</span>
      {children}
    </div>
  );
}

export default function OwnerRequest({ t }) {
  const { contact: CONTACT } = useSite();
  const x = t.owner;
  const [type, setType] = useState("sell");
  const s = x[type];
  const sell = type === "sell";
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr(""); };
  const choose = (k) => { setType(k); setErr(""); setState("idle"); };

  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const phone = f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!f.name.trim()) { setErr(x.badName); return; }
    if (phone.length !== 10) { setErr(t.badPhone); return; }
    setState("sending");
    const { error } = await supabase.from("requests").insert({ type, name: f.name.trim(), phone, property: KINDS[f.property], location: f.location.trim(), size: f.size.trim(), price: f.price.trim(), message: f.message.trim() });
    if (error) { setState("idle"); setErr(`${x.failed} ${CONTACT.phones[0]}`); return; }
    setState("done");
    setF(EMPTY);
  };

  return (
    <div className="relative flex min-w-0 flex-col p-5 sm:p-8">
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-full bg-[#eef3fb] p-1">
        {["sell", "rent"].map((k) => (
          <button key={k} type="button" role="tab" aria-selected={type === k} onClick={() => choose(k)}
            className={`rounded-full px-3 py-2.5 text-[12.5px] font-bold leading-tight transition sm:text-[14px] ${type === k ? (k === "sell" ? "bg-green text-white shadow-md" : "bg-blue text-white shadow-md") : "text-ink/60 hover:text-blue"}`}>{x[k].title}</button>
        ))}
      </div>

      <ol className="mt-4 grid gap-2 sm:grid-cols-3">
        {s.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2.5 text-[12px] font-semibold leading-snug text-heading">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12.5px] font-extrabold ${sell ? "bg-green/12 text-green" : "bg-blue/10 text-blue"}`}>{i + 1}</span>{step}
          </li>
        ))}
      </ol>
      <div className="my-4 h-px bg-slate-100" />

      {state === "done" ? (
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center" role="status">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green/15 text-green"><Icon name="shield" size={30} /></span>
          <p className="mt-4 max-w-sm text-[15px] font-bold text-heading">{x.thanks}</p>
          <button type="button" onClick={() => setState("idle")} className="btn btn-outline mt-6">{x.again}</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-wrap gap-2 sm:col-span-2" role="group" aria-label={x.property}>
            {x.kinds.map((label, i) => (
              <button key={label} type="button" onClick={() => setF({ ...f, property: i })} aria-pressed={f.property === i}
                className={`rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition ${f.property === i ? (sell ? "border-green bg-green text-white" : "border-blue bg-blue text-white") : "border-slate-200 bg-white text-ink/70 hover:border-blue/50"}`}>{label}</button>
            ))}
          </div>
          <Field icon="user"><input className={input} aria-label={t.name} placeholder={t.name} value={f.name} onChange={set("name")} autoComplete="name" maxLength={100} /></Field>
          <Field icon="phone"><input className={input} aria-label={t.phone} placeholder={t.phone} value={f.phone} onChange={set("phone")} inputMode="numeric" autoComplete="tel" maxLength={14} /></Field>
          <Field icon="pin" className="sm:col-span-2"><input className={input} aria-label={x.location} placeholder={x.location} value={f.location} onChange={set("location")} maxLength={150} /></Field>
          <Field icon="home"><input className={input} aria-label={x.size} placeholder={x.size} value={f.size} onChange={set("size")} maxLength={60} /></Field>
          <Field icon="rupee"><input className={input} aria-label={s.price} placeholder={s.price} value={f.price} onChange={set("price")} maxLength={60} /></Field>
          <input className={`${input} !pl-4 sm:col-span-2`} aria-label={t.message} placeholder={t.message} value={f.message} onChange={set("message")} maxLength={1000} />
          {err && <p className="text-[12.5px] font-medium text-red-600 sm:col-span-2" role="alert">{err}</p>}
          <button disabled={state === "sending"} className={`btn group w-full !py-3.5 text-sm disabled:opacity-70 sm:col-span-2 ${sell ? "btn-green" : "btn-primary"}`}>{state === "sending" ? x.sending : s.button} <Icon name="arrow" size={16} className="transition group-hover:translate-x-1" /></button>
        </form>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-bold">
        <a href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-2 text-blue hover:underline"><Icon name="phone" size={15} />{CONTACT.phones[0]}</a>
        <a href={waLink(s.wa, CONTACT.whatsapp)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-green hover:underline">💬 {t.chatWa}</a>
      </div>
    </div>
  );
}
