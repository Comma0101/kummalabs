import { track } from "@vercel/analytics";

const editionEvents = { explore_shuimo: "shuimo", explore_gaming: "gaming", explore_trading: "trading" } as const;
const linkEvents = new Set<string>([...Object.keys(editionEvents), "explore_setup", "explore_services", "sample_report_open", "tester_intent", "buy_open", "checkout_open"]);
const placements = ["intro", "specimen", "directory", "scope", "offer"] as const;

function pageContext(): Record<string, string> {
  const path = window.location.pathname;
  if (path === "/") return { surface: "home" };
  if (path === "/orders") return { surface: "order_help" };
  const purchase = /^\/buy\/(shuimo|gaming|trading)$/.exec(path)?.[1];
  if (purchase) return { surface: "purchase", product: purchase };
  if (path === "/products/setup") return { surface: "desktop_setup" };
  const edition = /^\/products\/(shuimo|gaming|trading)$/.exec(path)?.[1];
  if (edition) return { surface: "product_detail", product: edition };
  const service = /^\/services\/(integration|agent-audit|document-extraction|retell)$/.exec(path)?.[1];
  if (service) return { surface: "service_detail", service };
  if (path.startsWith("/work/")) return { surface: "work_sample" };
  const section = ["/products", "/services", "/work", "/notes", "/agencies"].includes(path);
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
  if (name === "explore_shuimo" || name === "explore_gaming" || name === "explore_trading") context.product = editionEvents[name];
  if (name === "buy_open") {
    const product = /^\/buy\/(shuimo|gaming|trading)$/.exec(link.pathname)?.[1];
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
