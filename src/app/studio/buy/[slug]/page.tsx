import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import nightDesk from "@/assets/shuimo/desk-night-detail.webp";
import { desktopCaptures } from "@/app/studio/products/desktop-captures";
import { PurchaseRequestForm } from "@/components/studio/PurchaseRequestForm";
import { buying, products, purchasePath } from "@/lib/studio-products";
import { RELEASE } from "@/lib/studio-shuimo";
import { STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import styles from "./buy.module.css";

export const dynamic = "force-dynamic";

type RouteProps = { params: Promise<{ slug: string }> };

function findEdition(slug: string) {
  const edition = products.find((candidate) => candidate.slug === slug);
  if (!edition || !(edition.slug in desktopCaptures)) notFound();
  return edition as typeof edition & { slug: keyof typeof desktopCaptures };
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const product = findEdition((await params).slug);
  const offer = buying(product);
  const title = offer.onSale ? `Buy ${product.name}` : `${product.name} availability`;
  const description = offer.onSale
    ? `${product.name} from ${STUDIO_AUTHOR}. ${offer.price} once. Review the edition, setup, licence and refund terms before ordering.`
    : `${product.name} is ${offer.label.toLowerCase()}. See the edition and its current availability.`;
  const canonical = offer.onSale ? purchasePath(product.slug) : product.href;
  const { image, alt } = desktopCaptures[product.slug];
  const share = { url: image.src, width: image.width, height: image.height, alt };
  return {
    title, description, alternates: { canonical }, robots: { index: offer.onSale, follow: true },
    openGraph: { type: "website", siteName: "KummaLabs", title: `${title} — KummaLabs`, description, url: canonical, images: [share] },
    twitter: { card: "summary_large_image", title: `${title} — KummaLabs`, description, images: [share] },
  };
}

export default async function BuyEdition({ params }: RouteProps) {
  const product = findEdition((await params).slug);
  const offer = buying(product);

  if (!offer.onSale) {
    return (
      <section className={`studio-wrap ${styles.unavailable}`}>
        <Link className={styles.back} href="/products">← All desktops</Link>
        <p className={styles.kicker}>{offer.label}</p>
        <h1>{product.name} availability</h1>
        <p>{offer.paused ? "Orders for this edition are paused." : "This edition is available to preview."} Read the product page for its current scope.</p>
        <Link className="studio-button" href={product.href}>View {product.name} <span aria-hidden="true">→</span></Link>
        <Link className={styles.textLink} href="/orders">Help with an existing order</Link>
      </section>
    );
  }

  const hosted = offer.method === "hosted";
  const isWritingDesk = product.slug === "shuimo";
  const requestEmail = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`Purchase link for ${product.name}`)}&body=${encodeURIComponent(
    `I’d like to buy ${product.name} for ${offer.price}, paid once. Please send me the payment link.`,
  )}`;

  return (
    <article className={`studio-wrap ${styles.page}`}>
      <Link className={styles.back} href={product.href}><span aria-hidden="true">←</span> {product.name} details</Link>
      <div className={styles.layout}>
        <header className={styles.identity}>
          <p className={styles.kicker}>{isWritingDesk ? "Paid pilot" : product.kind} <span aria-hidden="true">/</span> {STUDIO_AUTHOR}</p>
          <h1>Buy {product.name}</h1>
          <p className={styles.lead}>{isWritingDesk ? "A bilingual writing desk for Hyprland, delivered as a download for your own machines." : product.summary}</p>
        </header>

        <section className={styles.order} aria-labelledby="order-heading" data-studio-placement="offer">
          <h2 id="order-heading">{hosted ? "Checkout" : "Payment link by request"}</h2>
          <div className={styles.bill}>
            <span>One-time price</span>
            <strong>{offer.price}</strong>
          </div>
          <p className={styles.termsLine}><a href="#licence">Personal licence</a><span aria-hidden="true">·</span><Link href="/orders#refunds">{offer.refundDays}-day refunds</Link></p>
          {hosted ? (
            <>
              <p>Pay through {offer.merchant}. The store shows the total before payment and emails your receipt with access to the download.</p>
              <a className={`studio-button ${styles.pay}`} href={offer.href} data-studio-event="checkout_open">Continue to {offer.merchant} <span aria-hidden="true">↗</span></a>
              <Link className={styles.textLink} href="/orders#receipts">Already paid? Find your download</Link>
            </>
          ) : (
            <>
              <p>{STUDIO_AUTHOR} reviews pilot requests and sends the {offer.merchant} payment link by email.</p>
              <PurchaseRequestForm slug={product.slug} />
              <p className={styles.emailFallback}>Prefer email? <a href={requestEmail}>{STUDIO_EMAIL}</a></p>
            </>
          )}
        </section>

        <div className={styles.contents}>
          {isWritingDesk && (
            <figure className={styles.edition}>
              <Image src={nightDesk} alt="Shuimo’s native Night Ink writing desk with a journal selected from its document list." unoptimized />
              <figcaption>Shuimo <span aria-hidden="true">/</span> v{RELEASE.version}</figcaption>
            </figure>
          )}
          <section className={styles.section}>
            <h2>In the download</h2>
            {isWritingDesk ? (
              <>
                <p>The tested Shuimo archive, its SHA-256 checksum, setup notes in English and Chinese, buyer terms and credits for the included artwork.</p>
                <p><strong>Tested setup</strong> The buyer ZIP ran in a fresh Arch Linux virtual machine with Hyprland {RELEASE.hyprland} and two virtual displays. The installer shows which parts fit your system before you confirm.</p>
                <Link className={styles.textLink} href="/products/shuimo#safe">Check compatibility and restore options <span aria-hidden="true">→</span></Link>
                <p><Link href="/orders#download">Verify the buyer ZIP and release archive</Link></p>
              </>
            ) : (
              <Link className={styles.textLink} href={product.href}>See the edition contents and compatibility <span aria-hidden="true">→</span></Link>
            )}
          </section>
          <section className={styles.section} id="licence">
            <h2>Licence and support</h2>
            <p>{offer.licence}</p>
            <p>For installation or restore help, write to <a href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`${product.name} installation help`)}`}>{STUDIO_EMAIL}</a>. You can ask for a refund within {offer.refundDays} days of payment.</p>
            <Link className={styles.textLink} href="/orders">Order help and refund instructions <span aria-hidden="true">→</span></Link>
          </section>
        </div>
      </div>
    </article>
  );
}
