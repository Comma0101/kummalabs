import type { StaticImageData } from "next/image";
import cockpit from "@/assets/desktop/cockpit-ice.webp";
import game from "@/assets/desktop/game-night-circuit.webp";
import shuimo from "@/assets/shuimo/writing-looks.webp";
import nightDesk from "@/assets/shuimo/desk-night.webp";
import pinnedNight from "@/assets/shuimo/pinned-night.webp";
import colourEditor from "@/assets/shuimo/colour-editor.webp";
import cockpitToday from "@/assets/works/cockpit/today.webp";
import cockpitLauncher from "@/assets/desktop/full/cockpit-ice.webp";
import gameDesktop from "@/assets/desktop/full/game-night-circuit.webp";
import raceArt from "@/assets/works/game.webp";
import gpuGraphs from "@/assets/works/game/graphs.webp";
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
import shuimoDesk from "@/assets/shuimo/continue-writing.png";
import shuimoCeladon from "@/assets/shuimo/desk-celadon.webp";
import shuimoPaper from "@/assets/shuimo/desk-paper.webp";
import shuimoLauncher from "@/assets/shuimo/launcher-night.webp";
import shuimoPainting from "@/assets/shuimo/painting-night.webp";
import shuimoPopup from "@/assets/shuimo/popup-paper.png";
import shuimoSheet from "@/assets/shuimo/sheet-paper.webp";
import type { EntrySlug } from "@/lib/catalogue";

type Picture = { image: StaticImageData; alt: string };

// The catalogue, detail page, order form and social share use the same lead picture.
// The theme covers arrange enlarged details from the native interfaces for legibility on smaller screens.
export const pictures: Record<EntrySlug, Picture> = {
  kota: { image: kota, alt: "KOTA taking a test order in Mandarin: the caller asks for noodles or rice, KOTA offers two dishes with prices." },
  cockpit: { image: cockpit, alt: "Cockpit in Ice. The launcher sits beside a calendar reminder and a music notification, with four workspaces above." },
  game: { image: game, alt: "Game’s performance Waybar, PLAY indicator and GPU graphs with sample readings over Night Circuit racing artwork." },
  shuimo: { image: shuimo, alt: "A pinned journal and Continue writing in three views of Shuimo’s desk, from Rice Paper through Celadon to Night Ink." },
};

/**
 * Captures of a theme's parts and looks, keyed by their file under src/assets as the catalogue names them.
 * Cockpit's and Game's come from the theme lab's private test sessions, with made-up games, readings and
 * notifications; Shuimo's are native captures of its release with sample documents.
 */
export const partPictures: Record<string, Picture> = {
  "works/cockpit/today.webp": { image: cockpitToday, alt: "Cockpit’s music controls and pop-ups with a sample track and calendar reminder." },
  "desktop/full/cockpit-ice.webp": { image: cockpitLauncher, alt: "The application launcher, four workspaces and both Cockpit bars on one display." },
  "works/game.webp": { image: raceArt, alt: "The Night Circuit lock-screen artwork, a yellow car taking a wet corner under floodlights." },
  "works/game/graphs.webp": { image: gpuGraphs, alt: "Sample GPU graphs for graphics load, video memory and temperature in the Instruments panel." },
  "desktop/full/game-night-circuit.webp": { image: gameDesktop, alt: "The full Game layout with both bars, sample readings and Instruments over the Night Circuit lock-screen artwork." },
  "shuimo/pinned-night.webp": { image: pinnedNight, alt: "A journal and translation open behind Shuimo’s Night Ink desk. Continue writing reopens the pinned draft." },
  "shuimo/colour-editor.webp": { image: colourEditor, alt: "Shuimo’s colour editor showing the base palette, accent picker, preview and Save and apply button." },
  "works/game/look-night-circuit.webp": { image: gameNightCircuit, alt: "Game's dock and readings rail in Night Circuit: clock, game library, apps, workspaces, GPU and CPU load, memory and network." },
  "works/game/look-ultraviolet.webp": { image: gameUltraviolet, alt: "The same two bars in the Ultraviolet look, with violet selection." },
  "works/game/look-arctic.webp": { image: gameArctic, alt: "The same two bars in the Arctic look, with cyan selection." },
  "works/game/library.webp": { image: gameLibrary, alt: "The game library open on a made-up Steam game, with its cover, play time and a Play button." },
  "works/game/play.webp": { image: gamePlay, alt: "The rail in play mode: PLAY with the game's name, a crossed-out bell holding one notification, and the Library button." },
  "works/game/settings.webp": { image: gameSettings, alt: "The Game settings list: floating Steam dialogs on, games on the fastest monitor on, variable refresh off, direct scanout held off, tearing off, each with its reason." },
  "works/game/quick.webp": { image: gameQuick, alt: "The Quick controls panel: game library, game settings, applications, audio mixer, microphone, Bluetooth and session buttons, do-not-disturb and one sample notification." },
  "works/game/osd.webp": { image: gameOsd, alt: "The volume pop-up at 42 percent in Night Circuit's citron." },
  "works/cockpit/look-ice.webp": { image: cockpitIce, alt: "Cockpit's main and companion bars in the Ice look: apps, workspace, clock, processor load, memory, network and controls." },
  "works/cockpit/look-mocha.webp": { image: cockpitMocha, alt: "The same two bars in the Mocha look." },
  "works/cockpit/look-graphite.webp": { image: cockpitGraphite, alt: "The same two bars in the Graphite look." },
  "works/cockpit/notifications.webp": { image: cockpitNotifications, alt: "Cockpit's notification panel with one sample notification, do-not-disturb, and power, lock, log out, mute and Bluetooth buttons." },
  "works/cockpit/osd.webp": { image: cockpitOsd, alt: "The volume pop-up at 42 percent in the Ice look." },
  "works/cockpit/lock.webp": { image: cockpitLock, alt: "Cockpit's lock screen: the date above a large clock." },
  "works/cockpit/power.webp": { image: cockpitPower, alt: "Cockpit's power menu: lock, suspend and hibernate beside log out, reboot and shut down." },
  "shuimo/continue-writing.png": { image: shuimoDesk, alt: "A pinned bilingual journal on the Rice Paper desk with Continue writing under its title." },
  "shuimo/launcher-night.webp": { image: shuimoLauncher, alt: "The Night Ink launcher with a short list of sample applications." },
  "shuimo/sheet-paper.webp": { image: shuimoSheet, alt: "The key sheet with Shuimo’s keyboard commands in Rice Paper." },
  "shuimo/popup-paper.png": { image: shuimoPopup, alt: "The Rime candidate list showing 水墨 as the first result for shui mo." },
  "shuimo/painting-night.webp": { image: shuimoPainting, alt: "Old Pine Tree mounted in Night Ink on Shuimo’s desktop." },
  "shuimo/desk-paper.webp": { image: shuimoPaper, alt: "The Shuimo writing desk in Rice Paper." },
  "shuimo/desk-celadon.webp": { image: shuimoCeladon, alt: "The Shuimo writing desk in Celadon." },
  "shuimo/desk-night.webp": { image: nightDesk, alt: "The Shuimo writing desk in Night Ink." },
};
