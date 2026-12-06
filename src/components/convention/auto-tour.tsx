"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Countdown } from "./countdown";
import { Confetti } from "./confetti";

/**
 * ── THE GUIDED TOUR ──────────────────────────────────────────────
 * The page stands still until the visitor asks for it: pressing the
 * RIGHT ARROW key (→) sets the page gliding downward as if a visitor
 * were scrolling it. When the
 * foot of the page is reached, a designed pop-up rises carrying the
 * live countdown. The moment it is on stage a shower of confetti
 * begins to rain over it and keeps falling until it dissolves after
 * twelve seconds; the page then returns to the top — and there the
 * tour stands down completely, waiting for the visitor to press →
 * once again.
 *
 * Escape (or ←) stills the tour completely. Any real scroll / touch
 * / other key input merely stills the glide for a few seconds.
 *
 * The whole tour is driven by ONE heartbeat interval and timestamped
 * phase clocks, never by requestAnimationFrame or one-shot timers:
 * embedded views, preview panes and background windows throttle both
 * mercilessly, and a clock that re-reads the wall time on every beat
 * simply picks up where it left off instead of stalling forever.
 * ─────────────────────────────────────────────────────────────────
 */

const TICK_MS = 33; // heartbeat: ~30 updates a second
const SPEED = 90; // glide speed, px per second — a calm, readable pace
const RESUME_IDLE = 5000; // resume this long after the visitor's last input
const POPUP_MS = 12_080; // the pop-up lives for twelve seconds
const CONFETTI_MS = 1_200; // the confetti begins right after the pop-up settles
const RETURN_MS = 1500; // journey back to the top

type Phase = "idle" | "gliding" | "popup" | "returning";

