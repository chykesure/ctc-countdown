"use client";

import { useSyncExternalStore } from "react";

/**
 * ── CONFIGURATION ─────────────────────────────────────────────
 * Kick-off : Friday 11 December 2026, 9:00 AM (West Africa Time)
 * Change the hour in KICKOFF below if the programme shifts.
 * The countdown flips to LIVE at kick-off and to "concluded"
 * right after the end of Sunday 13 December 2026.
 * ──────────────────────────────────────────────────────────────
 */
const KICKOFF = new Date("2026-12-11T09:00:00+01:00").getTime();
const CONVENTION_END = new Date("2026-12-14T00:00:00+01:00").getTime(); // end of Sun 13 Dec

type Phase = "counting" | "live" | "ended";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: Phase;
}

/** The clock is an external store: it ticks once per second. */
function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 1000);
  return () => window.clearInterval(id);
}

/** Stable within the same second, so React re-renders exactly once per tick. */
function getSnapshot(): number {
  return Math.floor(Date.now() / 1000);
}

/** Sentinel for server render + hydration: renders the quiet placeholder. */
function getServerSnapshot(): number {
  return 0;
}

function compute(nowSeconds: number): Remaining {
  const now = nowSeconds * 1000;
  if (now >= CONVENTION_END) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: "ended" };
  }
  if (now >= KICKOFF) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: "live" };
  }
  const diff = Math.max(0, KICKOFF - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    phase: "counting",
  };
}

const UNITS: { key: keyof Omit<Remaining, "phase">; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

function Card({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-card rounded-2xl px-2 py-5 sm:py-7">
      <div
        key={value}
        className="tick-num text-center font-display text-[3.4rem] font-bold leading-none sm:text-7xl lg:text-[5.2rem]"
      >
        <span className="gold-text">{value}</span>
      </div>
      <div className="mt-2.5 text-center font-body text-[11px] font-medium uppercase tracking-[0.3em] text-amber-100/70 sm:text-sm">
        {label}
      </div>
    </div>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <div className="glass-card rounded-2xl px-2 py-5 sm:py-7">
      <div className="text-center font-display text-[3.4rem] font-bold leading-none text-amber-100/20 sm:text-7xl lg:text-[5.2rem]">
        00
      </div>
      <div className="mt-2.5 text-center font-body text-[11px] font-medium uppercase tracking-[0.3em] text-amber-100/30 sm:text-sm">
        {label}
      </div>
    </div>
  );
}

export function Countdown() {
  const nowSeconds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  /* Server render + first hydration pass: quiet placeholders. */
  if (nowSeconds === 0) {
    return (
      <div
        role="timer"
        aria-label="Countdown to the Annual Convention"
        className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
      >
        {UNITS.map((u) => (
          <Placeholder key={u.key} label={u.label} />
        ))}
      </div>
    );
  }

  const state = compute(nowSeconds);

  if (state.phase === "live") {
    return (
      <div className="flex flex-col items-center gap-5" role="status">
        <span className="flex items-center gap-2.5 rounded-full border border-red-300/30 bg-red-900/30 px-4 py-1.5 backdrop-blur-md">
          <span className="live-dot h-2 w-2 rounded-full bg-[#ff4d5e]" />
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-red-100">
            Convention in progress
          </span>
        </span>
        <h2 className="live-glow text-center font-display text-5xl font-bold sm:text-7xl">
          <span className="gold-text">WE ARE LIVE!</span>
        </h2>
        <p className="max-w-xl text-center font-editorial text-xl italic text-amber-50/85 sm:text-2xl">
          The 2026 Annual Convention is happening now. Come expecting an
          encounter.
        </p>
      </div>
    );
  }

  if (state.phase === "ended") {
    return (
      <div className="flex flex-col items-center gap-4" role="status">
        <h2 className="text-center font-display text-4xl font-bold sm:text-6xl">
          <span className="gold-text">TO GOD BE THE GLORY</span>
        </h2>
        <p className="max-w-xl text-center font-editorial text-xl italic text-amber-50/85 sm:text-2xl">
          The 2026 Annual Convention has concluded. Thank you for being part
          of it. See you next year.
        </p>
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-label="Countdown to the Annual Convention"
      className="w-full max-w-2xl"
    >
      <p className="mb-3 text-center font-body text-xs font-semibold uppercase tracking-[0.32em] text-amber-200/75 sm:mb-4 sm:text-sm">
        Counting down to Friday, 11 December 2026
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {UNITS.map((u) => (
          <Card
            key={u.key}
            value={String(state[u.key]).padStart(2, "0")}
            label={u.label}
          />
        ))}
      </div>
    </div>
  );
}
