"use client";

import { useState } from "react";
import WaitlistModal from "@/components/WaitlistModal";

// Mic dictionar de traduceri
const translations = {
  en: {
    navAbout: "About",
    navFeatures: "How it works",
    navMission: "Our mission",
    navJoin: "Join the waitlist",

    heroKicker: "AI-powered wardrobe & resale",
    heroTitleLine1: "ReStyle",
    heroTitleLine2: "Your style. Your rules.",
    heroSubtitle:
      "Scan your clothes, learn your best colors, and let your AI stylist build outfits from your wardrobe, with smart Vinted suggestions for pieces you're missing.",
    heroCtaPrimary: "Get early access",
    heroCtaSecondary: "See how it works",

    problemTitle:
      "Getting dressed shouldn't feel like a daily decision crisis.",
    problem1Title: "Too many options, no clear direction",
    problem1Body:
      "You scroll, you swipe, you change outfits three times… but nothing feels right for your day, your body, or your vibe.",
    problem2Title: "No idea what actually suits you",
    problem2Body:
      "Most people never learn their real color palette or proportions. ReStyle maps the tones, shapes, and fits that actually work for you.",
    problem3Title: "A full closet, but nothing to wear",
    problem3Body:
      "The most sustainable outfit is built from what you already own. ReStyle unlocks new combinations and helps you sell what you don't use.",

    reloveKicker: "Wardrobe stories.",
    reloveTitle: "Re–love",
    reloveVerb: "/ (verb)",
    reloveLine1:
      "To give your clothes a second story — one that feels more like you, today.",
    reloveLine2:
      "ReStyle is your AI stylist that starts from your real wardrobe. It learns your colors, your proportions, and your lifestyle, then turns what you already own into outfits you actually want to wear.",
    reloveStoryTitle: "Our story",
    reloveStoryBody:
      "The ReStyle symbol is inspired by one of the most recognizable elements in fashion: the hanger. The hanger represents the starting point of every outfit, the place where personal style begins. By transforming this everyday object into our logo, we highlight the idea that style doesn't come from trends alone, but from how you reinterpret what you already have. The hanger shape also forms the silhouette of a garment, symbolizing creativity, experimentation, and the freedom to reinvent your look. At the center of the symbol sits the word ReStyle, integrated into the form itself. This represents the core idea of the brand: rethinking the way we approach fashion, making it smarter, more personal, and more accessible. Simple, bold, and instantly recognizable, the symbol reflects ReStyle's mission: to help a new generation explore style with confidence, individuality, and curiosity.",

    featuresColorTitle: "Color & body analysis",
    featuresColorBody:
      "AI-powered analysis of your face and body to understand your best tones, contrasts, and proportions no filters, no nonsense.",
    featuresAiTitle: "AI stylist in your pocket",
    featuresAiBody:
      "Chat with a stylist that knows your wardrobe, your colors, and your lifestyle. Ask for outfit ideas, packing lists, or what to wear for a specific moment.",
    featuresOutfitTitle: "Outfits from your wardrobe",
    featuresOutfitBody:
      "Upload photos of your clothes and let ReStyle generate complete outfits from what you already own, plus Vinted recommendations to complete the look when something is missing.",
    featuresInsightsTitle: "Style & usage insights",
    featuresInsightsBody:
      "Track what you actually wear, which colors you gravitate towards, and where your wardrobe has gaps  so every new purchase is intentional.",

    missionTitle: "Style that feels like you — and respects the planet.",
    missionLine1:
      "We're building more than a styling app. ReStyle is for people who care about looking good without feeding overconsumption.",
    missionLine2:
      "By focusing on your existing wardrobe first, then smart resale and targeted buys, we help you build a style you love with a much lighter footprint.",
    missionCta: "Join the early access",

    footerLead:
      "ReStyle is your AI stylist that starts in your wardrobe, not in a shopping cart.",
    footerRights: "All rights reserved.",
  },

  ro: {
    navAbout: "Despre",
    navFeatures: "Cum funcționează",
    navMission: "Misiunea noastră",
    navJoin: "Intră pe lista de așteptare",

    heroKicker: "Garderoba ta, ghidată de AI",
    heroTitleLine1: "ReStyle",
    heroTitleLine2: "Stilul tău. Regulile tale.",
    heroSubtitle:
      "Scanezi hainele, afli ce culori și croieli te avantajează, iar stilistul tău AI îți construiește ținute din garderoba existentă – cu sugestii smart din Vinted pentru piesele care lipsesc.",
    heroCtaPrimary: "Intră în early access",
    heroCtaSecondary: "Vezi cum funcționează",

    problemTitle:
      "Să te îmbraci nu ar trebui să fie o criză zilnică de decizie.",
    problem1Title: "Prea multe opțiuni, zero direcție",
    problem1Body:
      "Scrollezi, probezi, schimbi trei ținute… dar nimic nu pare potrivit pentru ziua, corpul sau vibe-ul tău.",
    problem2Title: "Nu știi ce te avantajează cu adevărat",
    problem2Body:
      "Puțini își cunosc paleta reală de culori sau proporțiile. ReStyle îți mapează nuanțele, contrastele și croielile care chiar te pun în valoare.",
    problem3Title: "Dulap plin, dar „nu am cu ce să mă îmbrac",
    problem3Body:
      "Cel mai sustenabil outfit e construit din ce ai deja. ReStyle îți deblochează combinații noi și te ajută să vinzi hainele nefolosite pe Vinted.",

    reloveKicker: "Povești din garderobă.",
    reloveTitle: "Re–love",
    reloveVerb: "/ (verb)",
    reloveLine1:
      "Să dai hainelor tale o a doua poveste – una care ți se potrivește mai bine acum.",
    reloveLine2:
      "ReStyle este stilistul tău AI care pornește din garderoba reală. Îți învață culorile, proporțiile și stilul de viață, apoi transformă hainele pe care le ai deja în ținute pe care chiar vrei să le porți.",
    reloveStoryTitle: "Povestea noastra",
    reloveStoryBody:
      "Simbolul ReStyle este inspirat de unul dintre cele mai ușor de recunoscut elemente din fashion: umerașul. Umerașul reprezintă punctul de plecare al fiecărei ținute, locul unde începe stilul personal. Transformând acest obiect de zi cu zi în logo-ul nostru, evidențiem ideea că stilul nu vine doar din trenduri, ci din modul în care reinterpretăm ceea ce avem deja. Forma umerașului sugerează, în același timp, silueta unei piese vestimentare, simbolizând creativitatea, experimentarea și libertatea de a-ți reinventa look-ul. În centrul simbolului se află cuvântul ReStyle, integrat direct în formă. Acest lucru reflectă ideea centrală a brandului: regândirea modului în care abordăm moda, într-un mod mai inteligent, mai personal și mai accesibil. Simplu, îndrăzneț și ușor de recunoscut, simbolul reflectă misiunea ReStyle: de a ajuta o nouă generație să își exploreze stilul cu încredere, individualitate și curiozitate.",

    featuresColorTitle: "Analiză de culori și corp",
    featuresColorBody:
      "Analiză AI a feței și a siluetei pentru a înțelege ce nuanțe, contraste și proporții te avantajează – fără filtre, fără bullshit.",
    featuresAiTitle: "Stilist AI în buzunar",
    featuresAiBody:
      "Un stilist care îți cunoaște garderoba, culorile și rutina. Îl întrebi ce să porți la o întâlnire, la facultate sau într-o zi normală și îți răspunde pe loc.",
    featuresOutfitTitle: "Ținute din garderoba ta",
    featuresOutfitBody:
      "Încarci poze cu hainele tale și ReStyle îți generează ținute complete din garderoba existentă, plus sugestii din Vinted atunci când îți lipsește o piesă cheie.",
    featuresInsightsTitle: "Insights de stil",
    featuresInsightsBody:
      "Vezi ce porți cel mai des, ce culori alegi instinctiv și unde ai goluri în garderobă – ca să cumperi mai puțin, dar mai bine.",

    missionTitle: "Stil care ți se potrivește și planetei.",
    missionLine1:
      "Construim mai mult decât o aplicație de styling. ReStyle este pentru oamenii care vor să arate bine fără să alimenteze consumul în exces.",
    missionLine2:
      "Începem cu hainele pe care le ai deja, apoi adăugăm resale și cumpărături smart, ca să îți construiești un stil în care ai încredere, cu un impact mai mic asupra mediului.",
    missionCta: "Intră în early access",

    footerLead:
      "ReStyle este stilistul tău AI care pornește din garderoba ta, nu dintr-un coș de cumpărături.",
    footerRights: "Toate drepturile rezervate.",
  },
};

type Lang = "en" | "ro";

export default function HomePage() {
  const year = new Date().getFullYear();
  const [lang, setLang] = useState<Lang>("ro");
  const [modalOpen, setModalOpen] = useState(false);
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

            <button
              onClick={() => setModalOpen(true)}
              className="hidden rounded-full border border-brand-black px-4 py-1.5 text-xs font-medium text-brand-black transition hover:bg-brand-black hover:text-white sm:inline-flex sm:text-sm"
            >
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
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full rounded-full bg-brand-black px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black xs:w-auto"
                >
                  {t.heroCtaPrimary}
                </button>
                <button
                  onClick={() =>
                    document
                      .getElementById("features")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="w-full rounded-full border border-brand-black px-6 py-2 text-sm font-medium text-brand-black transition hover:bg-brand-black hover:text-white xs:w-auto"
                >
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
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="ReStyle"
                className="h-12 w-auto object-contain sm:h-9"
              />
            </div>
            <p className="mt-2 max-w-md text-xs sm:text-sm">{t.footerLead}</p>
          </div>
          <div className="text-xs text-brand-gray sm:text-sm">
            © {year} ReStyle AI Stylist. {t.footerRights}
          </div>
        </div>
      </footer>

      <WaitlistModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
