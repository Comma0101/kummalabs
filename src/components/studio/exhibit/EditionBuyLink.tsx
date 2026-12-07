import Link from "next/link";
import { purchasePath, type Buying, type Product } from "@/lib/studio-products";

type OpenOffer = Extract<Buying, { onSale: true }>;

export function paymentMethodText(offer: OpenOffer) {
  return offer.method === "request" ? "Payment link by request." : `Checkout through ${offer.merchant}.`;
}

export function EditionBuyLink({ product, offer, className = "studio-button" }: {
  product: Product;
  offer: OpenOffer;
  className?: string;
}) {
  const action = offer.method === "request"
    ? `Request payment link · ${new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: offer.currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(offer.amount)}`
    : `Buy ${product.name} · ${offer.price}`;

  return (
    <Link href={purchasePath(product.slug)} className={className} data-studio-event="buy_open">
      {action} <span aria-hidden="true">→</span>
    </Link>
  );
}
