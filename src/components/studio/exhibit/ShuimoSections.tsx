import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { getEntry } from "@/lib/catalogue";
import { buying, getProduct } from "@/lib/studio-products";
import { STUDIO_AUTHOR, STUDIO_URL } from "@/lib/studio-site";
import {
  LIMITS,
  LOOKS,
  MUSEUM_TERMS,
  PAINTINGS,
  RECORDED,
  RELEASE,
  TESTED_ON,
  type LookId,
} from "@/lib/studio-shuimo";
import deskPaper from "@/assets/shuimo/desk-paper.webp";
import writingLooks from "@/assets/shuimo/writing-looks.webp";
import deskCeladon from "@/assets/shuimo/desk-celadon.webp";
import deskNight from "@/assets/shuimo/desk-night.webp";
import deskZh from "@/assets/shuimo/desk-zh.webp";
import paintingNight from "@/assets/shuimo/painting-night.webp";
import workCeladon from "@/assets/shuimo/work-celadon.webp";
import oldPine from "@/assets/shuimo/old-pine-tree.webp";
import { Section } from "./Exhibit";
import { DesktopView } from "./DesktopView";
import styles from "./shuimo.module.css";

const product = getProduct("shuimo");
const offer = buying(product);
const no = `No. ${getEntry("shuimo").number}`;
const fullUrl = new URL(product.href, STUDIO_URL).toString();
const description = `Shuimo is a bilingual writing theme by ${STUDIO_AUTHOR} for Arch Linux with Hyprland.`;
const shareImage = { url: new URL(writingLooks.src, STUDIO_URL).toString() };

const desks: Record<LookId, StaticImageData> = { paper: deskPaper, celadon: deskCeladon, night: deskNight };
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: product.name,
  alternateName: product.original,
  applicationCategory: "DesktopEnhancementApplication",
  operatingSystem: "Arch Linux with Hyprland",
  softwareVersion: RELEASE.version,
  creator: { "@type": "Person", name: STUDIO_AUTHOR },
  url: fullUrl,
  image: shareImage.url,
  description,
  inLanguage: ["en", "zh-Hans"],
  publisher: { "@type": "Organization", name: "KummaLabs", url: STUDIO_URL },
  ...(offer.onSale && offer.method === "hosted" && {
    offers: { "@type": "Offer", price: offer.amount, priceCurrency: offer.currency, url: offer.href },
  }),
};