export function AutoTour() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [popupNo, setPopupNo] = useState(0); // restarts the close-bar each time
  const [confettiOn, setConfettiOn] = useState(false); // the pop-up's confetti finale
  const confettiFired = useRef(false); // so the shower is released exactly once

  const phaseRef = useRef<Phase>("idle");
  const phaseAt = useRef(0); // when the current phase began
  const lastTick = useRef(0);
  const lastInput = useRef(0);
  const accumulator = useRef(0);
  const returnFrom = useRef(0); // scroll position the return journey starts from

  /* ---- Enter a phase: the clock restarts with it ---- */
  const enter = useCallback((next: Phase) => {
    phaseAt.current = performance.now();
    phaseRef.current = next;
    if (next === "gliding") {
      lastTick.current = performance.now();
      accumulator.current = 0;
    }
    if (next === "returning") {
      returnFrom.current = window.scrollY;
    }
    if (next === "popup" || next === "idle") {
      // a fresh pop-up (or the end of the tour) always begins clean
      confettiFired.current = false;
      setConfettiOn(false);
    }
    setPhase(next);
  }, []);

  /* ---- Visitor input ----
     The RIGHT ARROW key is the ignition: it starts the tour and is
     never treated as interference. Escape (or ←) stops it outright.
     Every other genuine input only stills the glide for a few
     seconds. */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        if (phaseRef.current === "idle") enter("gliding");
        return; // never mark — the glide must not stall on its own trigger
      }
      if (e.key === "Escape" || e.key === "ArrowLeft") {
        enter("idle");
        return;
      }
      lastInput.current = performance.now();
    };
    const mark = () => (lastInput.current = performance.now());
    const events: (keyof WindowEventMap)[] = [
      "wheel",
      "touchstart",
      "touchmove",
      "mousedown",
    ];
    window.addEventListener("keydown", onKeyDown);
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      events.forEach((e) => window.removeEventListener(e, mark));
    };
  }, [enter]);

  /* ---- The page is held still while the pop-up is on stage ---- */
  useEffect(() => {
    if (phase === "popup") {
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = "";
      };
    }
  }, [phase]);

  /* ---- The single heartbeat that drives the whole tour ---- */
  useEffect(() => {
    phaseAt.current = performance.now();
    const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
    const id = window.setInterval(() => {
      const now = performance.now();
      const sincePhase = now - phaseAt.current;
      const current = phaseRef.current;
      const doc = document.documentElement;

      if (current === "gliding") {
        const atBottom =
          window.scrollY + window.innerHeight >= doc.scrollHeight - 2;
        if (atBottom) {
          setPopupNo((n) => n + 1);
          enter("popup");
          return;
        }
        const dt = Math.min(now - lastTick.current, 120);
        lastTick.current = now;
        if (now - lastInput.current >= RESUME_IDLE) {
          accumulator.current += (SPEED * dt) / 1000;
          const whole = Math.floor(accumulator.current);
          if (whole >= 1) {
            window.scrollBy(0, whole);
            accumulator.current -= whole;
          }
        }
        return;
      }

      if (current === "popup") {
        if (!confettiFired.current && sincePhase >= CONFETTI_MS) {
          confettiFired.current = true;
          setConfettiOn(true); // the shower rains for the pop-up's whole stay
        }
        if (sincePhase >= POPUP_MS) enter("returning");
        return;
      }

      if (current === "returning") {
        const p = Math.min(sincePhase / RETURN_MS, 1);
        window.scrollTo(0, returnFrom.current * (1 - easeOut(p)));
        if (p >= 1) enter("idle"); // the tour stands down until → is pressed again
        return;
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [enter]);

  return (
    <>
      {/* ── The countdown pop-up at the foot of the tour ── */}
      <AnimatePresence>
        {phase === "popup" && (
          <motion.div
            key="countdown-popup"
            className="fixed inset-0 z-[60] grid place-items-center px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Countdown to the Annual Convention"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* dimmed stage behind the pop-up */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0b0709]/78 backdrop-blur-md"
            />
            <div
              aria-hidden="true"
              className="aurora-a absolute -left-[12vw] top-[6vh] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(174,17,42,0.4)_0%,rgba(174,17,42,0)_65%)] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="aurora-b absolute -right-[10vw] bottom-[8vh] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(212,160,23,0.3)_0%,rgba(212,160,23,0)_65%)] blur-3xl"
            />

            <motion.div
              className="glass-card relative w-full max-w-xl rounded-[28px] px-6 py-9 text-center sm:px-10"
              initial={{ opacity: 0, scale: 0.86, y: 34 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
            >
              {/* halo behind the emblem */}
              <div
                aria-hidden="true"
                className="halo-breathe absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,196,106,0.32)_0%,rgba(233,196,106,0)_70%)] blur-lg"
              />

              <button
                type="button"
                onClick={() => enter("returning")}
                aria-label="Close the countdown"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-amber-200/25 bg-amber-950/40 text-amber-200/90 transition hover:bg-amber-900/40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative mx-auto mb-5 h-[68px] w-[68px]">
                <div
                  aria-hidden="true"
                  className="logo-ring absolute -inset-1.5 rounded-full"
                />
                <Image
                  src="/logo.png"
                  alt=""
                  width={68}
                  height={68}
                  className="h-full w-full rounded-full shadow-[0_0_36px_-6px_rgba(233,196,106,0.55)] ring-1 ring-amber-200/40"
                />
              </div>

              <p className="font-body text-sm font-semibold uppercase tracking-[0.36em] text-amber-100/70">
                Christ&rsquo;s Trumpeters&rsquo; Church &middot; Ilesa
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-[0.04em] sm:text-5xl">
                <span className="gold-text">THE COUNTDOWN</span>
              </h2>
              <p className="mx-auto mt-2 max-w-md font-editorial text-xl italic text-amber-50/80 sm:text-2xl">
                The wait is nearly over. The Trumpeters gather soon.
              </p>

              <div className="mt-6 flex justify-center">
                <Countdown />
              </div>

              {/* 12-second self-closing bar */}
              <div className="mt-7 flex justify-center">
                <div className="h-[3px] w-48 overflow-hidden rounded-full bg-amber-100/10">
                  <div
                    key={popupNo}
                    className="popup-close-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-rose-400/80 to-amber-300/90"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── The confetti finale, raining over the pop-up's last seconds ── */}
      {confettiOn && <Confetti />}
    </>
  );
}
