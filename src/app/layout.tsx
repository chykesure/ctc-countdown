import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Gentium_Plus,
  Great_Vibes,
  Manrope,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

/**
 * Gentium Plus (SIL International) — the reference typeface for Yorùbá and
 * other West-African orthographies. It carries the full dotted-below set
 * (ẹ / ọ / ṣ), ì-ń accents and every combining mark, so bilingual quote
 * faces never fall back to a mismatched font.
 */
const gentium = Gentium_Plus({
  variable: "--font-gentium",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-greatvibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Annual Convention 2026 · Christ's Trumpeters' Church, Ilesa",
  description:
    "Save the Date. Annual Convention 2026, Friday 11th to Sunday 13th December 2026 at Christ's Trumpeters' Church, Ilesa. Our Message: Jesus | Our Goal: Heaven.",
  keywords: [
    "Annual Convention 2026",
    "Christ's Trumpeters' Church",
    "Ilesa",
    "Save the Date",
    "Church Convention",
  ],
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Save the Date | Annual Convention 2026",
    description:
      "Friday 11th to Sunday 13th December 2026 · Christ's Trumpeters' Church, Ilesa. Our Message: Jesus | Our Goal: Heaven.",
    images: ["/og-image.jpg"],
    type: "website",
    siteName: "Christ's Trumpeters' Church, Ilesa",
  },
  twitter: {
    card: "summary_large_image",
    title: "Save the Date | Annual Convention 2026",
    description:
      "Friday 11th to Sunday 13th December 2026 · Christ's Trumpeters' Church, Ilesa.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0709",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${playfair.variable} ${gentium.variable} ${greatVibes.variable} ${manrope.variable} antialiased bg-[#0b0709] text-[#f6efe2]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
