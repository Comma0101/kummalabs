import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { buying, type Product } from "@/lib/studio-products";
import { entries, entryPath } from "@/lib/catalogue";
import { STUDIO_AUTHOR, STUDIO_URL } from "@/lib/studio-site";
import { EditionBuyLink, paymentMethodText } from "./EditionBuyLink";
import styles from "./profile.module.css";

export function profileMetadata(product: Product, image: StaticImageData, alt: string): Metadata {
  const title = `${product.name} desktop for Hyprland`;
  const card = { url: image.src, width: image.width, height: image.height, alt };
  return {
    title,
    description: product.summary,
    alternates: { canonical: product.href },
    openGraph: {
      type: "website", siteName: "KummaLabs", title, description: product.summary,
      url: product.href, images: [card],
    },
    twitter: { card: "summary_large_image", title, description: product.summary, images: [card] },
  };
}

/** Alternate profiles are accessible to visitors who land directly on an edition. */
export function DesktopTrail({ product }: { product: Product }) {
  return (
    <div className={styles.trail}>
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/products">Shop</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
      </nav>
      <nav className={styles.siblings} aria-label="Other works">
        <span>Other works</span>
        {entries.filter((entry) => entry.slug !== product.slug).map((entry) => (
          <Link key={entry.slug} href={entryPath(entry.slug)} data-studio-event={`explore_${entry.slug}`}>{entry.name}</Link>
        ))}
      </nav>
    </div>
  );
}

export function ProfileIdentity({ product, image }: { product: Product; image: StaticImageData }) {
  const offer = buying(product);
  const record = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    url: new URL(product.href, STUDIO_URL).href,
    image: new URL(image.src, STUDIO_URL).href,
    description: product.summary,
    operatingSystem: "Linux with Hyprland",
    applicationCategory: "DesktopEnhancementApplication",
    creator: { "@type": "Person", name: STUDIO_AUTHOR },
    publisher: { "@type": "Organization", name: "KummaLabs", url: STUDIO_URL },
    ...(offer.onSale && offer.method === "hosted" && { offers: { "@type": "Offer", price: offer.amount, priceCurrency: offer.currency, url: offer.href } }),
  };
  return (
    <>
      <DesktopTrail product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(record).replace(/</g, "\\u003c") }} />
    </>
  );
}

export function ProfileAccess({ product }: { product: Product }) {
  const offer = buying(product);
  return (
    <div className={styles.access}>
      <p className={styles.stage}>{offer.onSale ? product.stage : offer.label} <span aria-hidden="true">·</span> By {STUDIO_AUTHOR}</p>
      <Link href="/products/setup" className={styles.link}>Desktop setup <span aria-hidden="true">→</span></Link>
      {offer.onSale && (
        <div className={styles.purchase} data-studio-placement="offer">
          <EditionBuyLink product={product} offer={offer} />
          <p>One-time purchase. {paymentMethodText(offer)} {offer.licence} Refunds are available within {offer.refundDays} days of payment.</p>
          <Link className={styles.link} href="/orders">Order help, receipts and refunds <span aria-hidden="true">→</span></Link>
        </div>
      )}
    </div>
  );
}
