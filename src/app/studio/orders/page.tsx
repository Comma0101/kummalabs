import type { Metadata } from "next";
import Link from "next/link";
import { buying, getProduct, GUMROAD_LIBRARY_URL } from "@/lib/studio-products";
import { BUYER_DOWNLOAD, RELEASE } from "@/lib/studio-shuimo";
import { STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import styles from "./orders.module.css";

const title = "Orders and support";
const description = "Find your Shuimo receipt and download, verify the archive, restore your configuration or request a refund from KummaLabs.";
const gumroadPurchaseHelp = "https://gumroad.com/help/article/199-how-do-i-access-my-purchase";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/orders" },
  openGraph: { type: "website", siteName: "KummaLabs", title, description, url: "/orders", images: [{ url: "/kummalabs-studio.png", width: 1200, height: 630, alt: "KummaLabs desktops" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/kummalabs-studio.png"] },
};

function email(subject: string, body?: string) {
  const query = new URLSearchParams({ subject });
  if (body) query.set("body", body);
  return `mailto:${STUDIO_EMAIL}?${query.toString().replaceAll("+", "%20")}`;
}

export default function OrderHelp() {
  const product = getProduct("shuimo");
  const offer = buying(product);
  const terms = product.sale;
  const merchant = terms?.merchant || "the store on your receipt";
  const recovery = offer.onSale ? offer.recoveryUrl : merchant === "Gumroad" ? GUMROAD_LIBRARY_URL : null;
  const hasRefundWindow = terms != null && Number.isInteger(terms.refundDays) && terms.refundDays >= 0;
  const refund = email("Shuimo refund request", "Please refund my Shuimo purchase.\n\nPurchase email\n\nReceipt or order reference\n");

  return (
    <article className={`studio-wrap ${styles.page}`}>
      <header className={styles.head}>
        <div>
          <p className={styles.kicker}>KummaLabs <span aria-hidden="true">/</span> Customer support</p>
          <h1>Order help</h1>
        </div>
        <p>Looking for your receipt, release files or a refund? {STUDIO_AUTHOR} answers order and setup questions at <a href={email("Shuimo order support")}>{STUDIO_EMAIL}</a>.</p>
      </header>

      <div className={styles.layout}>
        <nav className={styles.index} aria-label="Order help topics">
          <a href="#receipts">Receipt and payment</a>
          <a href="#download">Download and setup</a>
          <a href="#licence">Personal licence</a>
          <a href="#refunds">Refunds</a>
          <a href="#privacy">Order information</a>
        </nav>

        <div className={styles.articles}>
          <section id="receipts" className={styles.topic} aria-labelledby="receipt-heading">
            <h2 id="receipt-heading">Receipt and payment</h2>
            <p>A payment-link request starts a conversation with the studio. A completed payment produces a store receipt. After you pay, open that receipt using the email address you entered at checkout.</p>
            {merchant === "Gumroad" && <p>In your Gumroad receipt, choose <strong>View content</strong> to open the download. If you use a Gumroad account, sign in with the purchase email to find the order in your Library.</p>}
            <p>Check your spam folder if the receipt is missing. If you closed checkout or the payment status is unclear, email the studio with your purchase email and any order reference before trying again.</p>
            <div className={styles.actions}>
              {recovery && <a className={styles.link} href={recovery}>{merchant === "Gumroad" ? "Open Gumroad Library" : `Recover your order at ${merchant}`} <span aria-hidden="true">↗</span></a>}
              {merchant === "Gumroad" && <a className={styles.link} href={gumroadPurchaseHelp}>Gumroad purchase help <span aria-hidden="true">↗</span></a>}
            </div>
          </section>

          <section id="download" className={styles.topic} aria-labelledby="download-heading">
            <h2 id="download-heading">Download and setup</h2>
            <p>The Shuimo pilot download includes <code>{RELEASE.archive}</code>, its checksum, English and Chinese setup notes and the buyer terms. The archive contains the writing desk, its optional integrations and artwork credits.</p>
            <details className={styles.details}>
              <summary>Verify the Shuimo download</summary>
              <p>Download <code>{BUYER_DOWNLOAD.filename}</code> and its <code>.sha256</code> file to the same folder. Open a terminal there and check the ZIP before extracting it.</p>
              <code className={styles.command}>sha256sum -c {BUYER_DOWNLOAD.filename}.sha256</code>
              <p>Expected SHA-256 for the buyer ZIP</p>
              <code className={styles.digest}>{BUYER_DOWNLOAD.sha256}</code>
              <p>When the ZIP reports <strong>OK</strong>, extract it. In the extracted folder, check the release archive before running setup.</p>
              <code className={styles.command}>sha256sum -c {RELEASE.archive}.sha256</code>
              <p>Expected SHA-256 for the inner archive</p>
              <code className={styles.digest}>{RELEASE.sha256}</code>
              <p>If either check fails, download the files again from the store receipt. Contact the studio if the new copies still differ.</p>
            </details>
            <p>Open the unpacked Shuimo edition folder to run setup. Its plan lists each configuration change before asking for confirmation.</p>
            <div className={styles.actions}>
              <Link className={styles.link} href="/products/setup#shuimo">Open the setup guide <span aria-hidden="true">→</span></Link>
              <Link className={styles.link} href="/products/shuimo#safe">Restore your previous configuration <span aria-hidden="true">→</span></Link>
            </div>
          </section>

          <section id="licence" className={styles.topic} aria-labelledby="licence-heading">
            <h2 id="licence-heading">Personal licence</h2>
            <p>{terms?.licence || "Your download includes the licence that applies to your edition. Email the studio for a copy."}</p>
            <p>Keep the buyer terms with your receipt. The credits shipped in the archive identify the original artwork and its source.</p>
          </section>

          <section id="refunds" className={styles.topic} aria-labelledby="refund-heading">
            <h2 id="refund-heading">Request a refund</h2>
            <p>{hasRefundWindow ? `For the Shuimo paid pilot, send your request within ${terms.refundDays} days of payment. A reason is optional.` : "Your receipt and buyer terms list the refund window for your purchase."} Include the purchase email and receipt or order reference so the studio can locate the transaction.</p>
            <a href={refund} className={styles.link}>Email a refund request <span aria-hidden="true">↗</span></a>
          </section>

          <section id="privacy" className={styles.topic} aria-labelledby="privacy-heading">
            <h2 id="privacy-heading">How order information is used</h2>
            <p>The studio uses the email address and edition on a purchase request to arrange checkout and answer questions about that order. {merchant === "Gumroad" ? "Gumroad" : "The merchant"} collects payment information at checkout and handles the transaction, receipt and download.</p>
            <p>For download, setup or refund help, send only the purchase email, order reference and your question to <a href={email("Shuimo order support")}>{STUDIO_EMAIL}</a>.</p>
            {merchant === "Gumroad" && <a href="https://gumroad.com/privacy" className={styles.link}>Gumroad’s privacy policy <span aria-hidden="true">↗</span></a>}
          </section>
        </div>
      </div>
    </article>
  );
}
