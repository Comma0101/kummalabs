// The catalogue of works on kummalabs.com: the home index, the shop, every exhibit page, KOTA's plans
// and the sitemap read this one list. Order, numbers and colours are the owner's; change them here only.
//
// Claims discipline: every spec and plan feature must trace to verified behaviour or be shown as not yet
// available. A plan with `available: false` is displayed with its price but never offers a purchase.
// Prices are public commitments and need the owner's approval before they are published.
// Kept dependency-free so `node --test` can import it.
import { buying, getProduct } from "./studio-products.ts";
import { LOOKS, RELEASE } from "./studio-shuimo.ts";

export type EntrySlug = "kota" | "cockpit" | "game" | "shuimo";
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

/** One piece of a desktop theme, as its page lists it. */
export type Part = {
  name: string;
  text: string;
  /** A lab capture under src/assets/works, when there is one worth showing. */
  picture?: string;
  /** A bar strip that spans the whole row. */
  wide?: boolean;
};

/** One colour look of a desktop, shown as its bars in that look. */
export type Look = { name: string; picture: string };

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
  /** Every part of a desktop theme, in the order its page shows them. */
  parts?: Part[];
  looks?: Look[];
  /** What a desktop needs and where it stands, as label and value. */
  needs?: Array<[string, string]>;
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
    line: "An instrument-panel desktop for Hyprland",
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
    // Every part is described in the lab's trials/cockpit-build/profile/RESEARCH.md and tried by its checks.
    parts: [
      {
        name: "Bars",
        picture: "cockpit/look-ice.webp",
        wide: true,
        text: "A main bar with your apps, workspaces, clock and controls, and a companion bar with the instrument panel. Two screens get one each; on one screen they stack.",
      },
      {
        name: "Readings",
        text: "Processor and graphics temperature, coolant, fan speed, memory and drives. Colour only carries meaning: a reading turns amber at caution and coral at a warning.",
      },
      {
        name: "Now playing",
        text: "The track that is playing, with its buttons and a small visualiser that moves with the sound.",
      },
      {
        name: "Notifications",
        picture: "cockpit/notifications.webp",
        text: "Pop-ups appear on your second screen. The panel, with do-not-disturb and quick power and sound buttons, opens on the main one.",
      },
      {
        name: "Volume pop-up",
        picture: "cockpit/osd.webp",
        text: "A small card shows the level for a moment whenever the volume or the microphone's mute changes.",
      },
      {
        name: "Lock screen",
        picture: "cockpit/lock.webp",
        text: "A quiet lock screen with the date and a large clock above the password field.",
      },
      {
        name: "Power menu",
        picture: "cockpit/power.webp",
        text: "Lock, suspend and hibernate beside log out, restart and shut down, in two short columns.",
      },
      {
        name: "Key sheet",
        text: "Every shortcut your desktop has right now, read from Hyprland itself. Type to search them.",
      },
      {
        name: "Launcher",
        text: "An app launcher dressed in the same look as the bars.",
      },
    ],
    looks: [
      { name: "Ice", picture: "cockpit/look-ice.webp" },
      { name: "Mocha", picture: "cockpit/look-mocha.webp" },
      { name: "Graphite", picture: "cockpit/look-graphite.webp" },
    ],
    needs: [
      ["Hyprland", "Built and tested on 0.57"],
      ["Screens", "One, two or three"],
      ["Status", "In testing. The readings are tried on made-up hardware and still being tried on real processors, graphics cards and coolers."],
    ],
  },
  {
    number: "03",
    slug: "game",
    name: "Game",
    line: "A gaming desktop for Hyprland",
    kind: "Desktop for Hyprland",
    year: 2026,
    color: "#FF4FA3",
    status: "preview",
    // Each spec and part is exercised by a check in the lab's trials/game-build (shelf, launchers, cycle, rules,
    // notices, osd, looks, screens) and described in its profile/RESEARCH.md.
    specs: [
      ["Bars", "A library dock and a readings rail"],
      ["Play mode", "Notifications wait, the screen stays awake"],
      ["Library", "Steam, Heroic, Lutris and Bottles"],
      ["Looks", "Night Circuit · Ultraviolet · Arctic"],
    ],
    quote: "Your games in the middle of the bar, your readings on the other screen, and nothing popping up while you play.",
    caption: "Lock-screen artwork · made for Game",
    parts: [
      {
        name: "Bars",
        picture: "game/look-night-circuit.webp",
        wide: true,
        text: "A dock on your fastest screen puts the game library in the middle. A rail on the other screen keeps GPU and CPU load, temperature, coolant and fan speed in view while a game fills the first.",
      },
      {
        name: "Game library",
        picture: "game/library.webp",
        text: "Your installed games on one shelf, with their cover art. It opens on the game you played last; type to find one and press Enter to play.",
      },
      {
        name: "Play mode",
        picture: "game/play.webp",
        text: "While a game is in front, notifications wait and the screen stays awake. The rail says PLAY with the game's name, and lets go about two seconds after you leave it.",
      },
      {
        name: "Game settings",
        picture: "game/settings.webp",
        text: "Floating Steam dialogs, games on your fastest screen, variable refresh and tearing, in one list that says what is on and why. Everything it changes is given back when you leave.",
      },
      {
        name: "Quick controls",
        picture: "game/quick.webp",
        text: "Pop-ups and the Quick controls panel open beside the bell on your second screen, away from the game, with the library, game settings, apps, audio and Bluetooth one click away.",
      },
      {
        name: "Volume pop-up",
        picture: "game/osd.webp",
        text: "A small card shows the level for a moment whenever the volume or the microphone's mute changes, even over a full-screen game.",
      },
      {
        name: "Lock screen",
        text: "The race-car artwork at the top of this page was made for Game's lock screen. The clock and password field sit over it.",
      },
      {
        name: "Launcher",
        text: "A wide app launcher laid out as a grid you can drive from the keyboard, with a bright focus you can see from the couch.",
      },
      {
        name: "Power menu",
        text: "Lock, suspend, hibernate, log out, restart and shut down, in one shelf along the bottom of the screen.",
      },
    ],
    looks: [
      { name: "Night Circuit", picture: "game/look-night-circuit.webp" },
      { name: "Ultraviolet", picture: "game/look-ultraviolet.webp" },
      { name: "Arctic", picture: "game/look-arctic.webp" },
    ],
    needs: [
      ["Hyprland", "Built and tested on 0.57"],
      ["Screens", "One, two or three"],
      ["Status", "In testing. Heroic, Lutris and Bottles games are read from those launchers' published formats and still being tried on real installs."],
    ],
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
