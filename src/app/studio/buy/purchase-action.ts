"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { isStudioHost } from "@/lib/studio-host";
import { capturePreviewRequest, orderRecipient, preparePurchaseRequest, purchaseRequestMode, sendPurchaseNotice, type PurchaseFeedback } from "@/lib/studio-purchase-request";

export async function sendPurchaseRequest(_previous: PurchaseFeedback, form: FormData): Promise<PurchaseFeedback> {
  const host = (await headers()).get("host");
  if (!isStudioHost(host)) return { kind: "changed", email: "", nonce: "", message: "Open the KummaLabs store to place a purchase request." };
  const prepared = preparePurchaseRequest(form);
  if ("feedback" in prepared) return prepared.feedback;

  const { request } = prepared;
  const fail = (): PurchaseFeedback => ({ kind: "unavailable", email: request.email, nonce: String(form.get("request_id")), message: "Delivery is unavailable. Your address is still here. Retry or use the email link below." });
  const mode = purchaseRequestMode(host, process.env);
  try {
    if (mode === "local" && process.env.STUDIO_ORDER_PREVIEW_DIR) {
      await capturePreviewRequest(process.env.STUDIO_ORDER_PREVIEW_DIR, request);
      return { kind: "local", reference: request.reference };
    }
    const to = orderRecipient(process.env);
    if (mode !== "email" || !to || !process.env.RESEND_API_KEY) return fail();
    const sender = process.env.ORDER_FROM_EMAIL || process.env.BRIEF_FROM_EMAIL || "KummaLabs <onboarding@resend.dev>";
    const provider = new Resend(process.env.RESEND_API_KEY);
    const accepted = await sendPurchaseNotice(request, to, sender, (message, options) => provider.emails.send(message, options));
    if (!accepted) {
      console.error("store: the order email provider did not accept the request");
      return fail();
    }
    return { kind: "sent", reference: request.reference };
  } catch (error) {
    console.error("store: payment-link request delivery failed", mode, error instanceof Error ? error.name : "unknown");
    return fail();
  }
}
