// What the Shuimo page says about the product. Every statement was checked against the release's
// own guide, credits and test runs on RELEASE.checked. Re-check before changing one.
// No prices here: those live in the product's `sale` in studio-products.ts.

export const RELEASE = {
  version: "0.1.0-rc4",
  archive: "shuimo-0.1.0-rc4.tar.gz",
  sha256: "315414d7df423b992293692abe6a1020d720d07d2f00da2b5a773cf8ec48da35",
  checked: "2026-11-26",
  /** Automated tests in the product's repository; quoted because the whole suite passed on `checked`. */
  tests: 322,
  /** The Hyprland the release check runs it on, in a private session. */
  hyprland: "0.57.2",
};

/** Check the outer store download before unpacking the separately checksummed release. */
export const BUYER_DOWNLOAD = {
  filename: `shuimo-paid-pilot-${RELEASE.version}.zip`,
  sha256: "4ce80a8622f3d24c2b54d3a8aacd3bb31a75aec37ec46196d8c924ca6d1d2905",
};

/** The three looks that ship. Colours were read from screenshots of the running release. */
export const LOOKS = [
  {
    id: "paper",
    name: "Rice Paper",
    zh: "宣纸",
    says: "Warm paper and a vermilion seal.",
    ground: "#F4F0E5",
    panel: "#EAE5D6",
    ink: "#252C28",
    accent: "#913E33",
  },
  {
    id: "celadon",
    name: "Celadon",
    zh: "青瓷",
    says: "A pale green ground with a jade accent.",
    ground: "#E3EDE5",
    panel: "#D3E3D7",
    ink: "#163D37",
    accent: "#206452",
  },
  {
    id: "night",
    name: "Night Ink",
    zh: "夜墨",
    says: "Dark blue-black ink with a warm copper accent.",
    ground: "#172329",
    panel: "#233236",
    ink: "#EDE5D4",
    accent: "#E9AA83",
  },
] as const;

export type LookId = (typeof LOOKS)[number]["id"];

/** The eleven parts the setup can install, in the order it lists them. `uses` is the program a part styles. */
export const PARTS = [
  { id: "waybar", name: "The bar", uses: "Waybar", does: "Desk, colours, window title, workspaces, input method and clock. On a laptop it also has battery, brightness, Wi-Fi and Bluetooth." },
  { id: "rofi", name: "The launcher", uses: "Rofi", does: "Applications, commands, files and windows in one search." },
  { id: "swaync", name: "Notifications", uses: "SwayNotificationCenter", does: "The notification panel in the look." },
  { id: "hyprlock", name: "The lock screen", uses: "Hyprlock", does: "A lock screen in the look. It replaces your lock-screen configuration, and uninstalling gives yours back." },
  { id: "wlogout", name: "The power menu", uses: "wlogout", does: "Shuimo’s style for the session menu you already have." },
  { id: "hyprland", name: "The window look", uses: "Hyprland", does: "Border, spacing, square corners, shadow, a light dimming of unfocused windows, and motion, added as one marked block at the end of your hyprland.lua." },
  { id: "keys", name: "One shortcut", uses: "Hyprland", does: "One key opens a sheet of everything Shuimo can do. Your own shortcuts are never replaced." },
  { id: "apps", name: "Applications", uses: "the desktop’s light/dark preference", does: "Sets the light/dark preference with the look, so browsers and GTK 4 applications follow it." },
  { id: "kitty", name: "Terminal colours", uses: "Kitty", does: "Open terminals take the colours of the look. Your font, shortcuts and shell stay as they are." },
  { id: "alacritty", name: "Terminal colours", uses: "Alacritty", does: "The same for Alacritty, through one import added to your alacritty.toml." },
  { id: "fcitx5", name: "The input-method popup", uses: "Fcitx5", does: "The candidate box you look at while typing Chinese, drawn in the look." },
] as const;

/** The paintings that ship as wallpapers. Cleveland Museum of Art, Open Access (CC0). */
export const PAINTINGS = [
  { title: "Old Pine Tree", original: "畫松圖", painter: "Wen Zhengming", date: "late 1530s", accession: "1964.43" },
  { title: "Cloudy Mountains", original: "雲山圖", painter: "Mi Youren", date: "1130", accession: "1933.220" },
  { title: "Fish and Rocks", original: "魚石圖", painter: "Bada Shanren", date: "mid- to late 1600s", accession: "1953.247" },
  { title: "Dream Journey to Mt. Tiantai", original: "夢遊天台圖", painter: "Qian Du", date: "1814", accession: "1975.75" },
  { title: "Greeting the Spring", original: "迎春圖", painter: "Wu Bin", date: "1600", accession: "1959.45" },
  { title: "Spring Landscape", original: "春景圖", painter: "Kuncan", date: "1666", accession: "1966.367" },
  { title: "Squirrel on a Pine Branch", original: "松鼠圖", painter: "Song Tian", date: "1500s", accession: "2015.498" },
  { title: "Streams and Mountains without End", original: "溪山無盡", painter: "Artist not recorded", date: "1100–1150", accession: "1953.126" },
].map((p) => ({ ...p, url: `https://www.clevelandart.org/art/${p.accession}` }));

