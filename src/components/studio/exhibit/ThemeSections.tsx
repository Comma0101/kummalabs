import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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
    <div className={strip ? styles.strip : styles.frame}
      tabIndex={strip ? 0 : undefined} role={strip ? "group" : undefined}
      aria-label={strip ? "Bar preview. Scroll horizontally to see the whole bar." : undefined}>
      <Image
        src={picture.image}
        alt={picture.alt}
        priority={priority}
        unoptimized={strip}
        sizes={strip ? undefined : "(max-width: 60rem) 100vw, 38rem"}
        className={styles.image}
      />
    </div>
  );
}

function ComponentDetail({ part, first }: { part: Part; first: boolean }) {
  return (
    <li>
      <details className={styles.component} name="theme-component" open={first}>
        <summary>{part.name}<ChevronDown size={18} aria-hidden="true" /></summary>
        <p>{part.text}</p>
        {part.picture && <Picture file={part.picture} strip={part.wide} />}
      </details>
    </li>
  );
}

function BarLooks({ entry }: { entry: CatalogueEntry }) {
  return (
    <>
      <p className={styles.lead}>Choose a colour in the theme menu to change both bars, panels and pop-ups together. These previews use sample data.</p>
      <ul className={styles.looks}>
        {(entry.looks ?? []).map((look) => (
          <li key={look.name}>
            <p className={styles.lookName}>{look.name}</p>
            <Picture file={look.picture} strip />
          </li>
        ))}
      </ul>
      <p className={styles.swipe}>Swipe or use the arrow keys to see the whole bar.</p>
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
        <div className={styles.tableWrap} tabIndex={0} role="group" aria-label="System reading thresholds">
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
      <Section id="parts" kicker={`Inside ${entry.name}`} title={<>What’s <i>included</i></>}>
        <p className={styles.lead}>
          {capital(count(parts.length))} components share the same colour scheme.
          {entry.partsNote ? ` ${entry.partsNote}` : " These lab captures use sample data."}
        </p>
        <ol className={styles.parts}>
          {parts.map((part, i) => <ComponentDetail key={part.name} part={part} first={i === 0} />)}
        </ol>
      </Section>
      {lookCount > 0 && (
        <Section id="looks" wide kicker="Colour options" title={<>{capital(count(lookCount))} looks <i>for {entry.name}</i></>}>
          {looks ?? <BarLooks entry={entry} />}
        </Section>
      )}
      {feature ?? (entry.feature && <FeatureSection entry={entry} feature={entry.feature} />)}
      {setup}
      {entry.needs && (
        <Section id="needs" kicker="Compatibility" title={<>What you’ll <i>need</i></>}>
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
