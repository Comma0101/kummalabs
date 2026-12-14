import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { buying, getProduct, orderDisplay, purchasePath } from "@/lib/studio-products";
import { purchaseQuote, purchaseRequestMode } from "@/lib/studio-purchase-request";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { PurchaseRequestFields } from "./PurchaseRequestFields";

export async function PurchaseRequestForm({ slug }: { slug: string }) {
  const product = getProduct(slug);
  const offer = buying(product);
  if (!offer.onSale || offer.method !== "request") return null;
  const mode = purchaseRequestMode((await headers()).get("host"), process.env);
  if (mode === "manual") {
    return <p>Use the email link below to request your payment link directly from {STUDIO_AUTHOR}.</p>;
  }
  return (
    <PurchaseRequestFields slug={slug} name={product.name} ready={offer.ready}
      buttonLabel={orderDisplay(product.name, offer).action} permalink={purchasePath(slug)}
      formId={randomUUID()} quote={purchaseQuote(slug, offer)} local={mode === "local"} />
  );
}
