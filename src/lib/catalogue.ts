// The catalogue of works on kummalabs.com: the home index, the shop, every exhibit page, KOTA's plans
// and the sitemap read this one list. Order, numbers and colours are the owner's; change them here only.
//
// Claims discipline: every spec and plan feature must trace to verified behaviour or be shown as not yet
// available. A plan with `available: false` is displayed with its price but never offers a purchase.
// Prices are public commitments and need the owner's approval before they are published.
// Kept dependency-free so `node --test` can import it.
import { buying, getProduct } from "./studio-products.ts";
import { LOOKS, RELEASE } from "./studio-shuimo.ts";

export type EntrySlug = "kota" | "cockpit" | "game-library" | "shuimo";
export type EntryStatus = "on-sale" | "plans" | "preview";

export type Plan = {
  id: "answer" | "order" | "kitchen";
  name: string;
  /** Monthly price in USD, per location. */
  amount: number;
  /** True when the amount is a starting point and the final price is quoted. */
  from: boolean;
  allowance: string;
  features: string[];
  available: boolean;
};

export type CatalogueEntry = {
  number: string;
  slug: EntrySlug;
  name: string;
  /** The name in its own script, when it has one. */
  original?: string;
  /** One line in the catalogue index. */
  line: string;
  /** What it is, on the exhibit's label card. */
  kind: string;
  year: number;
  /** The work's signal colour. */
  color: string;
  status: EntryStatus;
  specs: Array<[string, string]>;
  /** One sentence beside the exhibit, in the work's own terms. */
  quote: string;
  /** Where the exhibit picture comes from, said plainly. */
  caption: string;
  /** The product in studio-products.ts that carries the sale terms. */
  productSlug?: string;
  plans?: Plan[];
};

export const PLAN_TERMS =
  "Flat monthly price per location. No setup fee: your first bill comes after your menu is tested on a real call. Month to month.";

export const entries: CatalogueEntry[] = [
  {
    number: "01",
    slug: "kota",
    name: "KOTA",
    line: "A phone line that takes restaurant orders in English and Mandarin",
    kind: "Voice line for restaurants",
    year: 2025,
    color: "#FFB13B",
    status: "plans",
    specs: [
      ["Languages", "English · 中文"],
      ["Orders", "Checked against your menu"],
      ["Caller", "Text confirmation"],
      ["Handoff", "Press 0 for your staff"],
    ],
    quote: "A restaurant’s phone line that answers in English and 中文, and writes the order down.",
    caption: "Test order · demo restaurant · text playground",
    plans: [
      {
        id: "answer",
        name: "Answer",
        amount: 129,
        from: false,
        allowance: "1,000 call minutes a month",
        features: [
          "Answers the calls your staff miss, and after hours",
          "English and 中文 on the same line",
          "Menu questions answered from your own menu",
          "Hands the caller to your staff on request",
        ],
        available: false,
      },
      {
        id: "order",
        name: "Order",
        amount: 249,
        from: false,
        allowance: "1,500 call minutes a month",
        features: [
          "Everything in Answer",
          "Takes orders checked against your menu",
          "Texts the caller a confirmation",
          "Sends each order to your staff",
        ],
        available: false,
      },
      {
        id: "kitchen",
        name: "Kitchen",
        amount: 449,
        from: true,
        allowance: "2,500 call minutes a month · up to 3 locations",
        features: [
          "Everything in Order",
          "Tickets print in the kitchen",
          "Connects to your POS where supported",
          "Your own greeting",
        ],
        available: false,
      },
    ],
  },
  {
    number: "02",
    slug: "cockpit",
    name: "Cockpit",
    line: "A two-screen instrument bar for Hyprland",
    kind: "Desktop for Hyprland",
    year: 2026,
    color: "#55C7FF",
    status: "preview",
    // Each spec is exercised by a check in the lab's trials/cockpit-build (screens, cells, looks, osd, notices).
    specs: [
      ["Screens", "One bar on each of two screens"],
      ["Readings", "Processor load, memory, network"],
      ["Looks", "Ice · Mocha · Graphite"],
      ["Pop-ups", "Sound level and notifications"],
    ],
    quote: "One bar on each screen, so the readings stay where you look.",
    caption: "Lab capture · made-up readings",
  },
  {
    number: "03",
    slug: "game-library",
    name: "Game Library",
    line: "A shelf for your local games, on Hyprland",
    kind: "Desktop for Hyprland",
    year: 2026,
    color: "#FF4FA3",
    status: "preview",
    // Each spec is exercised by a check in the lab's trials/game-build (shelf, launchers, cycle, looks).
    specs: [
      ["Shelf", "Steam, Heroic, Lutris and Bottles games"],
      ["Play mode", "Holds notifications while a game runs"],
      ["Screen", "Stays awake while you play"],
      ["Looks", "Night Circuit · Ultraviolet · Arctic"],
    ],
    quote: "Your installed games on one shelf, ready when you are.",
    caption: "Game shelf · fictional library",
  },
  {
    number: "04",
    slug: "shuimo",
    name: "Shuimo",
    original: "水墨",
    line: "Writing desk for Hyprland",
    kind: "Writing desk for Hyprland",
    year: 2026,
    color: "#7FD6B8",
    status: "on-sale",
    specs: [
      ["Release", RELEASE.version],
      ["Looks", LOOKS.map((look) => look.name).join(" · ")],
      ["Restore", "One command puts your setup back"],
      ["Refund", "30 days"],
    ],
    quote: "Keep the Chinese original beside your translation. One pinned draft takes you back.",
    caption: "Night Ink · sample journal",
    productSlug: "shuimo",
  },
];

export function entryPath(slug: string): string {
  return `/works/${slug}`;
}

export function getEntry(slug: string): CatalogueEntry {
  const entry = entries.find((e) => e.slug === slug);
  if (!entry) throw new Error(`No catalogue entry "${slug}" in catalogue.ts`);
  return entry;
}

export function shopEntries(): CatalogueEntry[] {
  return entries.filter((e) => e.status === "on-sale" || e.status === "plans");
}

export function indexPrice(entry: CatalogueEntry): string {
  if (entry.status === "plans" && entry.plans?.length) {
    return `From $${Math.min(...entry.plans.map((p) => p.amount))}/mo`;
  }
  if (entry.status === "on-sale" && entry.productSlug) {
    const offer = buying(getProduct(entry.productSlug));
    return offer.onSale ? `$${offer.amount} · Buy` : offer.label;
  }
  return "Preview";
}
