import { track } from "@vercel/analytics";

const linkEvents = new Set<string>(["explore_setup", "explore_services", "sample_report_open", "tester_intent", "buy_open", "checkout_open"]);
const placements = ["intro", "specimen", "directory", "scope", "offer"] as const;

function pageContext(): Record<string, string> {
  const path = window.location.pathname;
  if (path === "/") return { surface: "home" };
  if (path === "/shop") return { surface: "shop" };
  if (path === "/orders") return { surface: "order_help" };
  if (path === "/setup") return { surface: "desktop_setup" };
  const work = /^\/works\/([a-z-]+)$/.exec(path)?.[1];
  if (work) return { surface: "work_detail", product: work };
  const purchase = /^\/buy\/([a-z-]+)$/.exec(path)?.[1];
  if (purchase) return { surface: "purchase", product: purchase };
  const service = /^\/studio\/(integration|agent-audit|document-extraction|retell)$/.exec(path)?.[1];
  if (service) return { surface: "service_detail", service };
  if (path.startsWith("/work/")) return { surface: "work_sample" };
  const section = ["/studio", "/work", "/notes"].includes(path);
  return { surface: section ? path.slice(1) : "studio" };
}

export function recordStudioLink(event: MouseEvent) {
  if (event.button !== 0 || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;
  const sample = link.origin === window.location.origin && link.pathname === "/work/sample-diagnostic";
  const name = link.dataset.studioEvent ?? (sample ? "sample_report_open" : undefined);
  if (!name || !linkEvents.has(name)) return;

  const context = pageContext();
  const position = link.closest<HTMLElement>("[data-studio-placement]")?.dataset.studioPlacement;
  const placement = placements.find((value) => value === position);
  if (placement) context.placement = placement;
  if (name === "buy_open") {
    const product = /^\/buy\/([a-z-]+)$/.exec(link.pathname)?.[1];
    if (product && link.origin === window.location.origin) context.product = product;
  }
  if (name === "tester_intent") context.stage = "pilot";
  if (name === "checkout_open") context.stage = "on_sale";
  track(name, context);
}

export function trackBriefAccepted() {
  track("brief_accepted", { ...pageContext(), placement: "brief" });
}

/** Only a studio email provider's accepted payment-link request reaches this event. */
export function trackPaymentLinkRequested() {
  track("payment_link_requested", { ...pageContext(), stage: "request" });
}