function LookGallery() {
  return (
    <div className={styles.gallery}>
      <fieldset className={styles.field}>
        <legend className="sr-only">Preview a look</legend>
        <span className={styles.fieldName} aria-hidden="true">Choose a look</span>
        <div className={styles.choices}>
          {LOOKS.map((look, index) => (
            <label key={look.id} className={styles.choice}
              style={{ "--look-ground": look.ground, "--look-accent": look.accent } as CSSProperties}>
              <input type="radio" name="look" value={look.id} defaultChecked={index === 0} className="sr-only" />
              <span className={styles.swatch} aria-hidden="true" />{look.name}
            </label>
          ))}
        </div>
      </fieldset>
      {LOOKS.map((look) => {
        const image = desks[look.id];
        const alt = `The Shuimo writing desk in ${look.name}. A handscroll hangs above the journal 江南手记 and the Open document and Keep on desk actions. Two writing windows sit behind it.`;
        return (
          <figure key={look.id} data-look={look.id} className={styles.plate}>
            <div className={styles.frame}>
              {/* Below the exhibit wall now: lazy, so the wall picture stays the first thing loaded. */}
              <Image src={image} alt={alt} className={styles.capture} loading="lazy" sizes="(max-width: 72rem) 100vw, 72rem" />
            </div>
            <figcaption className={styles.figFoot}>
              <span className={styles.caption}><strong>{look.name}</strong> · Native capture with sample documents</span>
              <DesktopView src={image.src} look={look.name} alt={alt} />
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function Specimen({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <figure className={styles.specimen}>
      <Image src={src} alt={alt} unoptimized />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Run({ label, text }: { label: string; text: string }) {
  return (
    <figure className={styles.run}>
      <figcaption>{label}</figcaption>
      <pre tabIndex={0} aria-label={label}><code>{text}</code></pre>
    </figure>
  );
}

function DraftBench() {
  return (
    <div id="draft-bench" className={styles.bench}>
      <div className={styles.benchHead}><strong>Browser sample</strong><span lang="zh-Hant">藍山 draft.md</span></div>
      <details open className={styles.sampleEditor}>
        <summary>
          <span className={styles.editing}>Draft open</span><span className={styles.pinned}>Draft on the desk</span>
          <span className={`${styles.benchAction} ${styles.editing}`}>Keep on desk <span aria-hidden="true">↘</span></span>
          <span className={`${styles.benchAction} ${styles.pinned}`}>Continue writing <span aria-hidden="true">↗</span></span>
        </summary>
        <label htmlFor="sample-draft">Edit the sample Markdown</label>
        <textarea id="sample-draft" rows={4} spellCheck={false} autoComplete="off"
          defaultValue={"# 藍山 / Blue Mountains\n\nThe path disappears behind the pines."} />
      </details>
      <p className={styles.benchNote}>This browser sample holds your text while the page is open.</p>
    </div>
  );
}

function Installation() {
  return (
    <Section id="safe" kicker={`${no} · Setup & restore`} title={<>One command, <i>and back.</i></>}>
      <div className={styles.notesHead}>
        <p>I tested release {RELEASE.version} with Hyprland {RELEASE.hyprland}, including a separately booted Arch Linux virtual machine with two virtual displays. Laptop readings and NVIDIA-only setups still need a hardware test.</p>
        <p>In a test using the buyer ZIP, the RC3 upgrade retained a saved look. The same pinned Markdown draft reopened after uninstalling and reinstalling RC4.</p>
      </div>
      <div className={styles.notesBody}>
        <h3>Start with the writing desk</h3>
        <p>Unpack the release and run <code>python3 install.py install</code> for the desk, the three looks and the paintings. To add desktop components, run <code>python3 install.py</code>. It lists each file it would change and waits for you to confirm.</p>
        <p>To put your old setup back, run <code>python3 install.py uninstall</code>. If you have since edited a managed entry, uninstall identifies it. Use <code>uninstall --save-edits</code> to archive your edits and print their backup location.</p>
        <details id="tested" className={styles.fold}>
          <summary>Tested versions and compatibility</summary>
          <dl className={styles.versions}>
            {TESTED_ON.map(([name, version]) => <div key={name}><dt>{name}</dt><dd>{version}</dd></div>)}
          </dl>
          <ul className={styles.limits}>{LIMITS.map((limit) => <li key={limit}>{limit}</li>)}</ul>
        </details>
        <details className={styles.fold}>
          <summary>How existing configurations are handled</summary>
          <p>The window style and shortcut need Hyprland 0.57 or newer. If your Hyprland or Alacritty configuration is a symlink, setup gives you the change to make by hand. For a linked <code>kitty.conf</code>, it writes a wrapper that includes the original file and the Shuimo colors. Uninstall puts the original link back.</p>
          <p>Waybar and the lock screen are optional replacements. Check their paths before you confirm. Relaunch the affected applications after a restore. Your manuscripts stay in their own folders.</p>
        </details>
        <details className={styles.fold}>
          <summary>Your own accent and the key sheet</summary>
          <p>Save a personal accent in the desk’s Colors menu. Shuimo shows the result first and adjusts pale accents for legibility. Its optional window style outlines the active editor. <kbd>Super + /</kbd> opens the key sheet. Setup offers another binding if yours is taken.</p>
        </details>
        <details className={styles.fold}>
          <summary>Read a recorded installation and restore</summary>
          <p>On {RELEASE.checked}, setup ran in a private Hyprland session with a sample home directory. It skipped Alacritty because it was unavailable. Ellipses mark omitted lines.</p>
          <Run label="Proposed changes before confirmation" text={RECORDED.ask} />
          <Run label="After confirmation" text={RECORDED.done} />
          <Run label="Restoring the original configuration" text={RECORDED.undo} />
        </details>
      </div>
    </Section>
  );
}

/** Shuimo's looks: the desk in each, chosen with three radio buttons. Its heading comes from ThemeSections. */
export function ShuimoLooks() {
  return <LookGallery />;
}

/** What Shuimo is known for: a draft to return to, and the paintings it hangs. */
export function ShuimoFeature() {
  return (
    <>
      <Section id="draft" kicker={`${no} · Try it here`} title={<>Return to <i>a draft.</i></>}>
       <div className={styles.writing}>
        <div className={styles.writingCopy}>
          <p>Change a line in the sample. Choose <strong>Keep on desk</strong>, then <strong>Continue writing</strong> to reopen the same text.</p>
          <p>On Hyprland, <strong>New draft</strong> creates a Markdown file in your chosen folder. Shuimo keeps its path and opens it in your editor.</p>
        </div>
        <DraftBench />
        <div className={styles.bilingual}>
          <h3>English and <span lang="zh-Hans">中文</span></h3>
          <p>Search recent manuscripts in either language. If Rime and English are configured in Fcitx5, the input seal switches between them while you write.</p>
          <p lang="zh-Hans">书案、快捷键表和使用指南都有简体中文版。</p>
        </div>
        <details className={`${styles.fold} ${styles.languageSamples}`}>
          <summary>The desk in Chinese, and two editors</summary>
          <div className={styles.sampleGrid}>
            <Specimen src={deskZh} alt="The writing desk in Simplified Chinese, open over two sample documents." caption="The desk in Simplified Chinese." />
            <Specimen src={workCeladon} alt="Two editors with a Chinese manuscript and its English translation." caption="Two editors in Celadon." />
          </div>
        </details>
       </div>
      </Section>

      <Section id="paintings" wide kicker={`${no} · Wallpapers · CC0`} title={<>Eight ink <i>paintings.</i></>}>
        <div className={styles.artInner}>
          <div className={styles.artHead}>
            <p>Each painting hangs whole on a mount in the color of your desk. Shuimo passes the finished image to your wallpaper program.</p>
          </div>
          <figure className={styles.scroll}>
            <Image src={oldPine} alt="A pine bends across a long ink handscroll. Smaller branches reach through the mist and red collectors’ seals mark the paper." loading="lazy" sizes="(max-width: 90rem) 100vw, 84rem" />
            <figcaption><cite>Old Pine Tree <span lang="zh-Hant">畫松圖</span></cite><span>Wen Zhengming, late 1530s · Cleveland Museum of Art, CC0</span></figcaption>
          </figure>
          <details className={styles.fold}>
            <summary>Paintings and museum credits</summary>
            <ul className={styles.artList}>{PAINTINGS.map((painting) => (
              <li key={painting.accession}>
                <a href={painting.url}>{painting.title} <span lang="zh-Hant">{painting.original}</span></a>
                <span>{painting.painter}, {painting.date}</span>
              </li>
            ))}</ul>
            <a className={styles.sourceLink} href={MUSEUM_TERMS}>Museum open-access terms <span aria-hidden="true">↗</span></a>
            <Specimen src={paintingNight} alt="Old Pine Tree mounted in Night Ink on Shuimo’s desktop." caption="Old Pine Tree mounted in Night Ink. Private desktop capture." />
          </details>
        </div>
      </Section>
    </>
  );
}

/** How Shuimo installs and how it gives your setup back, with the recorded run. */
export function ShuimoSetup() {
  return <Installation />;
}

/** Structured data for search engines; an offer appears only for a configured hosted checkout. */
export function ShuimoJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />;
}
