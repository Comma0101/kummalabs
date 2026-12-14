import type { Metadata } from "next";
import { GroupedIndex } from "@/components/studio/catalogue/GroupedIndex";
import { Showcase } from "@/components/studio/desktop/Showcase";
import { shopEntries } from "@/lib/catalogue";
import share from "@/assets/desktop/share.png";

const images = [{ url: share.src, width: share.width, height: share.height, alt: "Kumma Desktop previews for everyday work, gaming and writing" }];

export const metadata: Metadata = {
  title: "Shop",
  description: "Preview Kumma Desktop, compare individual Hyprland themes and check availability. Explore KOTA plans for restaurants.",
  alternates: { canonical: "/shop" },
  openGraph: { type: "website", siteName: "KummaLabs", url: "/shop", images },
  twitter: { card: "summary_large_image", images },
};

export default function Shop() {
  return (
    <div className="studio-wrap">
      <h1 id="shop-title" className="sr-only">Shop</h1>
      <Showcase mode="shop" />
      <GroupedIndex list={shopEntries()} />
    </div>
  );
}
