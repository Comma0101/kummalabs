"use client";

import { useState } from "react";
import type { Plan } from "@/lib/catalogue";
import { InterestForm } from "../InterestForm";
import styles from "./kota.module.css";

/**
 * KOTA's plans with their prices. A plan that is not available yet never offers a purchase: its button
 * opens an early-access request for that plan.
 */
export function Plans({ plans, terms }: { plans: Plan[]; terms: string }) {
  const [open, setOpen] = useState<Plan["id"] | null>(null);
  const chosen = plans.find((p) => p.id === open);
  return (
    <div>
      <div className={styles.plans}>
        {plans.map((plan, i) => (
          <div key={plan.id} className={`${styles.plan} ${i === 1 ? styles.recommended : ""}`} data-plan={plan.id}>
            <p className={styles.planHead}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span>{i === 1 ? "● Most restaurants" : plan.available ? "Available" : "Early access"}</span>
            </p>
            <h3 className={styles.planName}>{plan.name}</h3>
            <p className={styles.price}>
              {plan.from && <small>from</small>}
              <b data-price>${plan.amount}</b>
              <small>/ month{plan.from ? ", quoted" : ""}</small>
            </p>
            <p className={styles.allowance}>{plan.allowance}</p>
            <ul className={styles.features}>
              {plan.features.map((feature) => (
                <li key={feature} className={feature.startsWith("Everything in") ? styles.inherits : undefined}>{feature}</li>
              ))}
            </ul>
            <button
              type="button"
              className={styles.planButton}
              aria-expanded={open === plan.id}
              aria-controls="plan-request"
              onClick={() => setOpen(open === plan.id ? null : plan.id)}
            >
              <span>{plan.available ? `Start with ${plan.name}` : "Request early access"}</span>
              <span aria-hidden="true">{open === plan.id ? "×" : "→"}</span>
            </button>
          </div>
        ))}
      </div>
      <p className={styles.terms}>{terms} Plans open as each part is finished; early-access requests are answered by email.</p>
      <div id="plan-request" className={styles.request}>
        {chosen && (
          <InterestForm
            key={chosen.id}
            work="kota"
            plan={chosen.id}
            heading={`${chosen.name}: early access`}
            button="Request early access"
            business="Restaurant"
          />
        )}
      </div>
    </div>
  );
}
