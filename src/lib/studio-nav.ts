// The studio menu, shared by the header and the footer. Dependency-free so `node --test` can import it.

export const NAV = [
  { href: "/", label: "Index" },
  { href: "/shop", label: "Shop" },
  { href: "/studio", label: "Studio" },
  { href: "/notes", label: "Notes" },
] as const;

/** Which menu item a page belongs to, given its layout segments: the page itself, or a page under it. */
const SECTIONS: Record<string, string> = {
  works: "/",
  shop: "/shop",
  buy: "/shop",
  orders: "/shop",
  setup: "/shop",
  studio: "/studio",
  work: "/studio",
  notes: "/notes",
};

export function navCurrent(href: string, segments: readonly string[]): "page" | "location" | undefined {
  if (!segments.length) return href === "/" ? "page" : undefined;
  if (SECTIONS[segments[0]] !== href) return undefined;
  return segments.length === 1 && href === `/${segments[0]}` ? "page" : "location";
}
