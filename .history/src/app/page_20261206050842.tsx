import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import { AutoTour } from "@/components/convention/auto-tour";
import { Backdrop } from "@/components/convention/backdrop";
import { Countdown } from "@/components/convention/countdown";
import { Enter, Reveal } from "@/components/convention/reveal";

/** Four-point gold star that twinkles around the hero logo (pure CSS anim). */
function Sparkle({
  className = "",
  size = 16,
  delay = "0s",
}: {
  className?: string;
  size?: number;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={`sparkle absolute ${className}`}
      style={{ animationDelay: delay }}
    >
      <path
        d="M12 1.4c.9 6.1 4.7 9.8 10.6 10.6-5.9.8-9.7 4.5-10.6 10.6-.9-6.1-4.7-9.8-10.6-10.6C7.3 11.2 11.1 7.5 12 1.4Z"
        fill="#ffe9a8"
      />
    </svg>
  );
}

/** The animated emblem — breathing halo, bouncing with squash & stretch,
    glittering ring / sheen / sparkles, counter-phase ground shadow. */
function LogoStage() {
  return (
    <div className="relative grid h-64 w-56 place-items-center sm:h-72 sm:w-64">
      <div className="halo-breathe absolute top-3 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(233,196,106,0.32)_0%,rgba(233,196,106,0)_70%)] blur-xl sm:h-56 sm:w-56" />
      <div
        aria-hidden="true"
        className="logo-ground-shadow absolute bottom-1.5 left-1/2 h-3.5 w-36 rounded-[100%] bg-black/60 blur-[7px]"
      />
      <div className="absolute left-1/2 top-[26%] -translate-x-1/2">
        <svg
          viewBox="0 0 24 24"
          width={30}
          height={30}
          aria-hidden="true"
          className="logo-glint absolute -left-[15px] -top-[15px]"
        >
          <path
            d="M12 0.8c1 6.9 4.3 10.2 11.2 11.2-6.9 1-10.2 4.3-11.2 11.2-1-6.9-4.3-10.2-11.2-11.2C7.7 11 11 7.7 12 0.8Z"
            fill="#fff3cf"
          />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="logo-ring absolute inset-2 rounded-full sm:inset-2.5"
      />
      <Sparkle className="left-[26%] top-[2%]" size={18} delay="0.2s" />
      <Sparkle className="right-[8%] top-[16%]" size={14} delay="1.1s" />
      <Sparkle className="bottom-[22%] right-[1%]" size={16} delay="2s" />
      <Sparkle className="bottom-[4%] left-[24%]" size={14} delay="2.8s" />
      <Sparkle className="left-[2%] top-[40%]" size={13} delay="3.5s" />
      <div className="logo-bounce relative">
        <div className="relative h-[124px] w-[124px] sm:h-[136px] sm:w-[136px]">
          <Image
            src="/logo.png"
            alt="Christ's Trumpeters' Church logo"
            width={132}
            height={132}
            priority
            className="h-full w-full rounded-full shadow-[0_0_50px_-8px_rgba(233,196,106,0.5)] ring-1 ring-amber-200/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-full"
          >
            <span className="sheen-bar absolute inset-y-0 left-0 w-3/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConventionPage() {
  return (
    <main className="relative min-h-svh overflow-x-clip font-body">
      <Backdrop />

      {/* ══════════════════ TOP BAR ══════════════════ */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-amber-100/10 bg-[#0b0709]/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src="/logo.png"
              alt=""
              width={38}
              height={38}
              className="h-[38px] w-[38px] shrink-0 rounded-full ring-1 ring-amber-200/40"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-xs font-semibold tracking-[0.18em] text-amber-100/90 sm:text-base">
                CHRIST&rsquo;S TRUMPETERS&rsquo; CHURCH
              </p>
              <p className="hidden font-body text-[10px] uppercase tracking-[0.3em] text-amber-100/50 sm:block">
                Ilesa &middot; Nigeria
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-amber-200/25 bg-amber-950/30 px-4 py-1.5 sm:flex">
            <span
              aria-hidden="true"
              className="live-dot h-1.5 w-1.5 rounded-full bg-amber-300"
            />
            <span className="whitespace-nowrap font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-100/85 sm:text-base">
              11 &ndash; 13 Dec 2026
            </span>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex min-h-svh flex-col">
        {/* ══════════════════ HERO — split desktop composition ══════════════════ */}
        <section className="relative mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
            {/* Right on desktop / first on mobile — the living emblem */}
            <Enter step={0} className="order-1 flex justify-center lg:order-2 lg:justify-center">
              <LogoStage />
            </Enter>

            {/* Left on desktop — the headline copy */}
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <Enter step={1}>
                <h1 className="font-display font-bold leading-[1.02]">
                  <span className="block text-[clamp(1.2rem,3.2vw,1.9rem)] font-semibold tracking-[0.3em] text-amber-50/95">
                    ANNUAL
                  </span>
                  <span className="gold-text block text-[clamp(2.5rem,6.2vw,5.5rem)] tracking-[0.02em]">
                    CONVENTION
                  </span>
                </h1>
              </Enter>

              {/* 2026 with gold rules */}
              <Enter step={2}>
                <div className="mt-4 flex items-center justify-center gap-4 sm:gap-6 lg:justify-start">
                  <span className="h-px w-14 bg-gradient-to-r from-transparent to-amber-300/70 sm:w-24" />
                  <span className="gold-text font-display text-5xl font-bold sm:text-6xl">
                    2026
                  </span>
                  <span className="h-px w-14 bg-gradient-to-l from-transparent to-amber-300/70 sm:w-24" />
                </div>
              </Enter>

              <Enter step={3}>
                <p className="mt-4 font-body text-lg font-medium uppercase tracking-[0.28em] text-amber-50 sm:text-2xl">
                  Friday 11th &ndash; Sunday 13th December
                </p>
              </Enter>

              <Enter step={3.5}>
                <p className="mx-auto mt-4 max-w-xl font-editorial text-2xl italic leading-relaxed text-amber-50/85 sm:text-3xl lg:mx-0">
                  Three days in the presence of God, with worship, the Word
                  and fellowship as the Trumpeters gather.
                </p>
              </Enter>

              {/* THE COUNTDOWN — now the hero's centrepiece */}
              <Enter step={4} className="mt-8 flex w-full justify-center sm:mt-10 lg:justify-start">
                <div className="w-full max-w-2xl">
                  <Countdown />
                </div>
              </Enter>
            </div>
          </div>
        </section>

        {/* ══════════════════ MOTTO / INVITATION — two-column ══════════════════ */}
        <section className="mx-auto w-full max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal className="text-center lg:text-left">
              <div className="lg:border-l-2 lg:border-amber-200/25 lg:pl-10">
                <p className="font-editorial text-2xl italic text-amber-100/85 sm:text-3xl">
                  Our Message:
                </p>
                <p className="gold-text mt-1 font-display text-6xl font-bold tracking-[0.06em] sm:text-8xl">
                  JESUS
                </p>
                <p className="mt-8 font-editorial text-2xl italic text-amber-100/85 sm:text-3xl">
                  Our Goal:
                </p>
                <p className="gold-text mt-1 font-display text-6xl font-bold tracking-[0.06em] sm:text-8xl">
                  HEAVEN
                </p>
              </div>
            </Reveal>

            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <Reveal delay={0.1}>
                <p className="max-w-xl font-editorial text-2xl leading-relaxed text-amber-50/90 sm:text-3xl">
                  Lord, let this convention be my mountain of transfiguration. May I encounter Your glory and leave transformed, renewed, and spiritually strengthened.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="glass-card mt-8 flex w-full max-w-xl flex-col gap-4 rounded-2xl px-7 py-6 sm:flex-row sm:items-center sm:gap-5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <CalendarDays
                      className="h-6 w-6 shrink-0 text-amber-200"
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <p className="font-display text-lg font-semibold tracking-[0.08em] text-amber-200 sm:text-xl">
                        11 &ndash; 13 DECEMBER 2026
                      </p>
                      <p className="mt-1 font-body text-sm uppercase tracking-[0.18em] text-amber-100/65 sm:text-base">
                        Friday &ndash; Sunday &middot; 9:00 AM daily
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden h-8 w-px bg-amber-200/30 sm:block"
                  />
                  <div className="flex items-center gap-3">
                    <MapPin
                      className="h-6 w-6 shrink-0 text-amber-200"
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <p className="font-display text-lg font-semibold tracking-[0.08em] text-amber-200 sm:text-xl">
                        CHURCH AUDITORIUM
                      </p>
                      <p className="mt-1 font-body text-sm uppercase tracking-[0.18em] text-amber-100/65 sm:text-base">
                        P.M.B. 5026, Ilesa &middot; Nigeria
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <p className="mt-6 font-body text-base font-semibold uppercase tracking-[0.3em] text-amber-100/60 sm:text-xl">
                  Come expecting an encounter
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════════════════ FOOTER — two columns ══════════════════ */}
        <footer className="mt-auto border-t border-amber-100/10 bg-[#0b0709]/55 px-5 py-12 backdrop-blur-sm sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 text-center sm:grid-cols-2 lg:text-left">
            <div className="flex flex-col items-center gap-3 lg:items-start">
              <Image
                src="/logo.png"
                alt=""
                width={52}
                height={52}
                className="rounded-full ring-1 ring-amber-200/30"
              />
              <p className="font-display text-sm font-semibold tracking-[0.16em] text-amber-100/90">
                CHRIST&rsquo;S TRUMPETERS&rsquo; CHURCH
              </p>
              <p className="font-editorial text-base italic text-amber-50/65">
                Our Message: Jesus &nbsp;|&nbsp; Our Goal: Heaven
              </p>
              <p className="mt-1 font-body text-xs uppercase tracking-[0.2em] text-amber-100/45">
                &copy; 2026 Christ&rsquo;s Trumpeters&rsquo; Church, Ilesa
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 lg:items-start">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/85">
                The Convention
              </p>
              <p className="font-body text-sm leading-relaxed text-amber-50/75 sm:text-base">
                Friday 11th &ndash; Sunday 13th December 2026
                <br />
                9:00 AM daily
              </p>
              <p className="font-body text-sm leading-relaxed text-amber-50/75 sm:text-base">
                Church Auditorium, P.M.B. 5026, Ilesa &middot; Nigeria
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* ══════════════════ GUIDED TOUR + COUNTDOWN POP-UP ══════════════════ */}
      <AutoTour />
    </main>
  );
}
