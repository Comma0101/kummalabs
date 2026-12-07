import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk, Noto_Sans_SC } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/dictionaries";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sc",
  display: "swap",
  preload: false,
});

const kotaMetadata: Metadata = {
  title: "KOTA by Kummalabs - Never Miss a Phone Order Again",
  description: "KOTA is an AI phone agent for restaurants, now in pilot. It takes phone orders in English or Mandarin from your menu data and texts the caller a confirmation.",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en" || lang === "zh" ? kotaMetadata : { title: "Page not found", robots: { index: false } };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  // Static assets are served before this route. A missing root-level download is not a locale.
  if (lang !== "en" && lang !== "zh") notFound();
  const locale = lang;
  const dict = await getDictionary(locale);

  return (
    <html lang={lang} className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${space.variable} ${noto.variable} antialiased bg-korami-white text-korami-black`}
        suppressHydrationWarning
      >
        <Header dict={dict} currentLang={locale} />
        <main>{children}</main>
        <Footer dict={dict} currentLang={locale} />
      </body>
    </html>
  );
}
