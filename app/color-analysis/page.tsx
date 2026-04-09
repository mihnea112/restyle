"use client";

import { useState, useRef, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = "upload" | "gate" | "loading" | "results" | "error";
type Lang = "en" | "ro";
type Gender = "female" | "male" | "other";

interface ColorEntry {
  name: string;
  hex: string;
  why: string;
}

interface AnalysisResult {
  hair_color: string;
  skin_tone: string;
  eye_color: string;
  face_shape: string;
  season: string;
  undertone: string;
  reasoning: string;
  colors: ColorEntry[];
  avoid: string[];
  metals: string;
}

// ─── Translations ─────────────────────────────────────────────────────────────

const T: Record<Lang, Record<string, string>> = {
  en: {
    back: "← Back",
    uploadTitle: "Discover your color profile",
    uploadSubtitle:
      "Upload a clear selfie and we'll analyze your color season, undertones, and the palette that suits you best.",
    uploadCta: "Upload your photo",
    uploadHint: "JPG or PNG · Max 10 MB",
    uploadDrag: "Drop your photo here",
    uploadChange: "Change photo",
    genderLabel: "I identify as",
    genderFemale: "Female",
    genderMale: "Male",
    genderOther: "Other",
    continueBtn: "Analyze my colors",
    gateTitle: "Almost there!",
    gateSubtitle:
      "Enter your details to unlock your full color analysis. We'll also notify you when ReStyle launches.",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email address",
    analyzeBtn: "Get my results",
    loadingTitle: "Analyzing your colors…",
    loadingHint: "This usually takes 15–30 seconds.",
    errorTitle: "Something went wrong",
    errorRetry: "Try again",
    resultsTitle: "Your color profile",
    season: "Season",
    undertone: "Undertone",
    hairColor: "Hair",
    skinTone: "Skin tone",
    eyeColor: "Eyes",
    faceShape: "Face shape",
    metals: "Best metals",
    reasoning: "Why this season",
    yourColors: "Your colors",
    avoidTitle: "Colors to avoid",
    joinCta: "Get full access on ReStyle",
    startOver: "Analyze another photo",
  },
  ro: {
    back: "← Înapoi",
    uploadTitle: "Descoperă-ți profilul de culori",
    uploadSubtitle:
      "Încarcă un selfie clar și vom analiza sezonul tău de culori, nuanțele și paleta care ți se potrivesc cel mai bine.",
    uploadCta: "Încarcă poza ta",
    uploadHint: "JPG sau PNG · Max 10 MB",
    uploadDrag: "Lasă poza aici",
    uploadChange: "Schimbă poza",
    genderLabel: "Mă identific ca",
    genderFemale: "Femeie",
    genderMale: "Bărbat",
    genderOther: "Altul",
    continueBtn: "Analizează culorile mele",
    gateTitle: "Aproape gata!",
    gateSubtitle:
      "Introdu datele tale pentru a primi analiza completă. Te vom anunța și când lansăm ReStyle.",
    namePlaceholder: "Numele tău",
    emailPlaceholder: "Adresa ta de email",
    analyzeBtn: "Vreau rezultatele",
    loadingTitle: "Analizăm culorile tale…",
    loadingHint: "Durează aproximativ 15–30 de secunde.",
    errorTitle: "Ceva nu a mers",
    errorRetry: "Încearcă din nou",
    resultsTitle: "Profilul tău de culori",
    season: "Sezon",
    undertone: "Nuanță de bază",
    hairColor: "Păr",
    skinTone: "Ton piele",
    eyeColor: "Ochi",
    faceShape: "Formă față",
    metals: "Metale potrivite",
    reasoning: "De ce acest sezon",
    yourColors: "Culorile tale",
    avoidTitle: "Culori de evitat",
    joinCta: "Acces complet pe ReStyle",
    startOver: "Analizează altă poză",
  },
};

// ─── Season palette ───────────────────────────────────────────────────────────

const SEASON_STYLES: Record<string, { bg: string; accent: string }> = {
  spring: { bg: "#FFF7F0", accent: "#C8603A" },
  "true spring": { bg: "#FFF7F0", accent: "#C8603A" },
  "light spring": { bg: "#FFFAF2", accent: "#D4843A" },
  "bright spring": { bg: "#FFF4EC", accent: "#C84830" },
  summer: { bg: "#F2F5FF", accent: "#5570A8" },
  "true summer": { bg: "#EFF3FF", accent: "#4D68A0" },
  "light summer": { bg: "#F5F8FF", accent: "#7890C0" },
  "soft summer": { bg: "#F2F4FA", accent: "#6878A0" },
  autumn: { bg: "#FDF5EC", accent: "#9A4E20" },
  "true autumn": { bg: "#FDF4E8", accent: "#924820" },
  "soft autumn": { bg: "#FAF2EC", accent: "#B07050" },
  "deep autumn": { bg: "#F6EDE6", accent: "#703018" },
  winter: { bg: "#F0F0F8", accent: "#282858" },
  "true winter": { bg: "#EEEEF8", accent: "#202050" },
  "bright winter": { bg: "#EEF0FF", accent: "#2838A0" },
  "deep winter": { bg: "#ECEEF5", accent: "#180E38" },
};

function seasonStyle(season?: string) {
  const key = (season ?? "").toLowerCase();
  return SEASON_STYLES[key] ?? { bg: "#F7F7F7", accent: "#1a1a1a" };
}

// ─── Small components ─────────────────────────────────────────────────────────

function TraitPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-xl border border-brand-gray/15 bg-white px-4 py-3">
      <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-brand-gray">
        {label}
      </span>
      <span className="text-sm font-medium text-brand-black capitalize">
        {value}
      </span>
    </div>
  );
}

