"use client";

import { useMemo, type CSSProperties } from "react";

/**
 * ── THE CONFETTI FINALE ──────────────────────────────────────────
 * A light, dependency-free confetti shower for the countdown pop-up.
 * It rains for as long as the pop-up is on stage: pieces of gold,
 * emerald, rose and snow are released in a steady stream from the
 * top of the screen, tumbling and drifting as they fall, and every
 * piece fades itself out at the end of its own journey. Pure CSS
 * animation — no canvas, no timers, nothing to clean up.
 * ─────────────────────────────────────────────────────────────────
 */

const COLORS = [
  "#fbbf24", // amber-400 — gold
  "#f59e0b", // amber-500 — deep gold
  "#fde68a", // amber-200 — champagne
  "#f8fafc", // snow white
  "#34d399", // emerald-400
  "#fb7185", // rose-400
];

type Piece = {
  left: number; // vw position across the screen
  delay: number; // seconds before the piece is released
  duration: number; // seconds the fall takes
  width: number;
  height: number;
  color: string;
  drift: number; // horizontal sway across the whole fall, px
  spin: number; // total tumble, degrees
  round: boolean; // dot vs ribbon
};

function makePieces(count: number): Piece[] {
  return Array.from({ length: count }, () => {
    const round = Math.random() < 0.28;
    const size = round ? 6 + Math.random() * 7 : 9 + Math.random() * 11;
    return {
      left: Math.random() * 100,
      delay: Math.random() * 7.5, // a steady stream, not one single wave
      duration: 2.8 + Math.random() * 1.4,
      width: size,
      height: round ? size : size * (0.42 + Math.random() * 0.28),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      drift: (Math.random() - 0.5) * 240,
      spin: (Math.random() < 0.5 ? -1 : 1) * (420 + Math.random() * 480),
      round,
    };
  });
}

export function Confetti({ count = 220 }: { count?: number }) {
  const pieces = useMemo(() => makePieces(count), [count]);
  return (
    <div aria-hidden="true" className="confetti-layer">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={
            {
              left: `${p.left}vw`,
              width: `${p.width}px`,
              height: `${p.height}px`,
              background: p.color,
              borderRadius: p.round ? "999px" : "1.5px",
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              "--dx": `${p.drift}px`,
              "--rot": `${p.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
