"use client";

import { useState, useEffect, useRef } from "react";

type Lang = "en" | "ro";

const modalTranslations = {
  en: {
    title: "Get early access",
    subtitle:
      "Be the first to know when ReStyle launches. No spam, just the good stuff.",
    namePlaceholder: "Your name (optional)",
    emailPlaceholder: "Your email address",
    cta: "Join the waitlist",
    ctaLoading: "Joining...",
    successTitle: "You're on the list! 🎉",
    successBody:
      "We'll reach out as soon as ReStyle is ready. Keep an eye on your inbox.",
    errorAlready: "You're already on the waitlist!",
    errorGeneric: "Something went wrong. Please try again.",
    close: "Close",
  },
  ro: {
    title: "Intră în early access",
    subtitle:
      "Fii primul care află când lansăm ReStyle. Fără spam, doar noutăți relevante.",
    namePlaceholder: "Numele tău (opțional)",
    emailPlaceholder: "Adresa ta de email",
    cta: "Înscrie-te pe listă",
    ctaLoading: "Se procesează...",
    successTitle: "Ești pe listă! 🎉",
    successBody:
      "Te contactăm imediat ce ReStyle este gata. Ține ochii pe inbox.",
    errorAlready: "Ești deja pe lista de așteptare!",
    errorGeneric: "Ceva nu a mers. Încearcă din nou.",
    close: "Închide",
  },
};

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
}

export default function WaitlistModal({
  isOpen,
  onClose,
  lang,
}: WaitlistModalProps) {
  const t = modalTranslations[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);

  // Focus email when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => emailRef.current?.focus(), 100);
    } else {
      // Reset form on close
      setName("");
      setEmail("");
      setStatus("idle");
      setErrorMsg("");
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = async () => {
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg(
        lang === "ro"
          ? "Introdu o adresă de email validă."
          : "Please enter a valid email address.",
      );
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });

      const data = await res.json();

      if (res.status === 409) {
        setErrorMsg(t.errorAlready);
        setStatus("error");
        return;
      }

      if (!res.ok) {
        setErrorMsg(data.error || t.errorGeneric);
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMsg(t.errorGeneric);
      setStatus("error");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-brand-gray transition hover:bg-brand-gray/10 hover:text-brand-black"
          aria-label={t.close}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-black text-white text-2xl">
              ✓
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-brand-black">
              {t.successTitle}
            </h2>
            <p className="text-sm text-brand-gray">{t.successBody}</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-brand-black px-6 py-2 text-sm font-medium text-white transition hover:bg-black"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold tracking-tight text-brand-black">
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-brand-gray">{t.subtitle}</p>

            <div className="mt-6 space-y-3">
              <input
                type="text"
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-brand-gray/25 bg-page-bg px-4 py-3 text-sm text-brand-black outline-none transition placeholder:text-brand-gray/60 focus:border-brand-black"
              />
              <input
                ref={emailRef}
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-brand-black outline-none transition placeholder:text-brand-gray/60 focus:border-brand-black ${
                  status === "error"
                    ? "border-red-400 bg-red-50"
                    : "border-brand-gray/25 bg-page-bg"
                }`}
              />

              {status === "error" && errorMsg && (
                <p className="text-xs text-red-500">{errorMsg}</p>
              )}

              <button
                onClick={handleSubmit}
                disabled={status === "loading"}
                className="w-full rounded-full bg-brand-black py-3 text-sm font-medium text-white shadow-sm transition hover:bg-black disabled:opacity-60"
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    {t.ctaLoading}
                  </span>
                ) : (
                  t.cta
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
