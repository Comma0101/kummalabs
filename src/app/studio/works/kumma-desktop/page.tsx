import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Showcase } from "@/components/studio/desktop/Showcase";
import { DESKTOP_PATH, selectDesktop } from "@/lib/desktop-preview";
import { STUDIO_AUTHOR, STUDIO_URL } from "@/lib/studio-site";
import share from "@/assets/desktop/share.png";
import styles from "./desktop.module.css";

const title = "Kumma Desktop for Hyprland";
const description = "Preview Cockpit, Game and Shuimo in one Hyprland session for Arch Linux. Compare nine looks, check compatibility and see how to return to your existing desktop.";
const images = [{ url: share.src, width: share.width, height: share.height, alt: "Kumma Desktop with Cockpit, Game and Shuimo" }];
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: DESKTOP_PATH },
  openGraph: { type: "website", siteName: "KummaLabs", title, description, url: DESKTOP_PATH, images },
  twitter: { card: "summary_large_image", title, description, images },
};

// Preview only. A standalone theme's price, delivery terms and merchant URL never apply to this session.
const application = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kumma Desktop",
  applicationCategory: "DesktopEnhancementApplication",
  operatingSystem: "Arch Linux with Hyprland",
  creator: { "@type": "Person", name: STUDIO_AUTHOR },
  url: STUDIO_URL + DESKTOP_PATH,
  description,
};

const requirements = [
  ["System", "Start with Arch Linux and a working Hyprland 0.57 or newer. The installer checks the packages and fonts on your machine."],
  ["Login", "You’ll need administrator access to add Kumma to the login screen. We’ve tested SDDM 0.21 with Hyprland 0.57.2."],
  ["Displays", "Use one monitor or put the second bar on a companion display. Sensor readings depend on your hardware."],
  ["Going back", "Save your work, sign out and choose your usual session. Kumma keeps its settings under ~/.config/kumma-desktop/."],
];

const questions = [
  ["What changes when I switch?", "The bars, launcher, notifications, lock screen and wallpaper follow your theme. Each theme remembers its colour choice. If you set a personal wallpaper, it stays in place."],
  ["Which packages do I need?", "The session uses Waybar, SwayNC, Hypridle, Hyprlock, Rofi, GTK 3 and its Python bindings. The graphical power menu uses wlogout. Chinese text and bar icons need compatible fonts."],
  ["Will it replace my Hyprland configuration?", "Kumma loads its own configuration when you choose it at login. Your regular Hyprland session still loads yours. Files you open in either desktop are the same files."],
  ["Do the individual themes include Kumma Desktop?", "No. The individual themes are for a Hyprland setup you already use. This separate desktop is still in testing and has no purchase or download yet."],
];

type Query = { theme?: string | string[]; look?: string | string[] };

export default async function DesktopPage({ searchParams }: { searchParams: Promise<Query> }) {
  const { theme, look } = await searchParams;
  const initial = theme !== undefined || look !== undefined ? selectDesktop(theme, look) : undefined;
  return (
    <article className="studio-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application).replace(/</g, "\\u003c") }} />
      <Link href="/shop" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> Shop</Link>
      <Showcase mode="detail" initial={initial} />
      <section className={styles.section} id="compatibility" aria-labelledby="fit-title">
        <div>
          <h2 id="fit-title">Will it run on <i>my setup?</i></h2>
          <p className={styles.lead}>Kumma Desktop is in testing. These requirements apply to the full desktop preview.</p>
          <Link className={styles.link} href="/setup">Hyprland setup guide <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <dl className={styles.requirements}>
          {requirements.map(([label, text]) => (
            <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>
      <section className={styles.section} aria-labelledby="questions-title">
        <div>
          <h2 id="questions-title">Before <i>you switch</i></h2>
          <p className={styles.lead}>Already using Hyprland? You can also choose a theme on its own.</p>
          <Link href="/shop#group-themes" className={styles.link}>Compare individual themes <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className={styles.questions}>
          {questions.map(([label, text]) => (
            <details key={label}>
              <summary>{label}<ChevronDown size={19} aria-hidden="true" /></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
