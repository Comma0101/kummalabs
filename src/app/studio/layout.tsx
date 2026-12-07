import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./studio.css";
import { StudioHeader } from "@/components/studio/StudioHeader";
import { StudioFooter } from "@/components/studio/StudioFooter";
import { FirstTouch } from "@/components/studio/FirstTouch";
import { Analytics } from "@vercel/analytics/next";
import { STUDIO_AUTHOR, STUDIO_EMAIL, STUDIO_URL } from "@/lib/studio-site";

// Root layout for the KummaLabs studio site, served on kummalabs.com via src/middleware.ts.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  `${STUDIO_AUTHOR} designs Hyprland desktops for writing, gaming and trading, and takes on engineering commissions. Browse the workspaces and their setup guide.`;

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
      { url: "/og.png", width: 1200, height: 630, alt: "KummaLabs engineering studio, with a recorded KOTA order trace" },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#0f1116",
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
    <html lang="en" className={`${archivo.variable} ${editorial.variable} ${plexMono.variable}`}>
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
