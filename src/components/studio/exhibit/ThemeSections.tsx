import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { CatalogueEntry, Feature, Part } from "@/lib/catalogue";
import { buying, getProduct } from "@/lib/studio-products";
import { STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import { partPictures } from "@/app/studio/works/pictures";
import { EditionBuyLink, shortPrice } from "./EditionBuyLink";
import { Section } from "./Exhibit";
import styles from "./theme.module.css";

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

/** Small counts read as words in running text. */
function count(n: number): string {
  return WORDS[n] ?? String(n);
}

function capital(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function Picture({ file, strip = false, priority = false }: { file: string; strip?: boolean; priority?: boolean }) {
  const picture = partPictures[file];
  if (!picture) throw new Error(`No picture "${file}" in works/pictures.ts`);
  return (
    <div className={strip ? styles.strip : styles.frame}>
      <Image
        src={picture.image}
        alt={picture.alt}
        priority={priority}
        sizes={strip ? "(max-width: 60rem) 56rem, 86rem" : "(max-width: 60rem) 100vw, 28rem"}
        className={styles.image}
      />
    </div>
  );
}

function Tile({ part, index }: { part: Part; index: number }) {
  return (
    <li className={`${styles.tile} ${part.wide ? styles.wideTile : ""} ${part.picture ? "" : styles.plain}`}>
      <p className={styles.tileHead}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{part.name}</span>
      </p>
      {part.picture && <Picture file={part.picture} strip={part.wide} />}
      <p className={styles.tileText}>{part.text}</p>
    </li>
  );
}

function BarLooks({ entry }: { entry: CatalogueEntry }) {
  return (
    <>
      <p className={styles.lead}>Pick a look from the theme menu and every part changes with it: bars, panels, pop-ups and menus.</p>
      <ul className={styles.looks}>
        {(entry.looks ?? []).map((look) => (
          <li key={look.name}>
            <p className={styles.lookName}>{look.name}</p>
            <Picture file={look.picture} strip />
          </li>
        ))}
      </ul>
      <p className={styles.swipe} aria-hidden="true">Swipe a bar to see all of it →</p>
    </>
  );
}

/** The thing a theme is known for: numbered steps beside a capture, or a table of its lines. */
function FeatureSection({ entry, feature }: { entry: CatalogueEntry; feature: Feature }) {
  return (
    <Section id={feature.id} wide kicker={`No. ${entry.number} · ${feature.kicker}`} title={<>{feature.title} <i>{feature.italic}</i></>}>
      <p className={styles.lead}>{feature.lead}</p>
      {feature.steps && (
        <div className={feature.picture ? styles.featurePair : undefined}>
          {feature.picture && <Picture file={feature.picture} />}
          <ol className={styles.steps}>
            {feature.steps.map(([when, what], i) => (
              <li key={when}>
                <p className={styles.stepWhen}><span>{String(i + 1).padStart(2, "0")}</span>{when}</p>
                <p className={styles.stepWhat}>{what}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
      {feature.table && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>{feature.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {feature.table.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((cell, i) => <td key={i}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Section>
  );
}

/** One price, the same terms and the same button for every theme. A theme in testing says when the link comes. */
function GetSection({ entry }: { entry: CatalogueEntry }) {
  const product = getProduct(entry.productSlug ?? entry.slug);
  const offer = buying(product);
  const mail = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`${product.name} question`)}`;
  if (!offer.onSale) {
    return (
      <Section id="get" kicker={`No. ${entry.number} · Availability`} title={<>{product.name} <i>availability.</i></>}>
        <div className={styles.get} data-studio-placement="offer">
          <div>
            <p className={styles.getCopy}>{offer.label}. Write to {STUDIO_AUTHOR} with any question about {product.name}.</p>
            <a className={styles.getButton} href={mail}>Write to {STUDIO_AUTHOR} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </Section>
    );
  }
  const price = shortPrice(offer);
  const copy = !offer.ready
    ? `${product.name} is in testing. Request a payment link now and ${STUDIO_AUTHOR} emails it when the first release is ready. Nothing is charged until you pay through that link. You then get ${product.delivers}.`
    : offer.method === "request"
      ? `Request a payment link and ${STUDIO_AUTHOR} emails it to you. After payment you get ${product.delivers}.`
      : `Pay once at the secure checkout. After payment you get ${product.delivers}.`;
  return (
    <Section
      id="get"
      kicker={`No. ${entry.number} · ${price} once`}
      title={offer.ready ? <>Get <i>{product.name}.</i></> : <>Get {product.name} <i>when it ships.</i></>}
    >
      <div className={styles.get} data-studio-placement="offer">
        <div>
          <p className={styles.price}><b>{price}</b><span>Paid once</span></p>
          <p className={styles.getCopy}>{copy}</p>
          <EditionBuyLink product={product} offer={offer} className={styles.getButton} />
        </div>
        <div className={styles.terms}>
          <h3>Licence and refunds</h3>
          <p>{offer.licence} You can ask for a refund within {offer.refundDays} days of payment; a reason is optional.</p>
          <Link href="/orders">Order help, receipts and refunds <span aria-hidden="true">→</span></Link>
          <h3>{STUDIO_AUTHOR}</h3>
          <p>Maker of {product.name}</p>
          <a href={mail}>{STUDIO_EMAIL}</a>
        </div>
      </div>
    </Section>
  );
}

/**
 * Every theme's page below its wall, in one order: every part, the looks, the thing it is known for, setup
 * when there is more to say, what it needs, and the same box to get it. A theme can bring its own looks,
 * feature or setup section; the headings and the order stay the same.
 */
export function ThemeSections({ entry, looks, feature, setup }: {
  entry: CatalogueEntry;
  looks?: ReactNode;
  feature?: ReactNode;
  setup?: ReactNode;
}) {
  const parts = entry.parts ?? [];
  const lookCount = entry.looks?.length ?? 0;
  return (
    <>
      <Section id="parts" wide kicker={`No. ${entry.number} · In the theme`} title={<>One theme, <i>every part.</i></>}>
        <p className={styles.lead}>
          {entry.name} is a whole Hyprland theme: {count(parts.length)} parts made to work together and to wear one look.
          {entry.partsNote ? ` ${entry.partsNote}` : " The pictures are captures from the lab, with made-up games, readings and notifications."}
        </p>
        <ol className={styles.parts}>
          {parts.map((part, i) => <Tile key={part.name} part={part} index={i} />)}
        </ol>
      </Section>
      {lookCount > 0 && (
        <Section id="looks" wide kicker={`No. ${entry.number} · Looks`} title={<>{capital(count(lookCount))} looks, <i>one theme.</i></>}>
          {looks ?? <BarLooks entry={entry} />}
        </Section>
      )}
      {feature ?? (entry.feature && <FeatureSection entry={entry} feature={entry.feature} />)}
      {setup}
      {entry.needs && (
        <Section id="needs" kicker={`No. ${entry.number} · Needs`} title={<>What it <i>needs.</i></>}>
          <dl className={styles.needs}>
            {entry.needs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      <GetSection entry={entry} />
    </>
  );
}
