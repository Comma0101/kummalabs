// Products KummaLabs makes and sells, shown on kummalabs.com/products and on the home page.
// Every statement here was checked against the product's own source on the date in `checked`.
//
// A price, a checkout address and a refund window are public commitments. They exist only in a
// product's `sale`, they appear on the site only when `sale` is set, and setting or changing
// them needs the owner's explicit approval. Kept dependency-free so `node --test` can import it.
import { KOTA_URL } from "./studio-site.ts";
import { RELEASE } from "./studio-shuimo.ts";

export const GUMROAD_LIBRARY_URL = "https://app.gumroad.com/library";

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
  sale: Sale | null;
};

export function productPath(slug: string): string {
  return `/products/${slug}`;
}

export function purchasePath(slug: string): string {
  return `/buy/${slug}`;
}

export type DesktopEdition = Product & {
  slug: "shuimo" | "gaming" | "trading";
  purpose: "Writing" | "Gaming" | "Trading";
};

export const desktopEditions: DesktopEdition[] = [
  {
    slug: "shuimo",
    purpose: "Writing",
    name: "Shuimo",
    original: "水墨",
    kind: "A writing desktop for Hyprland",
    summary:
      "Start a Markdown draft in your editor, keep it on the writing desk and return to it tomorrow. Three colour looks carry through the desk and its optional Hyprland components.",
    stage: "Paid pilot",
    href: productPath("shuimo"),
    checked: "2026-11-26",
    sale: {
      amount: 19,
      currency: "USD",
      merchant: "Gumroad",
      checkoutUrl: process.env.SHUIMO_GUMROAD_PRODUCT_URL?.trim() ?? "",
      recoveryUrl: GUMROAD_LIBRARY_URL,
      refundDays: 30,
      licence: "Use and modify the KummaLabs files on your own computers. Redistribution or resale of the paid studio files requires permission. Credited artwork and third-party materials retain their original licences.",
      requestRelease: RELEASE.version,
      paused: process.env.SHUIMO_SALES_PAUSED === "1",
    },
  },
  {
    slug: "gaming",
    purpose: "Gaming",
    name: "Gaming",
    kind: "A local game library and play mode for Hyprland",
    summary: "Find an installed game on the shelf. Play mode can hold notifications and keep the screen awake while a game is running.",
    stage: "Development preview",
    href: productPath("gaming"),
    checked: "2026-11-29",
    sale: null,
  },
  {
    slug: "trading",
    purpose: "Trading",
    name: "Trading",
    kind: "A dual-monitor desk with local machine instruments",
    summary: "Keep workspaces on the top bars and open the instrument panel to check core load, memory pressure and the system clock.",
    stage: "Development preview",
    href: productPath("trading"),
    checked: "2026-11-29",
    sale: null,
  },
];

export const products: Product[] = [
  ...desktopEditions,
  {
    slug: "kota",
    name: "KOTA",
    kind: "Phone ordering for restaurants, in English and Mandarin",
    summary:
      "A voice agent that answers a restaurant’s phone, takes the order against the restaurant’s own menu, saves it as a structured record, and texts the caller a confirmation.",
    stage: "Prototype seeking a pilot restaurant",
    href: KOTA_URL,
    checked: "2026-11-12",
    sale: null,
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
      method: "request" | "hosted";
      requestRelease?: string;
      price: string;
      href: string;
    });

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
  };
}
