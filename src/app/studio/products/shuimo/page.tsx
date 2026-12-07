import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ShuimoMark } from "@/components/studio/ShuimoMark";
import { buying, getProduct } from "@/lib/studio-products";
import { STUDIO_AUTHOR, STUDIO_EMAIL, STUDIO_URL } from "@/lib/studio-site";
import {
  LIMITS,
  LOOKS,
  MUSEUM_TERMS,
  PAINTINGS,
  PARTS,
  RECORDED,
  RELEASE,
  TESTED_ON,
  type LookId,
} from "@/lib/studio-shuimo";
import continueWriting from "@/assets/shuimo/continue-writing.png";
import deskPaper from "@/assets/shuimo/desk-paper.webp";
import deskCeladon from "@/assets/shuimo/desk-celadon.webp";
import deskNight from "@/assets/shuimo/desk-night.webp";
import deskZh from "@/assets/shuimo/desk-zh.webp";
import launcherNight from "@/assets/shuimo/launcher-night.webp";
import paintingNight from "@/assets/shuimo/painting-night.webp";
import popupPaper from "@/assets/shuimo/popup-paper.png";
import sheetPaper from "@/assets/shuimo/sheet-paper.webp";
import workCeladon from "@/assets/shuimo/work-celadon.webp";
import oldPine from "./old-pine-tree.webp";
import { EditionBuyLink, paymentMethodText } from "../EditionBuyLink";
import { DesktopView } from "./DesktopView";
import { DesktopTrail } from "../DesktopProfile";
import styles from "./shuimo.module.css";

const product = getProduct("shuimo");
const offer = buying(product);
const fullUrl = new URL(product.href, STUDIO_URL).toString();
const title = "Shuimo · A writing desk for Hyprland";
const description = offer.onSale
  ? `Shuimo is a bilingual writing desktop by ${STUDIO_AUTHOR} for Arch Linux with Hyprland. The paid pilot costs ${offer.price} once. ${paymentMethodText(offer)}`
  : `Shuimo is a writing desktop by ${STUDIO_AUTHOR} for Arch Linux and Hyprland. Try a draft and compare the three desktop looks.`;
