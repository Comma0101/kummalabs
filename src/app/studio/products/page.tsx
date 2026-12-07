import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buying, desktopEditions, products } from "@/lib/studio-products";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { EditionBuyLink, paymentMethodText } from "./EditionBuyLink";
import { desktopCaptures } from "./desktop-captures";
import styles from "./catalog.module.css";

const description = `Hyprland desktops for writing, gaming and trading, with a guide to setup on Arch. Also from ${STUDIO_AUTHOR}: KOTA, a bilingual restaurant phone-ordering prototype.`;
const shareTitle = "Desktop shop — KummaLabs";
const shareImage = { url: "/kummalabs-studio.png", width: 1200, height: 630, alt: "Hyprland desktop software from KummaLabs" };

export const metadata: Metadata = {
  title: "Desktop shop",
  description,
  alternates: { canonical: "/products" },
  openGraph: { type: "website", title: shareTitle, siteName: "KummaLabs", url: "/products", description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: shareTitle, description, images: [shareImage.url] },
};

const directoryCopy = {
  shuimo: { title: "Shuimo writing desk", action: "Pin a Markdown draft and return to the same file in your editor." },
  gaming: { title: "Game library and play mode", action: "Find an installed game on the shelf. Play mode can hold notifications while you play." },
  trading: { title: "Workstation instruments", action: "Read core load, memory pressure and clock accuracy alongside your workspaces." },
};

const otherSoftware = products.filter((product) => !desktopEditions.some((edition) => edition.slug === product.slug));

export default function ProductsPage() {
  return (
    <div className={`studio-wrap ${styles.catalog}`}>
      <header className={styles.head}>
        <h1>Desktop shop</h1>
        <p>Software by {STUDIO_AUTHOR}</p>
      </header>

      <section aria-labelledby="desktop-title" className={styles.desktops} data-studio-placement="directory">
        <header className={styles.lineupHead}>
          <h2 id="desktop-title">Hyprland desktops</h2>
          <Link className={styles.setupLink} href="/products/setup" data-studio-event="explore_setup">One-command setup <span aria-hidden="true">→</span></Link>
        </header>
        <div className={styles.lineup}>
          {desktopEditions.map((edition) => {
            const specimen = { ...desktopCaptures[edition.slug], ...directoryCopy[edition.slug] };
            const offer = buying(edition);
            return (
              <article id={edition.slug} key={edition.slug} className={styles.edition}>
                <Link href={edition.href} className={styles.editionLink} aria-labelledby={`${edition.slug}-name`} data-studio-event={`explore_${edition.slug}`}>
                  <figure className={styles.plate}>
                    <div className={styles.window} data-desk={edition.slug}>
                      <Image src={specimen.image} alt={specimen.alt} unoptimized />
                    </div>
                    <figcaption>{specimen.caption}</figcaption>
                  </figure>
                  <div className={styles.editionCopy}>
                    <div className={styles.editionTitle}>
                      <h3 id={`${edition.slug}-name`}>{edition.purpose}</h3>
                      <span aria-hidden="true">→</span>
                    </div>
                    <p className={styles.tool}>{specimen.title}</p>
                    <p className={styles.action}>{specimen.action}</p>
                    <p className={styles.stage}>{offer.onSale ? `${edition.stage} · One-time purchase` : offer.label}</p>
                  </div>
                </Link>
                {offer.onSale && (
                  <div className={styles.purchase}>
                    <EditionBuyLink product={edition} offer={offer} />
                    <span>{paymentMethodText(offer)}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.setup} aria-labelledby="setup-title" data-studio-placement="directory">
        <div className={styles.setupCopy}>
          <h2 id="setup-title">Set up your desktop</h2>
          <p>On Arch, one package command installs Hyprland. If you already run it, the Shuimo pilot has its own one-command setup that previews the changes.</p>
          <Link className={styles.textLink} href="/products/setup" data-studio-event="explore_setup">See commands and requirements <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.picker}>
          <h3>Switch desks and colors</h3>
          <p className={styles.shortcut} aria-label="Super plus Alt plus T"><kbd>Super</kbd><span aria-hidden="true">+</span><kbd>Alt</kbd><span aria-hidden="true">+</span><kbd>T</kbd></p>
          <p>On the studio setup, use the shortcut to choose a profile. In Shuimo, open <strong>Colors</strong> on the top bar to choose or save a look.</p>
        </div>
      </section>

      {otherSoftware.map((product) => {
        const offer = buying(product);
        return (
          <article key={product.slug} id={product.slug} className={styles.other} data-studio-placement="directory">
            <div>
              <p className={styles.category}>{product.kind}</p>
              <h2>{product.name}</h2>
            </div>
            <div>
              <p className={styles.overview}>{product.summary}</p>
              <p className={styles.stage}>{offer.onSale ? offer.price : offer.label}</p>
            </div>
            <div className={styles.links}>
              {product.href.startsWith("/") ? (
                <Link href={product.href} className={styles.textLink}>Explore {product.name} <span aria-hidden="true">→</span></Link>
              ) : (
                <a href={product.href} className={styles.textLink}>Visit {product.name} <span aria-hidden="true">↗</span></a>
              )}
              {product.slug === "kota" && <Link href="/work/kota" className={styles.textLink}>Read the KOTA case study <span aria-hidden="true">→</span></Link>}
            </div>
          </article>
        );
      })}

      <footer className={styles.commissions}>
        <Link href="/services" className={styles.textLink} data-studio-event="explore_services">Engineering services <span aria-hidden="true">→</span></Link>
      </footer>
    </div>
  );
}
