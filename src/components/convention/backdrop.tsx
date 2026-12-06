"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const PHOTOS = [
  "/photos/convention-1.jpg",
  "/photos/convention-7.jpg",
  "/photos/convention-2.jpg",
  "/photos/convention-5.jpg",
  "/photos/convention-3.jpg",
  "/photos/convention-6.jpg",
  "/photos/convention-4.jpg",
  "/photos/convention-8.jpg",
];

const SLIDE_MS = 6500;

export function Backdrop() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % PHOTOS.length),
      SLIDE_MS
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden bg-[#0b0709]"
    >
      {/* Layer 0 — cinematic photo crossfade with slow zoom */}
      {PHOTOS.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="100vw"
          priority={i < 3}
          loading={i < 3 ? "eager" : "lazy"}
          quality={82}
          className={`object-cover transition-opacity duration-[2000ms] ease-in-out ${
            i === index ? "kb-active opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Layer 1 — royal veil over the photos */}
      <div className="absolute inset-0 bg-[#0b0709]/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0709]/95 via-[#160b10]/55 to-[#0b0709]/97" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_42%,transparent_30%,rgba(11,7,9,0.75)_100%)]" />

      {/* Layer 2 — drifting aurora (crimson + gold) */}
      <div className="absolute inset-0 mix-blend-screen">
        <div className="aurora-a absolute -left-[18vw] -top-[22vh] h-[62vw] w-[62vw] rounded-full bg-[radial-gradient(circle,rgba(174,17,42,0.5)_0%,rgba(174,17,42,0)_65%)] blur-3xl" />
        <div className="aurora-b absolute -right-[16vw] top-[8vh] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(212,160,23,0.34)_0%,rgba(212,160,23,0)_65%)] blur-3xl" />
        <div className="aurora-c absolute bottom-[-24vh] left-[22vw] h-[56vw] w-[56vw] rounded-full bg-[radial-gradient(circle,rgba(94,8,30,0.55)_0%,rgba(94,8,30,0)_66%)] blur-3xl" />
      </div>

      {/* Layer 3 — (film-grain noise removed: it read as speckle on large screens) */}
    </div>
  );
}
