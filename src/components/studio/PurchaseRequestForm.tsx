import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { buying, getProduct, purchasePath } from "@/lib/studio-products";
import { purchaseQuote, purchaseRequestMode } from "@/lib/studio-purchase-request";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { PurchaseRequestFields } from "./PurchaseRequestFields";

export async function PurchaseRequestForm({ slug }: { slug: string }) {
  const offer = buying(getProduct(slug));
  if (!offer.onSale || offer.method !== "request") return null;
  const mode = purchaseRequestMode((await headers()).get("host"), process.env);
  if (mode === "manual") {
    return <p>Use the email link below to request your payment link directly from {STUDIO_AUTHOR}.</p>;
  }
  return <PurchaseRequestFields slug={slug} name={getProduct(slug).name} permalink={purchasePath(slug)} formId={randomUUID()} quote={purchaseQuote(slug, offer)} local={mode === "local"} />;
}
