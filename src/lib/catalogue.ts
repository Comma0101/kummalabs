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
  /** A capture under src/assets, when there is one worth showing. */
  picture?: string;
  /** A bar strip that spans the whole row. */
  wide?: boolean;
};

/** One colour look of a theme, shown in that look. */
export type Look = { name: string; picture: string };

/** The one thing a theme is known for, spelled out below its looks: steps in order, or a table. */
export type Feature = {
  id: string;
  kicker: string;
  /** The heading, then its italic close. */
  title: string;
  italic: string;
  lead: string;
  steps?: Array<[when: string, what: string]>;
  table?: { head: string[]; rows: string[][] };
  /** A capture under src/assets. */
  picture?: string;
};

/** What every Hyprland theme is called on its label card; the catalogue groups the themes by it. */
export const THEME_KIND = "Theme for Hyprland";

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
  /** Every part of a theme, in the order its page shows them. */
  parts?: Part[];
  /** One sentence after the parts' lead, when a theme's parts are chosen at setup. */
  partsNote?: string;
  looks?: Look[];
  feature?: Feature;
  /** What a theme needs and where it stands, as label and value. */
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
    line: "An instrument-panel theme for Hyprland",
    kind: THEME_KIND,
    year: 2026,
    color: "#55C7FF",
    status: "on-sale",
    productSlug: "cockpit",
    // Each spec is exercised by a check in the lab's trials/cockpit-build (screens, cells, looks, osd, notices).
    specs: [
      ["Readings", "Processor load, memory, network"],
      ["Screens", "One bar on each of two screens"],
      ["Looks", "Ice · Mocha · Graphite"],
      ["Release", "In testing"],
    ],
    quote: "Keep apps and workspaces on your main screen, with music and system readings on the other.",
    caption: "Cockpit in Ice · launcher and sample reminders",
    // Every part is described in the lab's trials/cockpit-build/profile/RESEARCH.md and tried by its checks.
    parts: [
      {
        name: "Bars",
        picture: "works/cockpit/look-ice.webp",
        wide: true,
        text: "Launch apps and switch workspaces on the main bar. Music and system readings live on the second bar. Both sit at the top, together on one display or one on each of two displays.",
      },
      {
        name: "Readings",
        text: "Processor and graphics temperature, coolant, fan speed, memory and drives. Colour only carries meaning: a reading turns amber at caution and coral at a warning.",
      },
      {
        name: "Now playing",
        text: "The companion bar shows the artist and track. Click for the previous track, middle-click to pause or resume, and right-click to skip ahead.",
      },
      {
        name: "Notifications",
        picture: "works/cockpit/notifications.webp",
        text: "Pop-ups appear on your second screen. The panel, with do-not-disturb and quick power and sound buttons, opens on the main one.",
      },
      {
        name: "Volume pop-up",
        picture: "works/cockpit/osd.webp",
        text: "A small card shows the level for a moment whenever the volume or the microphone's mute changes.",
      },
      {
        name: "Lock screen",
        picture: "works/cockpit/lock.webp",
        text: "A quiet lock screen with the date and a large clock above the password field.",
      },
      {
        name: "Power menu",
        picture: "works/cockpit/power.webp",
        text: "Lock, suspend and hibernate beside log out, restart and shut down, in two short columns.",
      },
      {
        name: "Key sheet",
        text: "Every shortcut your desktop has right now, read from Hyprland itself. Type to search them.",
      },
      {
        name: "Launcher",
        picture: "desktop/full/cockpit-ice.webp",
        text: "Open Apps to search for a program or switch to Files, Run or Windows.",
      },
    ],
    looks: [
      { name: "Ice", picture: "works/cockpit/look-ice.webp" },
      { name: "Mocha", picture: "works/cockpit/look-mocha.webp" },
      { name: "Graphite", picture: "works/cockpit/look-graphite.webp" },
    ],
    // From the lab's trials/cockpit-build/profile/RESEARCH.md, "Readings".
    feature: {
      id: "readings",
      kicker: "Readings",
      title: "Colour only",
      italic: "when it matters.",
      lead: "The companion bar reads the machine's own sensors and writes nothing. Each reading keeps its own pace, from every two seconds for the processor to every thirty for the drives. It stays quiet until it crosses a line, then turns amber, then coral. A reading whose part is missing, such as a liquid cooler, is hidden.",
      table: {
        head: ["Reading", "Quiet", "Caution", "Warning"],
        rows: [
          ["CPU", "Below 70 °C", "From 70 °C", "From 85 °C"],
          ["GPU", "Below 70 °C", "From 70 °C", "From 80 °C"],
          ["LIQ", "Below 42 °C", "From 42 °C", "From 50 °C"],
          ["FAN", "600 rpm and up", "Below 600 rpm", "Below 300 rpm"],
          ["RAM", "Below 60 %", "From 60 %", "From 95 %"],
          ["SSD", "More than 10 °C below its limit", "Within 10 °C of its limit", "At its limit"],
        ],
      },
    },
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
    line: "A gaming theme for Hyprland",
    kind: THEME_KIND,
    year: 2026,
    color: "#FF4FA3",
    status: "on-sale",
    productSlug: "game",
    // Each spec and part is exercised by a check in the lab's trials/game-build (shelf, launchers, cycle, rules,
    // notices, osd, looks, screens) and described in its profile/RESEARCH.md.
    specs: [
      ["Play mode", "Notifications wait, the screen stays awake"],
      ["Library", "Steam, Heroic, Lutris and Bottles"],
      ["Looks", "Night Circuit · Ultraviolet · Arctic"],
      ["Release", "In testing"],
    ],
    quote: "Watch GPU load, video memory and temperatures while Play mode holds notifications.",
    caption: "Night Circuit · performance bar with sample readings",
    parts: [
      {
        name: "Bars",
        picture: "works/game/look-night-circuit.webp",
        wide: true,
        text: "The dock puts the library on your fastest screen. Check GPU and CPU load, memory and temperatures in the top bar. Click GPU for graphs. On two screens, the readings move to the second display.",
      },
      {
        name: "Game library",
        picture: "works/game/library.webp",
        text: "Your installed games on one shelf, with their cover art. It opens on the game you played last; type to find one and press Enter to play.",
      },
      {
        name: "Play mode",
        picture: "works/game/play.webp",
        text: "While a game is in front, notifications wait and the screen stays awake. The rail says PLAY with the game's name, and lets go about two seconds after you leave it.",
      },
      {
        name: "Game settings",
        picture: "works/game/settings.webp",
        text: "Floating Steam dialogs, games on your fastest screen, variable refresh and tearing, in one list that says what is on and why. Everything it changes is given back when you leave.",
      },
      {
        name: "Quick controls",
        picture: "works/game/quick.webp",
        text: "Pop-ups and the Quick controls panel open beside the bell on your second screen, away from the game, with the library, game settings, apps, audio and Bluetooth one click away.",
      },
      {
        name: "Volume pop-up",
        picture: "works/game/osd.webp",
        text: "A small card shows the level for a moment whenever the volume or the microphone's mute changes, even over a full-screen game.",
      },
      {
        name: "Lock screen",
        picture: "works/game.webp",
        text: "The date, clock and password field sit over the Night Circuit artwork on the lock screen.",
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
      { name: "Night Circuit", picture: "works/game/look-night-circuit.webp" },
      { name: "Ultraviolet", picture: "works/game/look-ultraviolet.webp" },
      { name: "Arctic", picture: "works/game/look-arctic.webp" },
    ],
    // From the lab's trials/game-build/profile/RESEARCH.md, "Play mode" and "Rules and careful defaults".
    feature: {
      id: "play",
      kicker: "Play mode",
      title: "Press play,",
      italic: "the desk goes quiet.",
      lead: "Play mode starts by itself when a game comes to the front. It changes nothing of yours: your do-not-disturb switch and your Hyprland files stay as you left them.",
      steps: [
        ["A game comes to the front", "Notifications wait in the notification centre and the screen stays awake. The rail says PLAY with the game's name, and the bell is crossed out."],
        ["While you play", "Steam's dialogs float, games open on your fastest screen, and direct scanout is held off, since it blacks out games on Hyprland 0.55 and later. Variable refresh and tearing are yours to switch."],
        ["About two seconds after", "When the game leaves the front, everything is let go. Each setting gets back the value it had, unless you changed it since."],
      ],
      picture: "works/game/play.webp",
    },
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
    line: "A writing theme for Hyprland",
    kind: THEME_KIND,
    year: 2026,
    color: "#7FD6B8",
    status: "on-sale",
    specs: [
      ["Drafts", "Pin one, return to it tomorrow"],
      ["Restore", "One command puts your setup back"],
      ["Looks", LOOKS.map((look) => look.name).join(" · ")],
      ["Release", RELEASE.version],
    ],
    quote: "Reopen a pinned draft in your editor and choose Rice Paper, Celadon or Night Ink.",
    caption: "One pinned journal · three colour palettes",
    // The desk, then the parts its setup installs (PARTS in studio-shuimo.ts), then the paintings.
    parts: [
      {
        name: "Writing desk",
        picture: "shuimo/continue-writing.png",
        text: "New draft makes a Markdown file and opens it in your editor. Keep it on the desk to come back to it tomorrow, and search recent manuscripts in English or Chinese.",
      },
      {
        name: "Bar",
        text: "The desk, colours, window title, workspaces, input method and clock. On a laptop it adds battery, brightness, Wi-Fi and Bluetooth.",
      },
      {
        name: "Launcher",
        picture: "shuimo/launcher-night.webp",
        text: "Applications, commands, files and windows in one search.",
      },
      { name: "Notifications", text: "The notification panel, drawn in the look." },
      {
        name: "Lock screen",
        text: "A lock screen in the look. It replaces your lock-screen configuration, and uninstalling gives yours back.",
      },
      { name: "Power menu", text: "Shuimo's style for the session menu you already have." },
      {
        name: "Window look",
        text: "Border, spacing, square corners, shadow, a light dimming of unfocused windows, and motion, added as one marked block at the end of your hyprland.lua.",
      },
      {
        name: "Key sheet",
        picture: "shuimo/sheet-paper.webp",
        text: "One key opens a sheet of everything Shuimo can do. Your own shortcuts are never replaced.",
      },
      {
        name: "Light and dark",
        picture: "shuimo/colour-editor.webp",
        text: "Choose a base palette and save your own accent colour. Browsers and GTK 4 apps that follow the desktop preference switch between light and dark with the look.",
      },
      {
        name: "Terminal colours",
        text: "Kitty and Alacritty take the colours of the look. Your font, shortcuts and shell stay as they are.",
      },
      {
        name: "Input popup",
        picture: "shuimo/popup-paper.png",
        text: "The Fcitx5 candidate box you look at while typing Chinese, drawn in the look.",
      },
      {
        name: "Wallpapers",
        picture: "shuimo/painting-night.webp",
        text: "Eight Chinese ink paintings from the Cleveland Museum of Art, free to use, each hung whole on a mount in the colour of your desk.",
      },
    ],
    partsNote: "Setup lists each part with the files it would change and waits for you to confirm, so you take only the parts you want.",
    looks: LOOKS.map((look) => ({ name: look.name, picture: `shuimo/desk-${look.id}.webp` })),
    needs: [
      ["Hyprland", "0.57 or newer with a Lua configuration for every part. On an older Hyprland, setup leaves out the window look and the shortcut."],
      ["Screens", "Tested with two"],
      ["Status", `Paid pilot, release ${RELEASE.version}. Tested on Arch Linux with Hyprland ${RELEASE.hyprland}. Laptop readings and machines with only an NVIDIA graphics card still need a hardware test.`],
    ],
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

/** Everything that can be bought or started today: the plans and the themes. */
export function shopEntries(): CatalogueEntry[] {
  return entries.filter((e) => e.status === "on-sale" || e.status === "plans");
}

export function themeEntries(): CatalogueEntry[] {
  return entries.filter((e) => e.kind === THEME_KIND);
}

/** Where a work stands, on its label card. A theme in testing takes requests; its payment link follows the release. */
export function statusLabel(entry: CatalogueEntry): string {
  if (entry.status === "plans") return "● Plans";
  if (entry.status === "preview" || !entry.productSlug) return "○ Preview";
  return getProduct(entry.productSlug).ready ? "● On sale" : "◐ In testing";
}

export function indexPrice(entry: CatalogueEntry): string {
  if (entry.status === "plans" && entry.plans?.length) {
    return `From $${Math.min(...entry.plans.map((p) => p.amount))}/mo`;
  }
  if (entry.status === "on-sale" && entry.productSlug) {
    const offer = buying(getProduct(entry.productSlug));
    if (!offer.onSale) return offer.label;
    return `$${offer.amount} · ${offer.ready ? "Buy" : "In testing"}`;
  }
  return "Preview";
}

export type CatalogueGroup = { id: string; title: string; note: string; entries: CatalogueEntry[] };

/** The index in two groups, in catalogue order: KOTA's voice line, then the Hyprland themes. */
export function catalogueGroups(list: CatalogueEntry[]): CatalogueGroup[] {
  const themes = list.filter((e) => e.kind === THEME_KIND);
  const refundDays = themes[0]?.productSlug ? getProduct(themes[0].productSlug).sale?.refundDays : undefined;
  return [
    { id: "voice", title: "Voice line", note: "For restaurants · monthly plans", entries: list.filter((e) => e.kind !== THEME_KIND) },
    { id: "themes", title: "Hyprland themes", note: `Paid once${refundDays ? ` · ${refundDays}-day refund` : ""}`, entries: themes },
  ].filter((group) => group.entries.length > 0);
}
