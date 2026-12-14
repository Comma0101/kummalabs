// Products KummaLabs sells: the sale terms behind catalogue entries (src/lib/catalogue.ts) that can be bought.
// Every statement here was checked against the product's own source on the date in `checked`.
//
// A price, a checkout address and a refund window are public commitments. They exist only in a
// product's `sale`, they appear on the site only when `sale` is set, and setting or changing
// them needs the owner's explicit approval. Kept dependency-free so `node --test` can import it.
import { RELEASE } from "./studio-shuimo.ts";

/** Where a buyer finds a lost receipt or download: the studio's own order help, whatever the store. */
export const ORDER_HELP_URL = "https://www.kummalabs.com/orders";

export type Sale = {
  /** Exact amount in major units and its ISO 4217 currency. */
  amount: number;
  currency: string;
  merchant: string;
  /** The store handles payment, sales tax, receipt and download. */
  checkoutUrl: string;
  recoveryUrl: string;
  /** An approved pilot can take requests for a payment link before a hosted listing is connected. */
  requestRelease?: string;
  paused?: boolean;
  /** Days within which a buyer gets the money back without giving a reason. */
  refundDays: number;
  /** What the buyer may do with it, in one or two plain sentences. Shown next to the price. */
  licence: string;
};

export type Product = {
  slug: string;
  name: string;
  /** The name in its own script, when it has one. */
  original?: string;
  kind: string;
  summary: string;
  /** What it is today, in the words shown while it cannot be bought. */
  stage: string;
  /** A path on this site, or the product's own site under kummalabs.com. */
  href: string;
  checked: string;
  /**
   * The release can be sent today. A theme still in testing takes payment-link requests at its price,
   * and the studio sends the link once the release is ready, so nobody pays for something that cannot be sent.
   */
  ready: boolean;
  /** What the buyer receives, as the end of "You get …". */
  delivers: string;
  sale: Sale | null;
};

export function productPath(slug: string): string {
  return `/works/${slug}`;
}

export function purchasePath(slug: string): string {
  return `/buy/${slug}`;
}

/** The terms every theme is sold on. Approved by the owner on 2026-12-07: $19 each, paid once. */
const THEME_TERMS = {
  amount: 19,
  currency: "USD",
  merchant: "Stripe",
  recoveryUrl: ORDER_HELP_URL,
  refundDays: 30,
  licence: "Use and modify the KummaLabs files on your own computers. Redistribution or resale of the paid studio files requires permission. Credited artwork and third-party materials retain their original licences.",
};

/** In catalogue order. A theme still in testing has no checkout address: it can only be requested. */
export const products: Product[] = [
  {
    slug: "cockpit",
    name: "Cockpit",
    kind: "An instrument-panel theme for Hyprland",
    summary:
      "Launch apps and switch workspaces on the main bar. Keep music and system readings on a companion bar. Both work on a single screen or across two displays.",
    stage: "In testing",
    href: productPath("cockpit"),
    checked: "2026-12-07",
    ready: false,
    delivers: "the first release with all three looks and its setup notes",
    sale: {
      ...THEME_TERMS,
      checkoutUrl: "",
      requestRelease: "first release (in testing)",
      paused: process.env.COCKPIT_SALES_PAUSED === "1",
    },
  },
  {
    slug: "game",
    name: "Game",
    kind: "A gaming theme for Hyprland",
    summary:
      "Monitor GPU load, video memory and temperatures in Waybar. Open games from one library and let Play mode hold notifications until you leave the game.",
    stage: "In testing",
    href: productPath("game"),
    checked: "2026-12-07",
    ready: false,
    delivers: "the first release with all three looks and its setup notes",
    sale: {
      ...THEME_TERMS,
      checkoutUrl: "",
      requestRelease: "first release (in testing)",
      paused: process.env.GAME_SALES_PAUSED === "1",
    },
  },
  {
    slug: "shuimo",
    name: "Shuimo",
    original: "水墨",
    kind: "A writing theme for Hyprland",
    summary:
      "Pin a Markdown draft and return to it in your editor. Use Rice Paper, Celadon or Night Ink, or save a palette with your own accent colour.",
    stage: "Paid pilot",
    href: productPath("shuimo"),
    checked: "2026-11-26",
    ready: true,
    delivers: `release ${RELEASE.version}: the archive and its checksum, setup notes in English and Chinese, buyer terms and artwork credits`,
    sale: {
      ...THEME_TERMS,
      checkoutUrl: process.env.SHUIMO_CHECKOUT_URL?.trim() ?? "",
      requestRelease: RELEASE.version,
      paused: process.env.SHUIMO_SALES_PAUSED === "1",
    },
  },
];

