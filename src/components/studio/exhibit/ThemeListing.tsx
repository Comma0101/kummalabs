import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { type CatalogueEntry } from "@/lib/catalogue";
import { desktopHref, selectDesktop } from "@/lib/desktop-preview";
import { buying, getProduct, orderDisplay, purchasePath } from "@/lib/studio-products";
import { partPictures, pictures } from "@/app/studio/works/pictures";
import { shortPrice } from "./EditionBuyLink";
import { ThemeGallery, type Slide } from "./ThemeGallery";
import { WatchDemo } from "../desktop/PreviewDialog";
import styles from "./listing.module.css";

const images: Record<string, Slide[]> = {
  cockpit: [
    {
      ...pictures.cockpit, name: "Workspace",
      caption: "The launcher, four workspaces and two sample notifications in Ice.",
      desktop: { ...partPictures["desktop/full/cockpit-ice.webp"], caption: "Cockpit in Ice on one display with sample readings." },
    },
    { ...partPictures["works/cockpit/today.webp"], name: "Music", caption: "Control the current track from the companion bar. Sample music and reminders." },
    { ...partPictures["desktop/full/cockpit-ice.webp"], name: "Launcher", caption: "Both bars at the top of one display. On two displays, each gets a bar." },
    { ...partPictures["works/cockpit/notifications.webp"], name: "Controls", caption: "The notification centre puts Do Not Disturb next to volume and session controls." },
  ],
  game: [
    {
      ...pictures.game, name: "Waybar",
      caption: "Waybar and Play mode over the Night Circuit artwork. Sample readings.",
      desktop: { ...partPictures["desktop/full/game-night-circuit.webp"], caption: "The full dock, performance bar and Instruments panel with sample readings." },
    },
    { ...partPictures["works/game/graphs.webp"], name: "GPU graphs", caption: "Clicking GPU in Waybar opens these graphs. Sample readings." },
    { ...partPictures["works/game/library.webp"], name: "Library", caption: "Search installed games across launchers. This library uses sample games." },
    { ...partPictures["works/game/settings.webp"], name: "Settings", caption: "Choose which display gets the game and review the current window rules." },
  ],
  shuimo: [
    {
      ...pictures.shuimo, name: "Three looks",
      caption: "The same pinned journal in Rice Paper, Celadon and Night Ink.",
      desktop: { ...partPictures["shuimo/pinned-night.webp"], caption: "The Night Ink writing desk over a sample journal and translation." },
    },
    { ...partPictures["shuimo/colour-editor.webp"], name: "Colours", caption: "Choose a base palette, adjust its accent and save your own look." },
    { ...partPictures["shuimo/pinned-night.webp"], name: "Writing", caption: "Reopen a pinned draft in your editor. Here, a sample journal sits beside its translation." },
    { ...partPictures["shuimo/painting-night.webp"], name: "Painting", caption: "Old Pine Tree on the Night Ink desktop." },
  ],
};

/** The three standalone products have their own galleries and sale terms, separate from the desktop preview. */
export function ThemeListing({ entry, children }: { entry: CatalogueEntry; children: ReactNode }) {
  const product = getProduct(entry.slug);
  const offer = buying(product);
  const selection = selectDesktop(entry.slug);
  const { status, action } = offer.onSale ? orderDisplay(product.name, offer) : { status: offer.label, action: "" };
  return (
    <article className={styles.listing} style={{ "--work": entry.color } as CSSProperties}>
      <div className="studio-wrap">
        <div className={styles.trail}>
          <Link href="/shop#group-themes"><ArrowLeft aria-hidden="true" size={16} /> All themes</Link>
          <Link href={desktopHref(selection)}>See in Kumma Desktop <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className={styles.lead}>
          <header className={styles.title}>
            <p>{entry.kind} <span>{status}</span></p>
            <h1 id="exhibit-title">{entry.name}{entry.original && <> <span lang="zh-Hans">{entry.original}</span></>}</h1>
            <p className={styles.summary}>{selection.profile.pitch}</p>
            <div id="watch" className={styles.demos}>
              <WatchDemo film={selection.profile.id} className={styles.demo}>
                Watch {entry.name} <span>1:00</span>
              </WatchDemo>
              {entry.slug === "shuimo" && (
                <WatchDemo film="shuimo-zh" className={styles.demo}>
                  <b lang="zh-Hans">中文演示</b> <span>1:00</span>
                </WatchDemo>
              )}
            </div>
          </header>
          <ThemeGallery slides={images[entry.slug]} slug={entry.slug} name={entry.name} />
          <div className={styles.offer} data-label data-studio-placement="offer">
            {offer.onSale ? (
              <>
                <p className={styles.price}><b>{shortPrice(offer)}</b> One-time payment</p>
                <Link href={purchasePath(product.slug)} data-action data-studio-event="buy_open" className={styles.button}>
                  {action}
                  <ArrowRight aria-hidden="true" size={20} />
                </Link>
                <p className={styles.availability}>{!offer.ready ? "Get the payment link by email when testing is complete. No charge today."
                  : offer.method === "request" ? "We’ll email you a payment link. You pay only when you use it."
                  : "Review the order and total before you pay."}</p>
                <p className={styles.terms}><a href="#get">Personal licence</a><Link href="/orders#refunds">{offer.refundDays}-day refunds</Link></p>
              </>
            ) : <p className={styles.terms}><Link href="/orders">Help with an existing order</Link></p>}
          </div>
        </div>
        <nav className={styles.guide} aria-label={entry.name + " details"}>
          <a href="#parts">What’s included</a>
          <a href="#looks">Colours</a>
          <a href="#needs">Requirements</a>
          <a href="#get">Licence &amp; support</a>
        </nav>
      </div>
      {children}
    </article>
  );
}