export const MUSEUM_TERMS = "https://www.clevelandart.org/open-access";

/** The versions it has been run against: the programs on the one machine it was built and tested on. */
export const TESTED_ON: [name: string, version: string][] = [
  ["Arch Linux", "rolling, November 2026"],
  ["Hyprland", "0.57.2"],
  ["Waybar", "0.16.0"],
  ["Rofi", "2.1.1"],
  ["SwayNotificationCenter", "0.12.6"],
  ["Hyprlock", "0.9.7"],
  ["wlogout", "1.2.2"],
  ["Kitty", "0.50.0"],
  ["Alacritty", "0.17.0"],
  ["Fcitx5", "5.1.23"],
  ["hyprpaper", "0.8.5"],
  ["awww", "0.12.1"],
];

/** What it does not do, or has not been shown to do. Stated before anyone pays. */
export const LIMITS = [
  "The window look and shortcut require Hyprland 0.57 or newer and a Lua configuration. On an older Hyprland the installer leaves these two parts out and lists the other compatible parts.",
  "GTK 3 applications keep a GTK theme you chose yourself, and Qt applications keep their Qt settings. Only the stock Adwaita theme is switched with the look.",
  "Day and night switching happens while the Shuimo bar is running. Nothing else runs in the background.",
  "A painting stays until your wallpaper program restarts. To keep it across logins, you point that program at the path Shuimo prints.",
  "Not confirmed on real hardware yet: the bar’s battery, brightness and Wi-Fi readings on a laptop, and machines that have only an NVIDIA graphics card.",
  "No colours for foot or Ghostty yet.",
];

// Excerpts of src/content/shuimo/setup-record.txt, one real run in a private Hyprland session.
// tests/studio-products.test.mjs checks every line against that file; a line of just "…" marks
// lines left out. To change an excerpt, record the run again and copy from the new file.
const lines = (...all: string[]) => all.join("\n");

export const RECORDED = {
  ask: lines(
    "$ python3 install.py",
    "Shuimo setup. Nothing is changed until you say yes, and uninstalling puts everything back.",
    "",
    "Will be installed:",
    "  waybar     The bar. Your Waybar configuration is replaced by Shuimo's.",
    "  rofi       The launcher. Your Rofi configuration is replaced by Shuimo's.",
    "…",
    "  hyprland   The window look: border, gaps, shadow and motion, through one marked block in hyprland.lua.",
    "  keys       One shortcut that opens the sheet of everything Shuimo can do.",
    "…",
    "Left out on this machine:",
    "  alacritty  Alacritty is not installed.",
    "",
    "The writing desk, the colour looks and the paintings are always installed.",
    "",
    "What changes:",
    "Create  /home/lin/.local/share/shuimo/current",
    "…",
    "Create  /home/lin/.config/kitty/shuimo-colors.conf",
    "Edit    /home/lin/.config/kitty/kitty.conf",
    "…",
    "Replace /home/lin/.config/waybar/config",
    "Replace /home/lin/.config/waybar/style.css",
    "…",
    "Create  /home/lin/.config/hypr/shuimo-look.lua",
    "Create  /home/lin/.config/hypr/shuimo-keys.lua",
    "Edit    /home/lin/.config/hypr/hyprland.lua",
    "…",
    "Set     the light/dark preference to prefer-light (now default). It follows the colour look; uninstalling gives your value back.",
    "Shortcut sheet: Super + /. Press it to see what Shuimo can do.",
    "…",
    "Install? [y/N] ",
    "Nothing was changed.",
  ),
  done: lines(
    "$ python3 install.py --yes",
    "…",
    "Applications now get: light/dark preference prefer-light, GTK theme Adwaita.",
    "Fcitx5 is running and shows the popup theme now.",
    "Installed Shuimo. Open /home/lin/.local/share/shuimo/current/tools/workspace-view or choose Shuimo Writing Desk.",
    "Desktop integrations take effect the next time their applications start.",
    "Restore with: python3 /home/lin/.local/share/shuimo/current/manage.py uninstall",
    "Original configurations are recorded in: /home/lin/.local/state/shuimo/install.json",
  ),
  undo: lines(
    "$ python3 install.py uninstall",
    "Restored the light/dark preference: not set, as before.",
    "Restored the GTK theme: not set, as before.",
    "Wallpaper: Your wallpaper program shows its own picture again.",
    "Restored pre-Shuimo desktop files.",
  ),
};
