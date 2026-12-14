import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./studio.css";
import { StudioHeader } from "@/components/studio/StudioHeader";
import { StudioFooter } from "@/components/studio/StudioFooter";
import { FirstTouch } from "@/components/studio/FirstTouch";
import { Analytics } from "@vercel/analytics/next";
import { STUDIO_AUTHOR, STUDIO_EMAIL, STUDIO_URL } from "@/lib/studio-site";

// Root layout for the KummaLabs studio site, served on kummalabs.com via src/middleware.ts.
const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Only the product name 水墨 uses this display face. Body copy and translations use the system CJK stack.
const Noto_Serif_SC = localFont({
  src: "../../assets/fonts/noto-serif-sc/noto-serif-sc-500.woff2",
  fallback: ["Noto Serif CJK SC", "Songti SC", "serif"],
  adjustFontFallback: false,
  weight: "500",
  variable: "--font-cjk",
  display: "swap",
  preload: false,
});

const description =
  `Preview Kumma Desktop and explore Hyprland themes, KOTA’s restaurant phone line and custom software by ${STUDIO_AUTHOR}.`;

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_URL),
  authors: [{ name: STUDIO_AUTHOR }],
  creator: STUDIO_AUTHOR,
  title: {
    default: `KummaLabs — Software by ${STUDIO_AUTHOR}`,
    template: "%s — KummaLabs",
  },
  description,
  alternates: { canonical: "/" },
  // No title, description, or url here: Next fills the card from each page's own metadata.
  // A fixed og:url would make every shared link resolve to the home page's card.
  openGraph: {
    type: "website",
    siteName: "KummaLabs",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "Works by Kumma Wu: the KummaLabs catalogue of KOTA, Cockpit, Game and Shuimo" },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#090B0C",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "KummaLabs",
  url: STUDIO_URL,
  email: STUDIO_EMAIL,
  description,
  founder: { "@type": "Person", name: STUDIO_AUTHOR },
  knowsLanguage: ["en", "zh"],
  serviceType: ["AI agent development", "AI agent integration", "AI agent debugging and testing"],
};

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable} ${Noto_Serif_SC.variable}`}>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-sheet focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <StudioHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <StudioFooter />
        <FirstTouch />
        {process.env.VERCEL === "1" && <Analytics />}
        <script
          type="application/ld+json"
          // Static constant, no user input; `<` escaped so the JSON can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
