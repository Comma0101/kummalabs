import type { StaticImageData } from "next/image";
import cockpit from "@/assets/works/cockpit.webp";
import game from "@/assets/works/game.webp";
import shuimo from "@/assets/shuimo/desk-night.webp";
import kota from "@/assets/works/kota.webp";
import cockpitGraphite from "@/assets/works/cockpit/look-graphite.webp";
import cockpitIce from "@/assets/works/cockpit/look-ice.webp";
import cockpitMocha from "@/assets/works/cockpit/look-mocha.webp";
import cockpitLock from "@/assets/works/cockpit/lock.webp";
import cockpitNotifications from "@/assets/works/cockpit/notifications.webp";
import cockpitOsd from "@/assets/works/cockpit/osd.webp";
import cockpitPower from "@/assets/works/cockpit/power.webp";
import gameArctic from "@/assets/works/game/look-arctic.webp";
import gameLibrary from "@/assets/works/game/library.webp";
import gameNightCircuit from "@/assets/works/game/look-night-circuit.webp";
import gameOsd from "@/assets/works/game/osd.webp";
import gamePlay from "@/assets/works/game/play.webp";
import gameQuick from "@/assets/works/game/quick.webp";
import gameSettings from "@/assets/works/game/settings.webp";
import gameUltraviolet from "@/assets/works/game/look-ultraviolet.webp";
import type { EntrySlug } from "@/lib/catalogue";

type Picture = { image: StaticImageData; alt: string };

/**
 * The picture each work hangs on its wall and shows in the catalogue. KOTA's is its recorded test call as shown
 * on its wall; Cockpit's sets its bar in three looks, from the lab's look captures; Game's is the artwork made for
 * its lock screen; Shuimo's is its writing desk with a sample journal.
 */
export const pictures: Record<EntrySlug, Picture> = {
  kota: { image: kota, alt: "KOTA taking a test order in Mandarin: the caller asks for noodles or rice, KOTA offers two dishes with prices." },
  cockpit: { image: cockpit, alt: "Cockpit's top bar in its Ice, Mocha and Graphite looks: apps, workspace, clock, processor load, memory and network." },
  game: { image: game, alt: "Game's lock-screen artwork: an acid-yellow endurance race car taking a wet, floodlit night turn." },
  shuimo: { image: shuimo, alt: "Shuimo's Night Ink writing desk with a Chinese journal open beside its English translation." },
};

/**
 * Captures of a desktop's parts and looks, keyed by their file under src/assets/works as the catalogue names
 * them. All come from the theme lab's private test sessions, with made-up games, readings and notifications.
 */
export const partPictures: Record<string, Picture> = {
  "game/look-night-circuit.webp": { image: gameNightCircuit, alt: "Game's dock and readings rail in Night Circuit: clock, game library, apps, workspaces, GPU and CPU load, memory and network." },
  "game/look-ultraviolet.webp": { image: gameUltraviolet, alt: "The same two bars in the Ultraviolet look, with violet selection." },
  "game/look-arctic.webp": { image: gameArctic, alt: "The same two bars in the Arctic look, with cyan selection." },
  "game/library.webp": { image: gameLibrary, alt: "The game library open on a made-up Steam game, with its cover, play time and a Play button." },
  "game/play.webp": { image: gamePlay, alt: "The rail in play mode: PLAY with the game's name, a crossed-out bell holding one notification, and the Library button." },
  "game/settings.webp": { image: gameSettings, alt: "The Game settings list: floating Steam dialogs on, games on the fastest monitor on, variable refresh off, direct scanout held off, tearing off, each with its reason." },
  "game/quick.webp": { image: gameQuick, alt: "The Quick controls panel: game library, game settings, applications, audio mixer, microphone, Bluetooth and session buttons, do-not-disturb and one sample notification." },
  "game/osd.webp": { image: gameOsd, alt: "The volume pop-up at 42 percent in Night Circuit's citron." },
  "cockpit/look-ice.webp": { image: cockpitIce, alt: "Cockpit's main and companion bars in the Ice look: apps, workspace, clock, processor load, memory, network and controls." },
  "cockpit/look-mocha.webp": { image: cockpitMocha, alt: "The same two bars in the Mocha look." },
  "cockpit/look-graphite.webp": { image: cockpitGraphite, alt: "The same two bars in the Graphite look." },
  "cockpit/notifications.webp": { image: cockpitNotifications, alt: "Cockpit's notification panel with one sample notification, do-not-disturb, and power, lock, log out, mute and Bluetooth buttons." },
  "cockpit/osd.webp": { image: cockpitOsd, alt: "The volume pop-up at 42 percent in the Ice look." },
  "cockpit/lock.webp": { image: cockpitLock, alt: "Cockpit's lock screen: the date above a large clock." },
  "cockpit/power.webp": { image: cockpitPower, alt: "Cockpit's power menu: lock, suspend and hibernate beside log out, reboot and shut down." },
};
