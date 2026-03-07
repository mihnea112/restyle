"use client";

import { useState } from "react";

// Mic dictionar de traduceri
const translations = {
  en: {
    navAbout: "About",
    navFeatures: "Features",
    navMission: "Mission",
    navJoin: "Join waitlist",

    heroKicker: "Personalized AI fashion",
    heroTitleLine1: "ReStyle —",
    heroTitleLine2: "Your AI stylist.",
    heroSubtitle:
      "Discover outfits that actually work for you, using the clothes you already own.",
    heroCtaPrimary: "Join the waitlist",
    heroCtaSecondary: "Learn more",

    problemTitle: "Getting dressed shouldn’t be this hard.",
    problem1Title: "Wasted time choosing",
    problem1Body:
      "Average person spends 15 minutes every morning deciding what to wear.",
    problem2Title: "Color confusion",
    problem2Body:
      "Most don’t know which palettes really flatter them. ReStyle maps your best tones.",
    problem3Title: "Nothing to wear",
    problem3Body:
      "The most sustainable garment is the one already in your closet. We help you find new ways to wear it.",

    reloveKicker: "Wardrobe stories.",
    reloveTitle: "Re–love",
    reloveVerb: "/ (verb)",
    reloveLine1: "To give fashion a second story, a future beyond the first.",
    reloveLine2:
      "ReStyle isn’t just an app. It’s a movement. We combine sophisticated color analysis with personal styling AI to unlock the potential of your current wardrobe.",
    reloveStoryTitle: "From cluttered closet to curated wardrobe",
    reloveStoryBody:
      "In our early tests, one user scanned her wardrobe, removed 18 unused items and discovered 12 new outfits using only what she already owned.",

    featuresColorTitle: "Color analysis",
    featuresColorBody:
      "Advanced AI scanning to discover your personal palette and best shades.",
    featuresAiTitle: "AI assistant",
    featuresAiBody:
      "Your personal styling co-pilot available 24/7 for instant outfit advice.",
    featuresOutfitTitle: "Outfits from your wardrobe",
    featuresOutfitBody:
      "Generate outfits from your existing wardrobe after you upload photos of your clothes, plus Vinted suggestions to fill the gaps.",
    featuresInsightsTitle: "Style insights",
    featuresInsightsBody:
      "Deep dives into your wearing habits and style evolution over time.",

    missionTitle: "Sustainable looks good on you.",
    missionLine1:
      "We’re building more than an app; we’re building a community of conscious consumers who value style without the environmental cost.",
    missionLine2:
      "Be the first to experience the future of dressing. Join our early access beta and help us shape the AI that will redefine your closet.",
    missionCta: "Get early access",

    footerLead:
      "We’re reinventing the way people consume style – starting from the clothes they already own.",
    footerRights: "All rights reserved.",
  },

  ro: {
    navAbout: "Despre",
    navFeatures: "Funcționalități",
    navMission: "Misiune",
    navJoin: "Intră pe lista de așteptare",

    heroKicker: "Stil personalizat cu AI",
    heroTitleLine1: "ReStyle —",
    heroTitleLine2: "Stilistul tău AI.",
    heroSubtitle:
      "Descoperă ținute care chiar ți se potrivesc, folosind hainele pe care le ai deja.",
    heroCtaPrimary: "Intră pe lista de așteptare",
    heroCtaSecondary: "Află mai multe",

    problemTitle: "Să te îmbraci nu ar trebui să fie atât de complicat.",
    problem1Title: "Timp pierdut în fața dulapului",
    problem1Body:
      "În medie, petrecem 15 minute în fiecare dimineață doar ca să decidem cu ce ne îmbrăcăm.",
    problem2Title: "Confuzie la culori",
    problem2Body:
      "Majoritatea nu știu ce palete îi avantajează cu adevărat. ReStyle îți mapează nuanțele ideale.",
    problem3Title: "„Nu am cu ce să mă îmbrac”",
    problem3Body:
      "Cel mai sustenabil articol este cel pe care îl ai deja. Noi te ajutăm să-l porți în moduri noi.",

    reloveKicker: "Povești din garderobă.",
    reloveTitle: "Re–love",
    reloveVerb: "/ (verb)",
    reloveLine1:
      "Să dai hainelor o a doua poveste, un viitor dincolo de prima purtare.",
    reloveLine2:
      "ReStyle nu este doar o aplicație, ci o mișcare. Combinăm o analiză sofisticată de culori cu un stilist personal AI ca să deblocăm potențialul garderobei tale actuale.",
    reloveStoryTitle: "De la dulap aglomerat la garderobă curată",
    reloveStoryBody:
      "În testele noastre inițiale, o utilizatoare și-a scanat garderoba, a scos 18 articole nefolosite și a descoperit 12 ținute noi folosind doar hainele pe care le avea deja.",

    featuresColorTitle: "Analiză de culori",
    featuresColorBody:
      "Scanare AI avansată pentru a descoperi paleta ta personală și nuanțele care te avantajează.",
    featuresAiTitle: "Asistent AI",
    featuresAiBody:
      "Stilistul tău personal, disponibil non-stop pentru recomandări rapide de ținute.",
    featuresOutfitTitle: "Ținute din garderoba ta",
    featuresOutfitBody:
      "Generezi ținute din garderoba ta existentă, după ce ai încărcat poze cu hainele, plus sugestii din Vinted pentru golurile din garderobă.",
    featuresInsightsTitle: "Insights de stil",
    featuresInsightsBody:
      "Analize despre cum îți porți hainele și cum evoluează stilul tău în timp.",

    missionTitle: "Sustenabilul arată bine pe tine.",
    missionLine1:
      "Construim mai mult decât o aplicație – construim o comunitate de oameni care apreciază stilul fără costul de mediu.",
    missionLine2:
      "Fii printre primii care testează viitorul felului în care ne îmbrăcăm. Intră în beta-ul de early access și ajută-ne să modelăm AI-ul care îți va redefini garderoba.",
    missionCta: "Intră în early access",

    footerLead:
      "Reinventăm modul în care oamenii consumă stil – începând de la hainele pe care le au deja.",
    footerRights: "Toate drepturile rezervate.",
  },
};

