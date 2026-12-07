import Image from "next/image";
import Link from "next/link";
import panel from "@/assets/desktops/trading-instruments.webp";
import bar from "@/assets/desktops/trading-bar.webp";
import { getProduct } from "@/lib/studio-products";
import { ProfileAccess, ProfileIdentity, profileMetadata } from "../DesktopProfile";
import styles from "../profile.module.css";

const profile = getProduct("trading");
const alt = "The Trading instruments panel with six readouts and their histories. Synthetic readings show 97% single-core load, 7.4% memory pressure and 11.0 GiB of video memory in use.";
const readings = [
  { name: "Single-core load", sample: "97%", detail: "Compares the busiest core and the busiest thread, and shows which program is doing the work when available." },
  { name: "Clock speed", sample: "5.10 GHz", detail: "Shows the frequency of the busy processor cores, alongside the available maximum." },
  { name: "Memory pressure", sample: "7.4%", detail: "Measures the share of the last ten seconds that work spent waiting for memory." },
  { name: "Video memory", sample: "11.0 GiB", detail: "Shows how much of the card’s memory is in use and identifies the largest users when the graphics driver supplies them." },
  { name: "Clock accuracy", sample: "2.1 ms", detail: "Reports the time offset supplied by the local time service." },
  { name: "Free disk space", sample: "412 GiB", detail: "Shows the free space on the filesystem and how much it holds in total." },
] as const;

export const metadata = profileMetadata(profile, panel, alt);

export default function TradingPage() {
  return (
    <article className={`studio-wrap ${styles.page}`}>
      <ProfileIdentity product={profile} image={panel} />
      <div className={styles.tradingFront}>
        <div className={styles.tradingIntro}>
          <header>
            <h1 className={styles.title}>{profile.name}</h1>
            <p className={styles.subtitle}>A workstation monitor for a trading desk.</p>
            <p className={styles.introBody}>A line beside the clock tells you when the machine is under pressure. Open it to see what is waiting and which program is using the hardware.</p>
            <ProfileAccess product={profile} />
          </header>
          <section className={styles.barExample} aria-labelledby="trading-top-bar">
            <h2 id="trading-top-bar">In the top bar</h2>
            <Image src={bar} alt="A cropped Trading top bar beside the clock reads core 96% — Single-core load at its limit." unoptimized />
            <p>Recorded bar detail with a simulated load warning. Click the machine reading on the desktop to open all six instruments.</p>
          </section>
        </div>
        <figure className={styles.instrumentFigure}>
          <Image src={panel} alt={alt} unoptimized preload className={styles.instrumentImage} />
          <figcaption>
            <p className={styles.note}>Native instruments panel · Synthetic hardware replay in a private Hyprland session.</p>
            <a href={panel.src} className={styles.link}>View full panel <span aria-hidden="true">↗</span></a>
          </figcaption>
        </figure>
      </div>
      <section id="instruments" className={styles.featureRow} aria-labelledby="trading-readings">
        <div>
          <p className={styles.eyebrow}>Recorded example</p>
          <h2 id="trading-readings">Read the machine.</h2>
          <p className={styles.detailLead}>In this replay the charts process is occupying a single core. Expand a reading to see what the panel measures.</p>
        </div>
        <div className={styles.readings}>
          {readings.map((reading) => (
            <details key={reading.name}>
              <summary><span>{reading.name}</span><strong>{reading.sample}</strong></summary>
              <p>{reading.detail}</p>
            </details>
          ))}
        </div>
      </section>
      <section className={styles.featureRow} aria-labelledby="trading-scope">
        <h2 id="trading-scope">On the workstation.</h2>
        <div className={styles.prose}>
          <p>This build pairs the Cockpit-style top bars with the local instrument reader. The panel keeps a short history of each figure and marks readings that cross their limits. Missing measurements are labelled in the panel.</p>
          <p>Your trading applications supply the market data and handle orders.</p>
          <Link href="/products" className={styles.link}>All desktop profiles <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </article>
  );
}
