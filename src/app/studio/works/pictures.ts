import type { StaticImageData } from "next/image";
import cockpit from "@/assets/desktops/trading-bar.webp";
import gameLibrary from "@/assets/desktops/gaming-shelf.webp";
import shuimo from "@/assets/shuimo/desk-night.webp";
import kota from "@/assets/works/kota.webp";
import type { EntrySlug } from "@/lib/catalogue";

/**
 * The picture each work hangs on its wall and shows in the catalogue. All are captures from private
 * fixture sessions with made-up data, never a real desktop. KOTA's is its recorded test call as shown on its
 * wall. Cockpit carries a stand-in until its own picture is made in the lab.
 */
export const pictures: Record<EntrySlug, { image: StaticImageData; alt: string }> = {
  kota: { image: kota, alt: "KOTA taking a test order in Mandarin: the caller asks for noodles or rice, KOTA offers two dishes with prices." },
  cockpit: { image: cockpit, alt: "A Hyprland top bar showing the time and a warning that single-core load is at its limit." },
  "game-library": { image: gameLibrary, alt: "The Game Library shelf with Night Circuit selected above a row of fictional installed games." },
  shuimo: { image: shuimo, alt: "Shuimo's Night Ink writing desk with a Chinese journal open beside its English translation." },
};
