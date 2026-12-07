import Image from "next/image";
import Link from "next/link";
import { buying, desktopEditions, getProduct, type DesktopEdition } from "@/lib/studio-products";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { EditionBuyLink, paymentMethodText } from "./products/EditionBuyLink";
import { desktopCaptures } from "./products/desktop-captures";
import styles from "./lineup.module.css";

const captions = {
  shuimo: { label: "Shuimo · Writing", detail: "Keep a manuscript beside its translation." },
  gaming: { label: "Gaming", detail: "Browse the shelf and launch a local game." },
  trading: { label: "Trading", detail: "Read your workstation’s load and timing." },
} satisfies Record<DesktopEdition["slug"], { label: string; detail: string }>;

const launchEdition = getProduct("shuimo");

function status(edition: DesktopEdition) {
  const offer = buying(edition);
  return offer.onSale ? `${edition.stage} · ${offer.price}` : offer.label;
}

function EditionPhoto({ edition, featured = false }: { edition: DesktopEdition; featured?: boolean }) {
  const item = desktopCaptures[edition.slug];
  return (
    <div className={styles.photo} data-capture={edition.slug}>
      <Image src={item.image} alt={item.alt} unoptimized loading={featured ? "eager" : "lazy"} />
    </div>
  );
}

function FocusedEdition({ edition }: { edition: DesktopEdition }) {
  const offer = buying(edition);
  return (
    <article className={styles.focused} data-focus={edition.slug} aria-label={`${edition.name} preview`}>
      <figure>
        <EditionPhoto edition={edition} />
        <figcaption>{desktopCaptures[edition.slug].caption}</figcaption>
      </figure>
      <div className={styles.focusCopy}>
        <p className={styles.stage}>{offer.onSale ? edition.stage : offer.label}</p>
        <h3>{captions[edition.slug].label}</h3>
        <p>{edition.summary}</p>
        <div className={styles.focusActions}>
          {offer.onSale && <EditionBuyLink product={edition} offer={offer} />}
          <Link href={edition.href} className={styles.inlineLink} data-studio-event={`explore_${edition.slug}`}>
            Explore {edition.name} <span aria-hidden="true">→</span>
          </Link>
        </div>
        {offer.onSale && <div className={styles.focusMethod}>One-time purchase. {paymentMethodText(offer)}</div>}
      </div>
    </article>
  );
}

/** Native radios also expose the focused views to keyboard and JavaScript-disabled visitors. */
export function DesktopLineup() {
  const launchOffer = buying(launchEdition);
  return (
    <section id="products" className={`studio-wrap ${styles.family}`} aria-labelledby="family-title">
      <header className={styles.intro} data-studio-placement="intro">
        <div>
          <p className={styles.byline}>Desktop software by {STUDIO_AUTHOR}</p>
          <h1 id="family-title">Hyprland desktops</h1>
        </div>
        <div className={styles.lead}>
          <p>Install Hyprland on Arch with one command. The studio picker switches the layout and tools for writing, gaming and trading.</p>
          {launchOffer.onSale && (
            <div className={styles.launch}>
              <EditionBuyLink product={launchEdition} offer={launchOffer} />
              <span>{launchEdition.stage} · One-time purchase{launchOffer.method === "hosted" ? ` · Checkout through ${launchOffer.merchant}` : ""}</span>
            </div>
          )}
          <div className={styles.actions}>
            <Link href="/products/setup" className={launchOffer.onSale ? styles.inlineLink : "studio-button"} data-studio-event="explore_setup">Desktop setup <span aria-hidden="true">→</span></Link>
            <Link href="/services" className={styles.inlineLink} data-studio-event="explore_services">Engineering services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </header>

      <div className={styles.picker} data-studio-placement="specimen">
        <div className={styles.toolbar}>
          <h2>Workspace preview</h2>
          <fieldset className={styles.filters}>
            <legend className="sr-only">Choose a workspace preview</legend>
            <label><input className="sr-only" type="radio" name="desktop-view" value="overview" defaultChecked /><span>All three</span></label>
            {desktopEditions.map((edition) => (
              <label key={edition.slug}>
                <input className="sr-only" type="radio" name="desktop-view" value={edition.slug} />
                <span>{edition.purpose}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className={styles.overview}>
          {desktopEditions.map((edition) => (
            <article key={edition.slug}>
              <Link href={edition.href} className={styles.editionLink} data-studio-event={`explore_${edition.slug}`}>
                <EditionPhoto edition={edition} featured />
                <div className={styles.editionText}>
                  <div className={styles.titleRow}><h3>{captions[edition.slug].label}</h3><span aria-hidden="true">→</span></div>
                  <p>{captions[edition.slug].detail}</p>
                  <span className={styles.stage}>{status(edition)}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {desktopEditions.map((edition) => <FocusedEdition key={edition.slug} edition={edition} />)}
        <p className={styles.captureNote}>Studio test captures with sample documents, a fictional game library and replayed hardware readings.</p>
      </div>
    </section>
  );
}
