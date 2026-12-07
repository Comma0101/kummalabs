import type { StaticImageData } from "next/image";
import writing from "@/assets/shuimo/desk-night-detail.webp";

/** Native captures from private fixture sessions, shared by the home and product directory. */
export const desktopCaptures = {
  shuimo: {
    image: writing,
    alt: "Shuimo’s Night Ink desk with a Chinese journal selected and the Open document and Keep on desk actions.",
    caption: "Night Ink · Sample journal",
  },
} satisfies Record<"shuimo", { image: StaticImageData; alt: string; caption: string }>;