export function getProduct(slug: string): Product {
  const product = products.find((p) => p.slug === slug);
  if (!product) throw new Error(`No product "${slug}" in studio-products.ts`);
  return product;
}

export type Buying =
  | { onSale: false; label: string; paused?: true }
  | (Pick<Sale, "amount" | "currency" | "merchant" | "recoveryUrl" | "refundDays" | "licence"> & {
      onSale: true;
      ready: boolean;
      method: "request" | "hosted";
      requestRelease?: string;
      price: string;
      href: string;
    });

/** Shared storefront copy. A request describes the email the buyer will receive. */
export function orderDisplay(name: string, offer: Extract<Buying, { onSale: true }>) {
  if (offer.method === "hosted") return { status: "Available", action: "Buy " + name };
  if (!offer.ready) return { status: "In testing", action: "Request launch link" };
  return { status: "By request", action: "Request payment link" };
}

function storeAddress(value: string): boolean {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password;
}

const currencies = new Set(Intl.supportedValuesOf("currency"));

/** Use the merchant's canonical listing. The merchant determines the final taxes and total. */
function checkoutAddress(sale: Sale): string | null {
  if (!storeAddress(sale.checkoutUrl)) return null;
  if (sale.merchant !== "Gumroad") return sale.checkoutUrl;
  const url = new URL(sale.checkoutUrl);
  const gumroadHost = url.hostname === "gumroad.com" || /^[a-z0-9-]+\.gumroad\.com$/.test(url.hostname);
  if (!gumroadHost || url.port || !/^\/l\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)) return null;
  // This edition has one fixed price. Do not forward pasted price overrides or buyer details.
  url.search = "";
  url.hash = "";
  url.searchParams.set("wanted", "true");
  return url.href;
}

export function buying(product: Product): Buying {
  const sale = product.sale;
  if (!sale) return { onSale: false, label: product.stage };
  const paused = { onSale: false, paused: true, label: "Sales are paused" } as const;
  const validAmount = currencies.has(sale.currency) && Number.isFinite(sale.amount) && sale.amount > 0;
  const validTerms = Number.isInteger(sale.refundDays) && sale.refundDays >= 0 && sale.licence?.trim() && sale.merchant?.trim();
  if (sale.paused || !validAmount || !validTerms || !storeAddress(sale.recoveryUrl) || typeof sale.checkoutUrl !== "string") return paused;

  const format = new Intl.NumberFormat("en-US", { style: "currency", currency: sale.currency, currencyDisplay: "code" });
  if (Number(sale.amount.toFixed(format.resolvedOptions().maximumFractionDigits)) !== sale.amount) return paused;
  const requestRelease = sale.requestRelease?.trim();
  const byRequest = Boolean(requestRelease) && sale.checkoutUrl.trim() === "";
  const href = byRequest ? purchasePath(product.slug) : checkoutAddress(sale);
  if (!href) return paused;
  return {
    onSale: true,
    method: byRequest ? "request" : "hosted",
    ...(byRequest && { requestRelease }),
    price: format.format(sale.amount),
    amount: sale.amount,
    currency: sale.currency,
    merchant: sale.merchant,
    href,
    recoveryUrl: sale.recoveryUrl,
    refundDays: sale.refundDays,
    licence: sale.licence,
    ready: product.ready,
  };
}
