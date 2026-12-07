import Link from "next/link";
import { purchasePath, type Buying, type Product } from "@/lib/studio-products";

type OpenOffer = Extract<Buying, { onSale: true }>;

/** The price as people read it, "$19", from the offer's own amount and currency. */
export function shortPrice(offer: OpenOffer): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: offer.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(offer.amount);
}

export function EditionBuyLink({ product, offer, className = "studio-button" }: {
  product: Product;
  offer: OpenOffer;
  className?: string;
}) {
  const action = offer.method === "request" ? `Request payment link · ${shortPrice(offer)}` : `Buy ${product.name} · ${shortPrice(offer)}`;

  return (
    <Link href={purchasePath(product.slug)} className={className} data-studio-event="buy_open">
      {action} <span aria-hidden="true">→</span>
    </Link>
  );
}
