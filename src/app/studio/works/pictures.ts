import type { StaticImageData } from "next/image";
import cockpit from "@/assets/desktops/trading-bar.webp";
import gameLibrary from "@/assets/desktops/gaming-shelf.webp";
import shuimo from "@/assets/shuimo/desk-night.webp";
import kota from "@/app/studio/work/kota-record.webp";
import type { EntrySlug } from "@/lib/catalogue";

/**
 * The picture each work hangs on its wall and shows in the catalogue. All are captures from private
 * fixture sessions with made-up data, never a real desktop. Cockpit and KOTA carry stand-ins until
 * their own pictures are made (Cockpit from the lab, KOTA from its test transcript).
 */
export const pictures: Record<EntrySlug, { image: StaticImageData; alt: string }> = {
  kota: { image: kota, alt: "KOTA's case study page: turning restaurant phone calls into confirmed, structured orders." },
  cockpit: { image: cockpit, alt: "A Hyprland top bar showing the time and a warning that single-core load is at its limit." },
  "game-library": { image: gameLibrary, alt: "The Game Library shelf with Night Circuit selected above a row of fictional installed games." },
  shuimo: { image: shuimo, alt: "Shuimo's Night Ink writing desk with a Chinese journal open beside its English translation." },
};
