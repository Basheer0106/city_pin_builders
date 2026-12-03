"use client";
import { useState } from "react";
import { supabase } from "../lib/supabase";

const input = "w-full rounded-2xl border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-ink/40 hover:border-blue/40 focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";

// Page the owner shares with customers (/review). What they write waits in the admin panel until the owner approves it.
export default function ReviewPage() {
  const [f, setF] = useState({ name: "", role: "", text: "", trap: "" });
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [state, setState] = useState("idle"); // idle | sending | done
  const [err, setErr] = useState("");
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr(""); };

  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    if (f.trap) { setState("done"); return; } // hidden field only bots fill in
    if (!rating) return setErr("Please tap the stars to rate us.");
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (f.text.trim().length < 10) return setErr("Please write a few words about your experience.");
    if (!supabase) return setErr("Reviews are not available right now. Please try again later.");
    setState("sending");
    const { error } = await supabase.from("reviews").insert({
      name: f.name.trim().slice(0, 100),
      role: f.role.trim().slice(0, 100) || null,
      text: f.text.trim().slice(0, 1000),
      rating,
      published: false,
      source: "customer",
    });
    if (error) { setState("idle"); setErr("We could not send your review. Please try again."); } else setState("done");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#eaf1ff] to-[#eaf7ef] px-5 py-10">
      <div className="w-full max-w-lg rounded-[2rem] bg-white p-7 shadow-[0_30px_80px_rgba(15,47,107,0.2)] ring-1 ring-slate-200 sm:p-10">
        <img src="/logo-clear.png" alt="City Pin Builders Land & Home's" className="mx-auto h-24 w-auto" />
        {state === "done" ? (
          <div className="mt-6 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green/15 text-3xl text-green">✓</span>
            <h1 className="mt-4 text-2xl font-extrabold text-heading">Thank you!</h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65">We have received your review. It will appear on our website after we check it.</p>
            <a href="/" className="btn btn-primary mt-6">Visit our website</a>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5 space-y-3.5">
            <h1 className="text-center text-2xl font-extrabold text-heading">Share your experience</h1>
            <p className="text-center text-[14px] text-ink/60">Your words help other families trust us. It takes one minute.</p>
            <div className="flex flex-col items-center gap-1 py-1" onMouseLeave={() => setHover(0)}>
              <div role="radiogroup" aria-label="Star rating" className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    onMouseEnter={() => setHover(n)} onClick={() => { setRating(n); setErr(""); }}
                    className={`text-4xl leading-none transition-transform hover:scale-110 ${n <= (hover || rating) ? "text-amber-400" : "text-slate-300"}`}>★</button>
                ))}
              </div>
              <span className="h-4 text-[12px] font-semibold text-ink/55">{["", "Poor", "Fair", "Good", "Very good", "Excellent"][hover || rating]}</span>
            </div>
            <input className={input} placeholder="Your name" value={f.name} onChange={set("name")} autoComplete="name" maxLength={100} />
            <input className={input} placeholder="What you bought or rented (e.g. Plot buyer, Pennagaram)" value={f.role} onChange={set("role")} maxLength={100} />
            <textarea rows={5} className={input} placeholder="Write your review" value={f.text} onChange={set("text")} maxLength={1000} />
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.trap} onChange={set("trap")} />
            {err && <p className="text-[13px] font-medium text-red-600">{err}</p>}
            <button disabled={state === "sending"} className="btn btn-primary w-full !py-4 text-sm disabled:opacity-70">{state === "sending" ? "Sending…" : "Submit review"}</button>
            <p className="text-center text-[12px] text-ink/50">By submitting, you allow us to show your review and name on our website.</p>
          </form>
        )}
      </div>
    </main>
  );
}
