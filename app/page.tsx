// app/page.tsx
export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-page-bg text-brand-black">
      {/* Top nav */}
      <header className="sticky top-0 z-20 border-b border-brand-gray/15 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <span className="text-xs font-semibold tracking-[0.25em] text-brand-black">
              RESTYLE
            </span>
            <nav className="hidden items-center gap-6 text-sm text-brand-gray sm:flex">
              <a href="#about" className="transition hover:text-brand-black">
                About
              </a>
              <a href="#features" className="transition hover:text-brand-black">
                Features
              </a>
              <a href="#mission" className="transition hover:text-brand-black">
                Mission
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-brand-black px-4 py-1.5 text-sm font-medium text-brand-black transition hover:bg-brand-black hover:text-white">
              Join waitlist
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          id="about"
          className="relative overflow-hidden min-h-[85vh]"
          style={{
            backgroundImage: "url('/hero-bg.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
          }}
        >
          {/* overlay (dacă vrei poți adăuga gradient aici) */}
          <div className="pointer-events-none absolute inset-0" />

          {/* container cu text aliniat la stânga și poziționat mai jos */}
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-6 pt-40 pb-16 sm:pt-56 sm:pb-20 lg:pt-72 lg:pb-24">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-brand-gray">
                Personalized AI fashion
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-brand-black sm:text-5xl lg:text-[3.25rem]">
                ReStyle — <br />
                <span className="font-extrabold">Your AI stylist.</span>
              </h1>
              <p className="max-w-lg text-sm sm:text-base text-brand-gray">
                Discover outfits that actually work for you, using the clothes
                you already own.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button className="rounded-full bg-brand-black px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black">
                  Join the waitlist
                </button>
                <button className="rounded-full border border-brand-black px-6 py-2 text-sm font-medium text-brand-black transition hover:bg-brand-black hover:text-white">
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM STRIP */}
        <section className="border-y border-brand-gray/15 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="mb-6 text-center text-sm font-semibold tracking-wide text-brand-gray sm:text-base">
              Getting dressed shouldn&apos;t be this hard.
            </p>

            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-base text-white">
                  ⏱
                </span>
                <h3 className="mb-1 text-sm font-semibold text-brand-black">
                  Wasted time choosing
                </h3>
                <p className="text-sm text-brand-gray">
                  Average person spends 15 minutes every morning deciding what
                  to wear.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-base text-white">
                  🎨
                </span>
                <h3 className="mb-1 text-sm font-semibold text-brand-black">
                  Color confusion
                </h3>
                <p className="text-sm text-brand-gray">
                  Most don&apos;t know which palettes really flatter them.
                  ReStyle maps your best tones.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-base text-white">
                  👗
                </span>
                <h3 className="mb-1 text-sm font-semibold text-brand-black">
                  Nothing to wear
                </h3>
                <p className="text-sm text-brand-gray">
                  The most sustainable garment is the one already in your
                  closet. We help you find new ways to wear it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RE-LOVE CARD */}
        <section className="bg-page-bg">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-brand-gray/15 bg-white px-6 py-8 sm:px-8 sm:py-10">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-brand-gray">
                Wardrobe stories.
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-brand-black sm:text-3xl">
                Re–love{" "}
                <span className="align-middle text-xs font-normal text-brand-gray">
                  / (verb)
                </span>
              </h2>
              <p className="mt-3 text-sm text-brand-gray sm:text-base">
                To give fashion a second story, a future beyond the first.
              </p>
              <p className="mt-4 max-w-2xl text-sm text-brand-gray sm:text-base">
                ReStyle isn&apos;t just an app. It&apos;s a movement. We combine
                sophisticated color analysis with personal styling AI to unlock
                the potential of your current wardrobe.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <h3 className="mb-2 text-sm font-semibold text-brand-black">
                  Color analysis
                </h3>
                <p className="text-sm text-brand-gray">
                  Advanced AI scanning to discover your personal palette and
                  best shades.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <h3 className="mb-2 text-sm font-semibold text-brand-black">
                  AI assistant
                </h3>
                <p className="text-sm text-brand-gray">
                  Your personal styling co-pilot available 24/7 for instant
                  outfit advice.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <h3 className="mb-2 text-sm font-semibold text-brand-black">
                  Outfit sync
                </h3>
                <p className="text-sm text-brand-gray">
                  Smart combinations generated from the pieces you already own,
                  plus Vinted suggestions for gaps.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-gray/15 bg-page-bg p-5">
                <h3 className="mb-2 text-sm font-semibold text-brand-black">
                  Style insights
                </h3>
                <p className="text-sm text-brand-gray">
                  Deep dives into your wearing habits and style evolution over
                  time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SUSTAINABLE BLOCK */}
        <section
          id="mission"
          className="border-t border-brand-gray/15 bg-page-bg"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="h-56 rounded-3xl bg-gradient-to-br from-brand-black via-brand-gray to-brand-black sm:h-72 lg:h-full" />
            <div className="flex flex-col justify-center space-y-5">
              <h2 className="text-2xl font-semibold text-brand-black sm:text-3xl">
                Sustainable looks good on you.
              </h2>
              <p className="text-sm text-brand-gray sm:text-base">
                We&apos;re building more than an app; we&apos;re building a
                community of conscious consumers who value style without the
                environmental cost.
              </p>
              <p className="text-sm text-brand-gray sm:text-base">
                Be the first to experience the future of dressing. Join our
                early access beta and help us shape the AI that will redefine
                your closet.
              </p>
              <button className="mt-2 inline-flex w-fit rounded-full bg-brand-black px-6 py-2 text-sm font-medium text-white transition hover:bg-black">
                Get early access
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-brand-gray/15 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-brand-gray sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-brand-black">
              RESTYLE
            </span>
            <p className="mt-2 max-w-md text-xs sm:text-sm">
              We&apos;re reinventing the way people consume style – starting
              from the clothes they already own.
            </p>
          </div>
          <div className="text-xs text-brand-gray sm:text-sm">
            © {year} ReStyle AI Stylist. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
