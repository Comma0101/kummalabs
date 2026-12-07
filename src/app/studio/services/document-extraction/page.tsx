import type { Metadata } from "next";
import { BUILD_FROM } from "@/lib/studio-offer";
import { EngagementIntro, EngagementBrief } from "../Engagement";
import styles from "../services.module.css";

export const metadata: Metadata = {
  title: "Custom document extraction and validation services",
  description:
    "Turn documents into structured records with field validation and human review. Inspect a recorded menu example and scope a build around your own documents.",
  alternates: { canonical: "/services/document-extraction" },
};

export default function DocumentExtractionService() {
  return (
    <>
      <EngagementIntro
        title="Document extraction"
        lead="Send me a description of the document your team types in by hand. We’ll work backward from the record you need, including which fields deserve a second look from a person."
        terms={[
          { label: "Builds", value: `From ${BUILD_FROM}` },
          { label: "First scope", value: "One document type and its destination" },
        ]}
        action={{ href: "#brief", label: "Scope an extraction project" }}
        secondary={{ href: "/work/menu-validation", label: "See a recorded validation run" }}
      />

      <section className="border-y border-rule bg-sheet">
        <div className={`${styles.shell} ${styles.detailsSpread}`}>
          <div>
            <h2 className={styles.sectionTitle}>What a catalog check can catch</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-graphite">
              We built a menu extraction pipeline for KOTA. This recorded run tested the validation
              step using a synthetic menu.
            </p>
          </div>
          <dl className="max-w-2xl border-t border-ink">
            <div className="border-b border-rule py-5">
              <dt className="text-lg font-bold">A suggested dish missing from the menu</dt>
              <dd className="mt-2 leading-relaxed text-graphite">
                A serving suggestion for Beef Noodle Soup recommended Mango Pudding. The dessert was
                missing from the menu’s item list, so the checker removed the suggestion.
              </dd>
            </div>
            <div className="border-b border-rule py-5">
              <dt className="text-lg font-bold">A price for a person to check</dt>
              <dd className="mt-2 leading-relaxed text-graphite">
                The soup’s price passed through at 13.95. To catch a digit misread from a photo,
                a reviewer needs to compare the extracted price with the original menu.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={`${styles.shell} ${styles.detailsSpread}`}>
        <div>
          <h2 className={styles.sectionTitle}>Scope the first document type</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-graphite">
            Custom builds start at {BUILD_FROM}. We agree on the output and acceptance tests before work begins.
          </p>
        </div>
        <dl className="max-w-2xl space-y-6">
          <div>
            <dt className="font-bold">Which documents come in?</dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              Describe a typical document and one your team finds difficult to read.
            </dd>
          </div>
          <div>
            <dt className="font-bold">What should one finished record look like?</dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              Name the system that receives it, the fields it requires, and the values you expect
              from one redacted example.
            </dd>
          </div>
          <div>
            <dt className="font-bold">When should a person review it?</dt>
            <dd className="mt-1 leading-relaxed text-graphite">
              Pick one error that would matter if it reached the destination. We can use that case
              to define a check and agree on who resolves it.
            </dd>
          </div>
        </dl>
      </section>

      <EngagementBrief title="Write about a document" prompt="Name the document, the fields you need and where the result should go. A description is enough for the first conversation." />
    </>
  );
}
