import type { Metadata } from "next";
import { GroupedIndex } from "@/components/studio/catalogue/GroupedIndex";
import { Showcase } from "@/components/studio/desktop/Showcase";
import { entries } from "@/lib/catalogue";
import { STUDIO_AUTHOR } from "@/lib/studio-site";

export const metadata: Metadata = {
  title: { absolute: `KummaLabs — Works by ${STUDIO_AUTHOR}` },
  alternates: { canonical: "/" },
};

export default function StudioHome() {
  return (
    <div className="studio-wrap">
      <Showcase mode="index" />
      <GroupedIndex list={entries} compact />
    </div>
  );
}
