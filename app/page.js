"use client";
import { useState } from "react";
import { T } from "./data";
import Nav from "./components/Nav";
import Hero, { HeroMedia } from "./components/Hero";
import SiteBg from "./components/SiteBg";
import CurrentSelling from "./components/CurrentSelling";
import Featured from "./components/Featured";
import Services from "./components/Services";
import Why from "./components/Why";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import VideoRail from "./components/VideoRail";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";

// Home page order: top bar, hero with trust numbers, about us, available plots, why buy from us,
// how buying works, videos, testimonials, call to action and contact, footer.
export default function Home() {
  const [lang, setLang] = useState("en");
  const [filters, setFilters] = useState({ type: "any", loc: "any", price: "any" });
  const t = T[lang];
  return (
    <main>
      <SiteBg />
      <Nav t={t} lang={lang} setLang={setLang} show filters={filters} setFilters={setFilters} />
      <Hero t={t} filters={filters} setFilters={setFilters} />
      <CurrentSelling />
      <Featured t={t} lang={lang} filters={filters} />
      <About t={t} />
      <Services t={t} setFilters={setFilters} />
      <HeroMedia t={t} />
      <Why t={t} />
      <HowItWorks t={t} />
      <VideoRail t={t} lang={lang} />
      <Reviews t={t} />
      <Contact t={t} />
    </main>
  );
}
