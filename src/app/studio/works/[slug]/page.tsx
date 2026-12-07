import type { Metadata } from "next";
import { shortPrice } from "@/components/studio/exhibit/EditionBuyLink";
import { Exhibit, Section } from "@/components/studio/exhibit/Exhibit";
import { InterestForm } from "@/components/studio/InterestForm";
import { KotaSections } from "@/components/studio/exhibit/KotaSections";
import { ShuimoFeature, ShuimoJsonLd, ShuimoLooks, ShuimoSetup } from "@/components/studio/exhibit/ShuimoSections";
import { ThemeSections } from "@/components/studio/exhibit/ThemeSections";
import { Transcript } from "@/components/studio/exhibit/Transcript";
import { testCalls } from "@/content/kota/test-order";
import type { ExhibitAction } from "@/components/studio/exhibit/LabelCard";
import { entries, entryPath, getEntry, type CatalogueEntry } from "@/lib/catalogue";
import { buying, getProduct } from "@/lib/studio-products";
import { pictures } from "../pictures";

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const entry = getEntry((await params).slug);
  const title = `${entry.name}${entry.original ? ` ${entry.original}` : ""} · ${entry.kind}`;
  const description = `${entry.line}. ${entry.quote}`;
  const { image, alt } = pictures[entry.slug];
  // A page-level openGraph replaces the layout's whole object, so it repeats type and site name.
  const share = { url: image.src, width: image.width, height: image.height, alt };
  return {
    title,
    description,
    alternates: { canonical: entryPath(entry.slug) },
    openGraph: { type: "website", siteName: "KummaLabs", title: `${title} — KummaLabs`, description, url: entryPath(entry.slug), images: [share] },
    twitter: { card: "summary_large_image", title: `${title} — KummaLabs`, description, images: [share] },
  };
}

/** The one action on a work's label card, from its status and, for things on sale, its live sale terms. */
function actionFor(entry: CatalogueEntry): ExhibitAction {
  if (entry.status === "plans") return { label: "See the plans", href: "#plans" };
  if (entry.status === "preview" || !entry.productSlug) return { label: "Tell me when it’s ready", href: "#notify" };
  const offer = buying(getProduct(entry.productSlug));
  if (!offer.onSale) return { label: offer.label, disabled: true };
  return { label: offer.method === "hosted" ? "Buy" : "Request payment link", href: offer.href, detail: shortPrice(offer) };
}

export default async function Work({ params }: RouteProps) {
  const entry = getEntry((await params).slug);
  return (
    <Exhibit
      entry={entry}
      picture={pictures[entry.slug]}
      quote={entry.quote}
      action={actionFor(entry)}
      artwork={entry.slug === "kota" ? <Transcript call={testCalls[0]} wall /> : undefined}
    >
      {entry.slug === "kota" && <KotaSections entry={entry} />}
      {entry.parts && (
        entry.slug === "shuimo"
          ? <ThemeSections entry={entry} looks={<ShuimoLooks />} feature={<ShuimoFeature />} setup={<ShuimoSetup />} />
          : <ThemeSections entry={entry} />
      )}
      {entry.slug === "shuimo" && <ShuimoJsonLd />}
      {entry.status === "preview" && (
        <Section id="notify" kicker={`No. ${entry.number} · Preview`} title={<>Not for sale <i>yet.</i></>}>
          <p style={{ maxWidth: "34rem", margin: "0 0 2rem" }}>
            {entry.name} is in the lab. Each part above is tested on a private Hyprland with made-up data before it
            ships. Leave your email and Kumma will write when it’s ready.
          </p>
          <InterestForm work={entry.slug} heading="Tell me when it’s ready" button="Tell me" />
        </Section>
      )}
    </Exhibit>
  );
}
