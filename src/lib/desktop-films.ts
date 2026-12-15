import type { DesktopProfile } from "./desktop-preview";

export type FilmId = DesktopProfile["id"] | "shuimo-zh" | "install" | "overview";

export const films = {
  cockpit: { label: "Cockpit", title: "Cockpit on two displays", file: "cockpit-en" },
  game: { label: "Game", title: "Game library and Play mode", file: "game-en" },
  shuimo: { label: "Shuimo", title: "Writing in Shuimo", file: "shuimo-en" },
  "shuimo-zh": { label: "水墨 · 中文", title: "水墨书案 · 中英文写作", file: "shuimo-zh" },
  install: { label: "Shuimo setup", title: "Install and restore the Shuimo desk", file: "install-en" },
  overview: { label: "Overview · 6s", title: "All three themes", file: "switch" },
} as const satisfies Record<FilmId, { label: string; title: string; file: string }>;

export const filmOrder = Object.keys(films) as FilmId[];

export function filmSource(id: FilmId) {
  const base = id === "overview" ? "/desktop/switch" : "/guides/demos/" + films[id].file;
  return {
    url: base + ".mp4",
    poster: id === "overview" ? undefined : base + ".jpg",
    track: id === "overview" ? undefined : base + ".vtt",
    lang: id === "shuimo-zh" ? "zh-Hans" : "en",
    time: id === "overview" ? "0:06" : "1:00",
  };
}
