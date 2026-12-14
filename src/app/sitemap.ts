import type { MetadataRoute } from "next";
import { entries, entryPath } from "@/lib/catalogue";
import { DESKTOP_PATH } from "@/lib/desktop-preview";
import { STUDIO_URL } from "@/lib/studio-site";
import { notePath, notes } from "@/lib/studio-notes";
import { buying, products, purchasePath } from "@/lib/studio-products";

// Studio pages only; served on kummalabs.com. The catalogue drives the works; KOTA's own site has its own sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${STUDIO_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${STUDIO_URL}/shop`, changeFrequency: "weekly", priority: 0.9 },
    { url: STUDIO_URL + DESKTOP_PATH, changeFrequency: "weekly", priority: 0.9 },
    ...entries.map((entry) => ({
      url: `${STUDIO_URL}${entryPath(entry.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...products.filter((product) => buying(product).onSale).map((product) => ({
      url: `${STUDIO_URL}${purchasePath(product.slug)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${STUDIO_URL}/setup`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/orders`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${STUDIO_URL}/studio`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${STUDIO_URL}/studio/integration`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/studio/agent-audit`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/studio/document-extraction`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/studio/retell`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/work`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/work/kota`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${STUDIO_URL}/work/menu-validation`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${STUDIO_URL}/work/sample-diagnostic`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${STUDIO_URL}/notes`, changeFrequency: "weekly", priority: 0.7 },
    ...notes.map((n) => ({
      url: `${STUDIO_URL}${notePath(n.slug)}`,
      lastModified: n.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
