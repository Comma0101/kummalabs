import type { StaticImageData } from "next/image";
import cockpit from "@/assets/works/cockpit.webp";
import gameLibrary from "@/assets/works/game-library.webp";
import shuimo from "@/assets/shuimo/desk-night.webp";
import kota from "@/assets/works/kota.webp";
import type { EntrySlug } from "@/lib/catalogue";

/**
 * The picture each work hangs on its wall and shows in the catalogue. All are captures from private
 * fixture sessions with made-up data, never a real desktop. KOTA's is its recorded test call as shown on its
 * wall; Cockpit's sets its bar in three looks, from the lab's look captures.
 */
export const pictures: Record<EntrySlug, { image: StaticImageData; alt: string }> = {
  kota: { image: kota, alt: "KOTA taking a test order in Mandarin: the caller asks for noodles or rice, KOTA offers two dishes with prices." },
  cockpit: { image: cockpit, alt: "Cockpit's top bar in its Ice, Mocha and Graphite looks: apps, workspace, clock, processor load, memory and network." },
  "game-library": { image: gameLibrary, alt: "The Game Library shelf with Night Circuit selected above a row of fictional installed games." },
  shuimo: { image: shuimo, alt: "Shuimo's Night Ink writing desk with a Chinese journal open beside its English translation." },
};