function ColorCard({ entry }: { entry: ColorEntry }) {
  const valid = /^#[0-9A-Fa-f]{6}$/.test(entry.hex);
  return (
    <div className="flex items-start gap-3 rounded-xl border border-brand-gray/15 bg-white p-4">
      <div
        className="mt-0.5 h-10 w-10 flex-shrink-0 rounded-full border border-black/10 shadow-sm"
        style={{ backgroundColor: valid ? entry.hex : "#e5e5e5" }}
      />
      <div className="min-w-0">
        <p className="text-sm font-medium text-brand-black">{entry.name}</p>
        <p className="text-xs text-brand-gray mt-0.5">{entry.why}</p>
        <p className="text-[0.65rem] font-mono text-brand-gray/60 mt-1">
          {entry.hex}
        </p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ColorAnalysisPage() {
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];

  const [step, setStep] = useState<Step>("upload");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [gender, setGender] = useState<Gender>("female");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── File handling ──────────────────────────────────────────────────────────

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    if (file.size > 10 * 1024 * 1024) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  // ── Submit ─────────────────────────────────────────────────────────────────

  const handleAnalyze = async () => {
    if (!email.trim() || !email.includes("@")) {
      setEmailError(
        lang === "ro"
          ? "Introdu un email valid."
          : "Please enter a valid email.",
      );
      return;
    }
    if (!imageFile) return;

    setEmailError("");
    setStep("loading");

    // Save to waitlist (fire-and-forget)
    fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        name: name.trim() || null,
      }),
    }).catch(() => {});

    // Call analyze proxy
    try {
      const form = new FormData();
      form.append("image", imageFile);
      form.append("gender", gender);

      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error ?? t.errorTitle);
        setStep("error");
        return;
      }

      setResult(data as AnalysisResult);
      setStep("results");
    } catch {
      setErrorMsg(t.errorTitle);
      setStep("error");
    }
  };

  const reset = () => {
    setStep("upload");
    setImageFile(null);
    setImagePreview(null);
    setResult(null);
    setErrorMsg("");
    setName("");
    setEmail("");
    setGender("female");
  };

  const ss = seasonStyle(result?.season);

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-brand-black">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-brand-gray/15 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-2 sm:px-6">
          <a href="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="ReStyle"
              className="h-10 w-auto object-contain"
            />
          </a>
          <div className="flex items-center rounded-full border border-brand-gray/30 bg-[#F7F7F7] px-1 py-0.5 text-[0.7rem]">
            {(["ro", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-2.5 py-1 font-medium uppercase transition ${
                  lang === l
                    ? "bg-brand-black text-white"
                    : "text-brand-gray hover:text-brand-black"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
        {/* ── UPLOAD ── */}
        {step === "upload" && (
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t.uploadTitle}
              </h1>
              <p className="max-w-lg text-sm text-brand-gray sm:text-base">
                {t.uploadSubtitle}
              </p>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !imagePreview && fileInputRef.current?.click()}
              className={`relative flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all ${
                isDragging
                  ? "border-brand-black bg-brand-black/5"
                  : imagePreview
                    ? "cursor-default border-brand-gray/20 bg-white"
                    : "border-brand-gray/30 bg-white hover:border-brand-black/40"
              }`}
            >
              {imagePreview ? (
                <>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-[380px] w-full rounded-2xl object-contain"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="absolute bottom-4 right-4 rounded-full border border-brand-gray/20 bg-white/90 px-4 py-1.5 text-xs font-medium shadow-sm transition hover:bg-white"
                  >
                    {t.uploadChange}
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-black/5">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-brand-gray"
                    >
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-black">
                      {isDragging ? t.uploadDrag : t.uploadCta}
                    </p>
                    <p className="mt-1 text-xs text-brand-gray">
                      {t.uploadHint}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />

            {/* Gender selector */}
            {imagePreview && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-gray">
                  {t.genderLabel}
                </p>
                <div className="flex gap-2">
                  {(["female", "male", "other"] as Gender[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        gender === g
                          ? "border-brand-black bg-brand-black text-white"
                          : "border-brand-gray/30 text-brand-gray hover:border-brand-black hover:text-brand-black"
                      }`}
                    >
                      {g === "female"
                        ? t.genderFemale
                        : g === "male"
                          ? t.genderMale
                          : t.genderOther}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {imagePreview && (
              <button
                onClick={() => setStep("gate")}
                className="w-full rounded-full bg-brand-black py-3 text-sm font-medium text-white transition hover:bg-black"
              >
                {t.continueBtn}
              </button>
            )}
          </div>
        )}

        {/* ── GATE ── */}
        {step === "gate" && (
          <div className="space-y-8">
            <button
              onClick={() => setStep("upload")}
              className="text-xs text-brand-gray transition hover:text-brand-black"
            >
              {t.back}
            </button>

            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t.gateTitle}
              </h1>
              <p className="max-w-lg text-sm text-brand-gray sm:text-base">
                {t.gateSubtitle}
              </p>
            </div>

            {/* Photo + gender summary */}
            {imagePreview && (
              <div className="flex items-center gap-4 rounded-2xl border border-brand-gray/15 bg-white p-4">
                <img
                  src={imagePreview}
                  alt="Your photo"
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div>
                  <p className="text-xs font-medium text-brand-black">
                    {imageFile?.name}
                  </p>
                  <p className="mt-0.5 text-xs text-brand-gray capitalize">
                    {gender}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <input
                type="text"
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-brand-gray/25 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-brand-gray/60 focus:border-brand-black"
              />
              <input
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition placeholder:text-brand-gray/60 focus:border-brand-black ${
                  emailError
                    ? "border-red-400 bg-red-50"
                    : "border-brand-gray/25 bg-white"
                }`}
              />
              {emailError && (
                <p className="text-xs text-red-500">{emailError}</p>
              )}

              <button
                onClick={handleAnalyze}
                className="w-full rounded-full bg-brand-black py-3 text-sm font-medium text-white transition hover:bg-black"
              >
                {t.analyzeBtn}
              </button>
            </div>
          </div>
        )}

        {/* ── LOADING ── */}
        {step === "loading" && (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
            <div className="relative h-16 w-16">
              <div className="absolute inset-0 rounded-full border-2 border-brand-gray/20" />
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-t-brand-black" />
            </div>
            <div className="space-y-2">
              <p className="text-base font-medium text-brand-black">
                {t.loadingTitle}
              </p>
              <p className="text-sm text-brand-gray">{t.loadingHint}</p>
            </div>
          </div>
        )}

        {/* ── ERROR ── */}
        {step === "error" && (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-2xl text-red-400">
              ✕
            </div>
            <div className="space-y-2">
              <p className="text-base font-medium text-brand-black">
                {t.errorTitle}
              </p>
              <p className="max-w-sm text-sm text-brand-gray">{errorMsg}</p>
            </div>
            <button
              onClick={reset}
              className="rounded-full border border-brand-black px-6 py-2.5 text-sm font-medium transition hover:bg-brand-black hover:text-white"
            >
              {t.errorRetry}
            </button>
          </div>
        )}

        {/* ── RESULTS ── */}
        {step === "results" && result && (
          <div className="space-y-4">
            {/* Season hero */}
            <div
              className="rounded-2xl p-8 text-center"
              style={{ backgroundColor: ss.bg }}
            >
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="You"
                  className="mx-auto mb-5 h-24 w-24 rounded-full border-4 border-white object-cover shadow-md"
                />
              )}
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-brand-gray">
                {t.resultsTitle}
              </p>
              <h2
                className="mt-1 text-3xl font-semibold capitalize"
                style={{ color: ss.accent }}
              >
                {result.season}
              </h2>
              <p className="mt-1 text-sm capitalize text-brand-gray">
                {result.undertone}
              </p>
            </div>

            {/* Trait pills grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <TraitPill label={t.hairColor} value={result.hair_color} />
              <TraitPill label={t.skinTone} value={result.skin_tone} />
              <TraitPill label={t.eyeColor} value={result.eye_color} />
              <TraitPill label={t.faceShape} value={result.face_shape} />
              <TraitPill label={t.undertone} value={result.undertone} />
              <TraitPill label={t.metals} value={result.metals} />
            </div>

            {/* Reasoning */}
            {result.reasoning && (
              <div className="rounded-2xl border border-brand-gray/15 bg-white p-6">
                <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-brand-gray">
                  {t.reasoning}
                </p>
                <p className="text-sm leading-relaxed text-brand-black">
                  {result.reasoning}
                </p>
              </div>
            )}

            {/* Color cards */}
            {result.colors?.length > 0 && (
              <div className="space-y-3">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-brand-gray">
                  {t.yourColors}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {result.colors.map((c, i) => (
                    <ColorCard key={i} entry={c} />
                  ))}
                </div>
              </div>
            )}

            {/* Avoid */}
            {result.avoid?.length > 0 && (
              <div className="rounded-2xl border border-brand-gray/15 bg-white p-6">
                <p className="mb-3 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-brand-gray">
                  {t.avoidTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.avoid.map((name, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-brand-gray/20 px-3 py-1 text-xs text-brand-gray"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="rounded-2xl bg-brand-black p-8 text-center">
              <p className="text-base font-medium text-white">{t.joinCta}</p>
              <a
                href="/"
                className="mt-4 inline-block rounded-full border border-white px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white hover:text-brand-black"
              >
                ReStyle →
              </a>
            </div>

            <button
              onClick={reset}
              className="w-full py-2 text-center text-xs text-brand-gray transition hover:text-brand-black"
            >
              {t.startOver}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
