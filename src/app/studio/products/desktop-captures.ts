import type { StaticImageData } from "next/image";
import gaming from "@/assets/desktops/gaming-shelf.webp";
import trading from "@/assets/desktops/trading-instruments.webp";
import writing from "@/assets/shuimo/desk-night-detail.webp";
import type { DesktopEdition } from "@/lib/studio-products";

/** Native captures from private fixture sessions, shared by the home and product directory. */
export const desktopCaptures = {
  shuimo: {
    image: writing,
    alt: "Shuimo’s Night Ink desk with a Chinese journal selected and the Open document and Keep on desk actions.",
    caption: "Night Ink · Sample journal",
  },
  gaming: {
    image: gaming,
    alt: "The Game library with Night Circuit selected above a row of fictional installed games.",
    caption: "Game shelf · Fictional library",
  },
  trading: {
    image: trading,
    alt: "The native Trading instruments panel showing single-core load and clock speed from a hardware replay.",
    caption: "Instrument panel detail · Synthetic hardware replay",
  },
} satisfies Record<DesktopEdition["slug"], { image: StaticImageData; alt: string; caption: string }>;
