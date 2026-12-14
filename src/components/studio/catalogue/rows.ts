import { entryPath, indexPrice, type CatalogueEntry } from "@/lib/catalogue";
import { buying, getProduct, orderDisplay, purchasePath } from "@/lib/studio-products";
import { pictures } from "@/app/studio/works/pictures";
import { selectDesktop } from "@/lib/desktop-preview";
import { shortPrice } from "../exhibit/EditionBuyLink";

/** Price, availability and the next step all come from the same validated offer. */
export function indexRows(list: CatalogueEntry[]) {
  return list.map((entry) => {
    const profile = entry.slug === "kota" ? undefined : selectDesktop(entry.slug).profile;
    const offer = entry.productSlug ? buying(getProduct(entry.productSlug)) : null;
    const terms = offer?.onSale
      ? {
          price: shortPrice(offer),
          ...orderDisplay(entry.name, offer),
          href: purchasePath(entry.productSlug ?? entry.slug),
        }
      : {
          price: offer ? "" : indexPrice(entry),
          status: offer?.label ?? "Early access",
          action: offer ? "" : "View plans",
          href: offer ? "" : entryPath(entry.slug) + "#plans",
        };

    return {
      slug: entry.slug,
      name: entry.name,
      original: entry.original,
      color: entry.color,
      task: profile?.task,
      line: profile?.line ?? "Take restaurant orders by phone in English and Mandarin.",
      href: entryPath(entry.slug),
      terms,
      ...pictures[entry.slug],
    };
  });
}