const shareImage = {
  url: new URL(deskPaper.src, STUDIO_URL).toString(),
  width: deskPaper.width,
  height: deskPaper.height,
  alt: "The Shuimo writing desk in Rice Paper, open over a bilingual journal and its English translation.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: product.href },
  openGraph: { title, description, url: fullUrl, type: "website", siteName: "KummaLabs", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const desks: Record<LookId, StaticImageData> = { paper: deskPaper, celadon: deskCeladon, night: deskNight };
const testerMail = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent("Shuimo tester")}&body=${encodeURIComponent(
  "Distribution:\nHyprland version:\nWhat I use the desktop for:\n",
)}`;
const supportMail = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent("Shuimo support")}`;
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

function EditionAction() {
  if (offer.onSale) {
    return <EditionBuyLink product={product} offer={offer} className={styles.action} />;
  }
  if (offer.paused)
    return (
      <a href={supportMail} className={styles.action}>
        Contact Shuimo support <span aria-hidden="true">↗</span>
      </a>
    );
  return (
    <a href={testerMail} data-studio-event="tester_intent" className={styles.action}>
      Ask to test Shuimo <span aria-hidden="true">↗</span>
    </a>
  );
}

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
      {LOOKS.map((look, index) => {
        const image = desks[look.id];
        const alt = `The Shuimo writing desk in ${look.name}. A handscroll hangs above the journal 江南手记 and the Open document and Keep on desk actions. Two writing windows sit behind it.`;
        return (
          <figure key={look.id} data-look={look.id} className={styles.plate}>
            <div className={styles.frame}>
              <Image src={image} unoptimized alt={alt} className={styles.capture}
                loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} />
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
    <section id="safe" className={`studio-wrap ${styles.notes}`} aria-labelledby="setup-heading">
      <div className={styles.notesHead}>
        <h2 id="setup-heading" className={styles.heading}>Setup &amp; restore</h2>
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
          <summary>Colors and optional desktop components</summary>
          <p>Save a personal accent in the desk’s Colors menu. Shuimo shows the result first and adjusts pale accents for legibility. Its optional window style outlines the active editor. <kbd>Super + /</kbd> opens the shortcut sheet. Setup offers another binding if yours is taken.</p>
          <dl className={styles.parts}>
            {PARTS.map((part) => <div key={part.id}><dt>{part.name}<small>{part.uses}</small></dt><dd>{part.does}</dd></div>)}
          </dl>
          <div className={styles.sampleGrid}>
            <Specimen src={launcherNight} alt="The Night Ink launcher with a short list of sample applications." caption="Launcher in Night Ink." />
            <Specimen src={sheetPaper} alt="The shortcut sheet with Shuimo’s keyboard commands in Rice Paper." caption="Shortcut sheet in Rice Paper." />
          </div>
        </details>
        <details className={styles.fold}>
          <summary>Read a recorded installation and restore</summary>
          <p>On {RELEASE.checked}, setup ran in a private Hyprland session with a sample home directory. It skipped Alacritty because it was unavailable. Ellipses mark omitted lines.</p>
          <Run label="Proposed changes before confirmation" text={RECORDED.ask} />
          <Run label="After confirmation" text={RECORDED.done} />
          <Run label="Restoring the original configuration" text={RECORDED.undo} />
        </details>
      </div>
    </section>
  );
}

export default function ShuimoPage() {
  return (
    <article className={styles.edition}>
      <header className={`studio-wrap ${styles.hero}`} data-studio-placement="intro">
        <DesktopTrail product={product} />
        <div className={styles.front}>
          <div className={styles.intro}>
            <h1 className={styles.name}>Shuimo <ShuimoMark className={styles.mark} /></h1>
            <p className={styles.subtitle}>A writing desk for Hyprland.</p>
            <p className={styles.standfirst}>Keep the Chinese original beside your translation. One pinned draft takes you back to your own editor.</p>
            <div className={styles.author}>By {STUDIO_AUTHOR}</div>
          </div>
          <div className={styles.decision}>
            <div className={styles.decisionActions}><EditionAction /><a href="#draft-bench" className={styles.setupLink}>Try a draft <span aria-hidden="true">↓</span></a></div>
            <p className={styles.purchaseContext}>
              {offer.onSale ? `${product.stage} · One-time purchase. ${paymentMethodText(offer)}` : offer.label}
            </p>
            <p className={styles.scope}>Tested on Arch Linux with Hyprland {RELEASE.hyprland}.</p>
            <div className={styles.decisionLinks}>
              <a href="#safe" className={styles.setupLink} aria-label="Check setup and restore">Setup &amp; restore <span aria-hidden="true">↓</span></a>
              {offer.onSale && <a href="#get" className={styles.setupLink}>Licence &amp; {offer.refundDays}-day refunds <span aria-hidden="true">↓</span></a>}
            </div>
          </div>
          <LookGallery />
        </div>
      </header>

      <section className={`studio-wrap ${styles.writing}`} aria-labelledby="writing-heading">
        <div className={styles.writingCopy}>
          <h2 id="writing-heading" className={styles.heading}>Return to a draft.</h2>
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
          <summary>Native desk, editors and input</summary>
          <div className={styles.sampleGrid}>
            <Specimen src={continueWriting} alt="A pinned bilingual journal in Rice Paper with Continue writing under its title." caption="The native desk with a pinned sample draft." />
            <Specimen src={deskZh} alt="The writing desk in Simplified Chinese, open over two sample documents." caption="The desk in Simplified Chinese." />
            <Specimen src={workCeladon} alt="Two editors with a Chinese manuscript and its English translation." caption="Two editors in Celadon." />
            <Specimen src={popupPaper} alt="The Rime candidate list showing 水墨 as the first result for shui mo." caption="Typing 水墨 with Rime in Rice Paper." />
          </div>
        </details>
      </section>

      <section className={styles.paintings} aria-labelledby="painting-heading">
        <div className={`studio-wrap ${styles.artInner}`}>
          <div className={styles.artHead}>
            <h2 id="painting-heading" className={styles.heading}>Eight ink paintings</h2>
            <p>Each painting hangs whole on a mount in the color of your desk. Shuimo passes the finished image to your wallpaper program.</p>
          </div>
          <figure className={styles.scroll}>
            <Image src={oldPine} alt="A pine bends across a long ink handscroll. Smaller branches reach through the mist and red collectors’ seals mark the paper." unoptimized />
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
      </section>

      <Installation />

      <section id="get" data-studio-placement="offer" className={styles.intake} aria-labelledby="edition-action">
        <div className={`studio-wrap ${styles.intakeInner}`}>
          <div>
            <h2 id="edition-action" className={styles.heading}>{offer.onSale ? "Get the Shuimo pilot" : offer.paused ? "Shuimo availability" : "Try Shuimo"}</h2>
            <p className={styles.intakeCopy}>{offer.onSale
              ? offer.method === "request"
                ? `Request a payment link for release ${RELEASE.version}. After payment, the download includes the edition, setup guides and its checksum.`
                : `Pay once through ${offer.merchant} for release ${RELEASE.version}. Your receipt gives you access to the edition, setup guides and its checksum.`
              : offer.paused ? offer.label : "I’m looking for writers who use Hyprland. Tell me which distribution and Hyprland version you run and what you like to write."}</p>
            <EditionAction />
            {!offer.onSale && !offer.paused && <p className={styles.mailHint}>Opens a draft in your email app.</p>}
          </div>
          <div className={styles.signature}>
            {offer.onSale && <>
              <h3>Licence and refunds</h3>
              <p>{offer.licence} You can request a refund within {offer.refundDays} days.</p>
              <Link href="/orders">Order help, receipt recovery and refunds <span aria-hidden="true">→</span></Link>
            </>}
            <h3>{STUDIO_AUTHOR}</h3>
            <p>Maker of Shuimo</p>
            <a href={supportMail}>{STUDIO_EMAIL}</a>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </article>
  );
}
