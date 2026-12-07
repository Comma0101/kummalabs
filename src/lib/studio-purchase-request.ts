import { createHash, randomUUID } from "node:crypto";
import { link, mkdir, open, unlink } from "node:fs/promises";
import path from "node:path";
import { buying, products, type Buying, type Product } from "./studio-products.ts";

export type ActiveOffer = Extract<Buying, { onSale: true }>;
export type RequestMode = "local" | "email" | "manual";
export type PurchaseFeedback =
  | { kind: "idle" }
  | { kind: "invalid" | "unavailable" | "changed"; message: string; email: string; nonce: string; field?: "email" }
  | { kind: "sent" | "local"; reference: string };

export type PilotRequest = {
  key: string;
  reference: string;
  email: string;
  slug: string;
  name: string;
  version: string;
  price: string;
  amount: number;
  currency: string;
  refundDays: number;
  /** False while the theme is in testing: the link is sent once its release is ready. */
  ready: boolean;
  quote: string;
};

type MailSettings = {
  readonly [key: string]: string | undefined;
  RESEND_API_KEY?: string;
  ORDER_NOTIFICATION_EMAIL?: string;
  BRIEF_NOTIFICATION_EMAIL?: string;
  NOTIFICATION_EMAIL?: string;
  VERCEL?: string;
  STUDIO_ORDER_PREVIEW_DIR?: string;
};

const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nonceFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const digest = (parts: unknown[]) => createHash("sha256").update(JSON.stringify(parts)).digest("hex");

export function orderRecipient(settings: MailSettings): string | undefined {
  return settings.ORDER_NOTIFICATION_EMAIL?.trim() || settings.BRIEF_NOTIFICATION_EMAIL?.trim() || settings.NOTIFICATION_EMAIL?.trim();
}

export function purchaseRequestMode(host: string | null, settings: MailSettings): RequestMode {
  const local = /^studio\.localhost(?::\d+)?$/i.test(host ?? "");
  const previewDir = settings.STUDIO_ORDER_PREVIEW_DIR;
  if (local && !settings.VERCEL && previewDir && path.isAbsolute(previewDir)) {
    const target = path.resolve(previewDir);
    const webRoots = [path.resolve("public"), path.resolve(".next"), path.resolve("out")];
    if (!webRoots.some((base) => target === base || target.startsWith(base + path.sep))) return "local";
  }
  return settings.RESEND_API_KEY && orderRecipient(settings) ? "email" : "manual";
}

/** The frozen quote in a form must still match the offer accepted by the server. */
export function purchaseQuote(slug: string, offer: ActiveOffer): string {
  return digest([slug, offer.requestRelease, offer.method, offer.amount, offer.currency, offer.refundDays, offer.licence, offer.merchant, offer.ready]);
}

export function preparePurchaseRequest(form: FormData, catalog: readonly Product[] = products): { request: PilotRequest } | { feedback: PurchaseFeedback } {
  const read = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const slug = read("slug");
  const email = read("email").toLowerCase().slice(0, 255);
  const nonce = read("request_id");
  const product = catalog.find((edition) => edition.slug === slug);
  const offer = product && buying(product);
  if (!product || !offer?.onSale || offer.method !== "request" || !offer.requestRelease || read("quote") !== purchaseQuote(slug, offer)) {
    return { feedback: { kind: "changed", email, nonce, message: "The purchase options have changed. Reload this page to see the current offer." } };
  }
  if (!emailFormat.test(email) || email.length > 254) {
    return { feedback: { kind: "invalid", email, nonce, field: "email", message: "Enter an email address where the studio can send your payment link." } };
  }
  if (!nonceFormat.test(nonce) || read("website")) {
    return { feedback: { kind: "invalid", email, nonce: randomUUID(), message: "Please try the form again or use the studio email below." } };
  }
  const quote = purchaseQuote(slug, offer);
  const key = digest([nonce, email, slug, quote]);
  return { request: {
    key, reference: `KL-${key.slice(0, 16).toUpperCase()}`, email, slug, name: product.name,
    version: offer.requestRelease, price: offer.price, amount: offer.amount, currency: offer.currency, refundDays: offer.refundDays, ready: offer.ready, quote,
  } };
}

type MailMessage = { from: string; to: string; replyTo: string; subject: string; text: string };
type SendNotice = (message: MailMessage, options: { idempotencyKey: string }) => Promise<{
  data?: { id: string } | null;
  error?: unknown;
}>;

export async function sendPurchaseNotice(request: PilotRequest, to: string, from: string, send: SendNotice): Promise<boolean> {
  const message = {
    from, to, replyTo: request.email,
    subject: `${request.name} payment-link request · ${request.reference}`,
    text: [
      `Payment link requested for ${request.name} ${request.version}.`, `Reference: ${request.reference}`,
      `Reply to: ${request.email}`, `One-time price: ${request.price}`, `Refund window: ${request.refundDays} days from payment.`,
      ...(request.ready ? [] : ["In testing: send the payment link when the release is ready."]),
      "Amount charged by this request: zero. Reply to the buyer with the seller’s verified hosted payment link.",
    ].join("\n"),
  };
  const result = await send(message, { idempotencyKey: `studio-order/${request.key}` });
  return !result.error && Boolean(result.data?.id);
}

/** Publish a fully written local rehearsal record once, even if two identical submissions overlap. */
export async function capturePreviewRequest(dir: string, request: PilotRequest): Promise<void> {
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const temp = path.join(dir, `.${randomUUID()}.tmp`);
  const target = path.join(dir, `${request.key}.json`);
  const record = { ...request, kind: "local-payment-link-request", amountCharged: 0, createdAt: new Date().toISOString() };
  const handle = await open(temp, "wx", 0o600);
  try {
    await handle.writeFile(JSON.stringify(record) + "\n");
    await handle.sync();
    try {
      await link(temp, target);
    } catch (error) {
      if (!(error instanceof Error) || (error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
  } finally {
    await handle.close();
    await unlink(temp);
  }
}