type Lang = "en" | "ro";

export default function HomePage() {
  const year = new Date().getFullYear();
  const [lang, setLang] = useState<Lang>("ro");
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-white text-brand-black">
      {/* Top nav */}
      <header className="sticky top-0 z-20 border-b border-brand-gray/15 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 sm:gap-8">
            {/* LOGO */}
            <a href="#about" className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="ReStyle"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </a>

            <nav className="hidden items-center gap-6 text-xs text-brand-gray sm:flex sm:text-sm">
              <a href="#about" className="transition hover:text-brand-black">
                {t.navAbout}
              </a>
              <a href="#features" className="transition hover:text-brand-black">
                {t.navFeatures}
              </a>
              <a href="#mission" className="transition hover:text-brand-black">
                {t.navMission}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Toggle RO / EN */}
            <div className="flex items-center rounded-full border border-brand-gray/30 bg-page-bg px-1 py-0.5 text-[0.7rem] sm:text-xs">
              <button
                type="button"
                onClick={() => setLang("ro")}
                className={`rounded-full px-2.5 py-1 font-medium transition sm:px-3 ${
                  lang === "ro"
                    ? "bg-brand-black text-white"
                    : "text-brand-gray hover:text-brand-black"
                }`}
              >
                RO
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 font-medium transition sm:px-3 ${
                  lang === "en"
                    ? "bg-brand-black text-white"
                    : "text-brand-gray hover:text-brand-black"
                }`}
              >
                EN
              </button>
            </div>

            <button className="hidden rounded-full border border-brand-black px-4 py-1.5 text-xs font-medium text-brand-black transition hover:bg-brand-black hover:text-white sm:inline-flex sm:text-sm">
              {t.navJoin}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          id="about"
          className="relative min-h-[70vh] overflow-hidden sm:min-h-[80vh]"
          style={{
            backgroundImage: "url('/hero-bg3.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
          }}
        >
          <div className="pointer-events-none absolute inset-0" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-6 pt-24 pb-14 xs:pt-28 sm:pt-40 sm:pb-20 lg:pt-60 lg:pb-24">
              <h1 className="text-3xl font-sans font-extrabold tracking-[0.12em] text-brand-black sm:text-4xl md:text-5xl lg:text-[3.75rem]">
                <span className="block">{t.heroTitleLine1}</span>
                <span className="mt-5 block font-sans font-extrabold tracking-[0.14em]">
                  {t.heroTitleLine2}
                </span>
              </h1>
              <p className="max-w-md text-xs text-brand-gray sm:max-w-lg sm:text-sm md:text-base">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-col gap-3 pt-2 xs:flex-row xs:flex-wrap">
                <button className="w-full rounded-full bg-brand-black px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black xs:w-auto">
                  {t.heroCtaPrimary}
                </button>
                <button className="w-full rounded-full border border-brand-black px-6 py-2 text-sm font-medium text-brand-black transition hover:bg-brand-black hover:text-white xs:w-auto">
                  {t.heroCtaSecondary}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* RE-LOVE – floating text, 2 coloane pe desktop, 1 pe mobile */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-gray sm:text-[0.65rem]">
              {t.reloveKicker}
            </p>

            <div className="mt-6 grid gap-10 lg:grid-cols-2">
              {/* Left: main Re-love narrative */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-[0.12em] text-brand-black sm:text-2xl md:text-3xl">
                  {t.reloveTitle}{" "}
                  <span className="align-middle text-[0.65rem] font-normal tracking-[0.18em] text-brand-gray sm:text-xs">
                    {t.reloveVerb}
                  </span>
                </h2>
                <p className="text-sm text-brand-gray sm:text-base">
                  {t.reloveLine1}
                </p>
                <p className="max-w-2xl text-sm text-brand-gray sm:text-base">
                  {t.reloveLine2}
                </p>
              </div>

              {/* Right: story text */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-[0.12em] text-brand-black sm:text-xl md:text-2xl">
                  {t.reloveStoryTitle}
                </h3>
                <p className="text-sm text-brand-gray sm:text-base">
                  {t.reloveStoryBody}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LOGO STRIP */}
        {/* LOGO STRIP */}
        <section className="bg-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10">
              <div className="flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="ReStyle logo"
                  className="h-100 w-auto object-contain sm:h-24 md:h-28 lg:h-32 xl:h-80"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  src="/logo_black.png"
                  alt="ReStyle logo black"
                  className="h-100 w-auto object-contain sm:h-24 md:h-28 lg:h-32 xl:h-80"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-3">
              {/* Card 1: Outfits from wardrobe */}
              <div className="min-h-[200px] rounded-2xl border border-brand-gray/15 bg-white p-6 sm:p-7 md:min-h-[230px] md:p-8">
                <h3 className="mb-2 text-sm font-semibold tracking-[0.14em] text-brand-black sm:text-base md:text-lg">
                  {t.featuresOutfitTitle}
                </h3>
                <p className="text-sm text-brand-gray sm:text-[0.95rem] md:text-base">
                  {t.featuresOutfitBody}
                </p>
              </div>

              {/* Card 2: Color analysis + AI assistant combined */}
              <div className="min-h-[200px] rounded-2xl border border-brand-gray/15 bg-white p-6 sm:p-7 md:min-h-[230px] md:p-8">
                <h3 className="mb-2 text-sm font-semibold tracking-[0.14em] text-brand-black sm:text-base md:text-lg">
                  {t.featuresColorTitle} &amp; {t.featuresAiTitle}
                </h3>
                <p className="text-sm text-brand-gray sm:text-[0.95rem] md:text-base">
                  {t.featuresColorBody} {t.featuresAiBody}
                </p>
              </div>

              {/* Card 3: Style insights */}
              <div className="min-h-[200px] rounded-2xl border border-brand-gray/15 bg-white p-6 sm:p-7 md:min-h-[230px] md:p-8">
                <h3 className="mb-2 text-sm font-semibold tracking-[0.14em] text-brand-black sm:text-base md:text-lg">
                  {t.featuresInsightsTitle}
                </h3>
                <p className="text-sm text-brand-gray sm:text-[0.95rem] md:text-base">
                  {t.featuresInsightsBody}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-brand-gray sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-sm lg:px-8">
          <div>
            <span className="text-[0.7rem] font-semibold tracking-[0.3em] text-brand-black sm:text-xs">
              RESTYLE
            </span>
            <p className="mt-2 max-w-md text-xs sm:text-sm">{t.footerLead}</p>
          </div>
          <div className="text-xs text-brand-gray sm:text-sm">
            © {year} ReStyle AI Stylist. {t.footerRights}
          </div>
        </div>
      </footer>
    </div>
  );
}
