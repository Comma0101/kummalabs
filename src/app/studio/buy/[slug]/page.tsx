import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { pictures } from "@/app/studio/works/pictures";
import { PurchaseRequestForm } from "@/components/studio/PurchaseRequestForm";
import { shortPrice } from "@/components/studio/exhibit/EditionBuyLink";
import { getEntry } from "@/lib/catalogue";
import { buying, products, purchasePath } from "@/lib/studio-products";
import { RELEASE } from "@/lib/studio-shuimo";
import { STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import styles from "./buy.module.css";

export const dynamic = "force-dynamic";

type RouteProps = { params: Promise<{ slug: string }> };

function findEdition(slug: string) {
  const edition = products.find((candidate) => candidate.slug === slug);
  if (!edition || !(edition.slug in pictures)) notFound();
  return edition as typeof edition & { slug: keyof typeof pictures };
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const product = findEdition((await params).slug);
  const offer = buying(product);
  const title = !offer.onSale ? `${product.name} availability` : offer.method === "hosted"
    ? `Buy ${product.name}` : `${product.name} · ${offer.ready ? "Request a payment link" : "Request a launch link"}`;
  const description = offer.onSale
    ? `${product.name}, ${product.kind.replace(/^An? /, "a ")}, from ${STUDIO_AUTHOR}. ${shortPrice(offer)} once. Review what you get, the licence and refund terms before ordering.`
    : `${product.name} is ${offer.label.toLowerCase()}. See the edition and its current availability.`;
  const canonical = offer.onSale ? purchasePath(product.slug) : product.href;
  const { image, alt } = pictures[product.slug];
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
        <Link className={styles.back} href="/shop">← Shop</Link>
        <p className={styles.kicker}>{offer.label}</p>
        <h1>{product.name} availability</h1>
        <p>{offer.paused ? `Orders for ${product.name} are paused.` : `${product.name} is not for sale yet.`} Read its page for what it does today.</p>
        <Link className="studio-button" href={product.href}>View {product.name} <span aria-hidden="true">→</span></Link>
        <Link className={styles.textLink} href="/orders">Help with an existing order</Link>
      </section>
    );
  }

  const hosted = offer.method === "hosted";
  const isShuimo = product.slug === "shuimo";
  const price = shortPrice(offer);
  const requestEmail = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`Payment link for ${product.name}`)}&body=${encodeURIComponent(
    `I’d like to buy ${product.name} for ${price}, paid once. Please send me the payment link${offer.ready ? "" : " when the first release is ready"}.`,
  )}`;
  const { image, alt } = pictures[product.slug];

  return (
    <article className={`studio-wrap ${styles.page}`} style={{ "--work": getEntry(product.slug).color } as CSSProperties}>
      <Link className={styles.back} href={product.href}><span aria-hidden="true">←</span> {product.name} details</Link>
      <div className={styles.layout}>
        <header className={styles.identity}>
          <p className={styles.kicker}>{!offer.ready ? "In testing" : isShuimo ? `Release ${RELEASE.version}` : "Available"} <span aria-hidden="true">/</span> {STUDIO_AUTHOR}</p>
          <h1>{hosted ? "Buy " : ""}{product.name}{!hosted && <span className="sr-only"> payment request</span>}</h1>
          <p className={styles.lead}>{product.kind}. {product.summary}</p>
        </header>

        <section className={styles.order} aria-labelledby="order-heading" data-studio-placement="offer">
          <h2 id="order-heading">{hosted ? "Checkout" : offer.ready ? "Payment link by email" : "Get the link at launch"}</h2>
          <div className={styles.bill}>
            <span>One-time price</span>
            <strong>{price}</strong>
          </div>
          <p className={styles.termsLine}><a href="#licence">Personal licence</a><span aria-hidden="true">·</span><Link href="/orders#refunds">{offer.refundDays}-day refunds</Link></p>
          {hosted ? (
            <>
              <p>Pay at the secure checkout. It shows the total before payment and emails your receipt.</p>
              <a className={`studio-button ${styles.pay}`} href={offer.href} data-studio-event="checkout_open">Continue to checkout <span aria-hidden="true">↗</span></a>
              <Link className={styles.textLink} href="/orders#receipts">Already paid? Find your download</Link>
            </>
          ) : (
            <>
              <p>{offer.ready
                ? `Leave your email and ${STUDIO_AUTHOR} sends you a secure payment link.`
                : `${product.name} is in testing. Leave your email and ${STUDIO_AUTHOR} sends you a secure payment link when the first release is ready. Nothing is charged until you pay through that link.`}</p>
              <PurchaseRequestForm slug={product.slug} />
              <p className={styles.emailFallback}>Prefer email? <a href={requestEmail}>{STUDIO_EMAIL}</a></p>
            </>
          )}
        </section>

        <div className={styles.contents}>
          <figure className={styles.edition}>
            <Image src={image} alt={alt} sizes="(max-width: 48rem) 94vw, 528px" />
            <figcaption>{product.name} <span aria-hidden="true">/</span> {isShuimo ? `v${RELEASE.version}` : "in testing"}</figcaption>
          </figure>
          <section className={styles.section}>
            <h2>In the download</h2>
            <p>{product.delivers.charAt(0).toUpperCase() + product.delivers.slice(1)}.</p>
            {isShuimo ? (
              <>
                <p><strong>Tested setup</strong> The buyer ZIP ran in a fresh Arch Linux virtual machine with Hyprland {RELEASE.hyprland} and two virtual displays. The installer shows which parts fit your system before you confirm.</p>
                <Link className={styles.textLink} href="/works/shuimo#safe">Check compatibility and restore options <span aria-hidden="true">→</span></Link>
                <p><Link href="/orders#download">Verify the buyer ZIP and release archive</Link></p>
              </>
            ) : (
              <Link className={styles.textLink} href={`${product.href}#needs`}>See every part and what it needs <span aria-hidden="true">→</span></Link>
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
