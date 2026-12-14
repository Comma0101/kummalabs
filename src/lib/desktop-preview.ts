// A demonstration of the separate login. No product, price or payment URL belongs to this preview.
export const DESKTOP_PATH = "/works/kumma-desktop";

export const profiles = [
  {
    id: "cockpit",
    name: "Cockpit",
    task: "Daily workspace",
    line: "Jump between apps and workspaces, check reminders and control your music.",
    pitch: "Launch apps, switch workspaces and check reminders from the top bar. A second bar keeps music and system readings in view.",
    description: "The app launcher, four workspaces and the notification panel with a calendar reminder and a song.",
    full: "The launcher over the dial wallpaper, with two Waybars stacked on one display.",
    caption: "Launcher and notification panel with sample reminders. Both bars sit at the top on a single screen.",
    looks: [
      { id: "ice", name: "Ice", color: "#B6DCE8" },
      { id: "mocha", name: "Mocha", color: "#C6A7EE" },
      { id: "graphite", name: "Graphite", color: "#9BA4AA" },
    ],
  },
  {
    id: "game",
    name: "Game",
    task: "Performance Waybar",
    line: "Track GPU load and temperatures while Play mode holds notifications.",
    pitch: "Track GPU load, video memory and temperatures in Waybar. Open the graphs with a click. Play mode holds notifications while you play.",
    description: "Details of the performance bar and GPU graphs. PLAY appears beside the sample game Night Circuit.",
    full: "The game dock, performance bar and Instruments panel over the Night Circuit artwork.",
    caption: "Waybar and Instruments with sample readings over Game’s lock-screen artwork. Available readings depend on your hardware.",
    looks: [
      { id: "night-circuit", name: "Night Circuit", color: "#CDFF52" },
      { id: "ultraviolet", name: "Ultraviolet", color: "#C69DFF" },
      { id: "arctic", name: "Arctic", color: "#6DDCFA" },
    ],
  },
  {
    id: "shuimo",
    name: "Shuimo",
    task: "Writing & colour",
    line: "Pin a draft and switch between Rice Paper, Celadon and Night Ink.",
    pitch: "Pin a Markdown draft and reopen it in your own editor. Your draft stays on the desk as you switch between Rice Paper, Celadon and Night Ink.",
    description: "A pinned journal with Continue writing and a list of recent documents under an ink landscape.",
    full: "The writing desk with a sample journal pinned, the top bar and mountain wallpaper.",
    caption: "A pinned journal on the writing desk. In Kumma Desktop, choose the colour in the theme picker.",
    looks: [
      { id: "paper", name: "Rice Paper", color: "#F4F0E5" },
      { id: "celadon", name: "Celadon", color: "#ACD6C1" },
      { id: "night", name: "Night Ink", color: "#314753" },
    ],
  },
] as const;

export type DesktopProfile = (typeof profiles)[number];
export type DesktopLook = DesktopProfile["looks"][number];
export type DesktopSelection = { profile: DesktopProfile; look: DesktopLook };

export function selectDesktop(theme?: string | string[], look?: string | string[]): DesktopSelection {
  const profile = profiles.find((item) => item.id === theme) ?? profiles[0];
  const chosen = profile.looks.find((item) => item.id === look) ?? profile.looks[0];
  return { profile, look: chosen };
}

export function desktopHref(selection?: DesktopSelection) {
  if (!selection) return DESKTOP_PATH;
  return DESKTOP_PATH + "?theme=" + selection.profile.id + "&look=" + selection.look.id;
}
