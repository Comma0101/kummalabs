import { entryPath, indexPrice, statusLabel, type CatalogueEntry } from "@/lib/catalogue";
import { pictures } from "@/app/studio/works/pictures";
import type { IndexRow } from "./IndexList";

/** Catalogue entries as index rows, with their pictures and current price line. */
export function indexRows(list: CatalogueEntry[]): IndexRow[] {
  return list.map((entry) => ({
    slug: entry.slug,
    number: entry.number,
    name: entry.name,
    original: entry.original,
    line: entry.line,
    year: entry.year,
    color: entry.color,
    price: indexPrice(entry),
    // A lit dot for what can be bought or started today; a ring for a theme still in testing or a preview.
    live: statusLabel(entry).startsWith("●"),
    href: entryPath(entry.slug),
    image: pictures[entry.slug].image,
    alt: pictures[entry.slug].alt,
  }));
}
