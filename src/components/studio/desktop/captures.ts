import type { StaticImageData } from "next/image";
import type { DesktopLook, DesktopSelection } from "@/lib/desktop-preview";
import collection from "@/assets/desktop/collection.webp";
import ice from "@/assets/desktop/cockpit-ice.webp";
import mocha from "@/assets/desktop/cockpit-mocha.webp";
import graphite from "@/assets/desktop/cockpit-graphite.webp";
import nightCircuit from "@/assets/desktop/game-night-circuit.webp";
import ultraviolet from "@/assets/desktop/game-ultraviolet.webp";
import arctic from "@/assets/desktop/game-arctic.webp";
import paper from "@/assets/desktop/shuimo-paper.webp";
import celadon from "@/assets/desktop/shuimo-celadon.webp";
import night from "@/assets/desktop/shuimo-night.webp";

import iceFull from "@/assets/desktop/full/cockpit-ice.webp";
import mochaFull from "@/assets/desktop/full/cockpit-mocha.webp";
import graphiteFull from "@/assets/desktop/full/cockpit-graphite.webp";
import nightCircuitFull from "@/assets/desktop/full/game-night-circuit.webp";
import ultravioletFull from "@/assets/desktop/full/game-ultraviolet.webp";
import arcticFull from "@/assets/desktop/full/game-arctic.webp";
import paperFull from "@/assets/desktop/full/shuimo-paper.webp";
import celadonFull from "@/assets/desktop/full/shuimo-celadon.webp";
import nightFull from "@/assets/desktop/full/shuimo-night.webp";

// Detail views are arrangements of native captures. Each look also has an uncropped screen for scale.
const captures: Record<DesktopLook["id"], { image: StaticImageData; full: StaticImageData }> = {
  ice: { image: ice, full: iceFull },
  mocha: { image: mocha, full: mochaFull },
  graphite: { image: graphite, full: graphiteFull },
  "night-circuit": { image: nightCircuit, full: nightCircuitFull },
  ultraviolet: { image: ultraviolet, full: ultravioletFull },
  arctic: { image: arctic, full: arcticFull },
  paper: { image: paper, full: paperFull },
  celadon: { image: celadon, full: celadonFull },
  night: { image: night, full: nightFull },
};

export function desktopPicture(selection?: DesktopSelection) {
  if (!selection) return {
    image: collection,
    alt: "Cockpit’s launcher, Game’s performance bar and Shuimo’s pinned journal side by side.",
    caption: "Details from three Hyprland lab sessions with sample data.",
  };

  const { look, profile } = selection;
  const { image, full } = captures[look.id];
  const title = `${profile.name} in ${look.name}. `;
  return {
    image,
    alt: title + profile.description,
    caption: profile.caption,
    desktop: {
      image: full,
      alt: title + profile.full,
      caption: profile.full + " Single display with sample data.",
    },
  };
}
