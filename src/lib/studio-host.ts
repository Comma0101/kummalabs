// Host-based routing: kummalabs.com serves the KummaLabs studio pages under src/app/studio;
// every other host (kota.kummalabs.com, localhost, Vercel previews) keeps the KOTA site.
// Kept dependency-free so `node --test` can import it directly.

const STUDIO_HOSTS = new Set(["kummalabs.com", "www.kummalabs.com", "studio.localhost"]);

export function isStudioHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const name = host.trim().toLowerCase().replace(/:\d+$/, "");
  return STUDIO_HOSTS.has(name);
}

export function studioPath(pathname: string): string {
  return pathname === "/" ? "/studio" : `/studio${pathname}`;
}

export function isStaticFile(pathname: string): boolean {
  return /\.[a-z0-9]+$/i.test(pathname);
}

// Addresses the redesign retired, mapped to where their content lives now. Answered with 308 so search
// engines move their index; KOTA hosts never reach this.
const MOVED: Record<string, string> = {
  "/products": "/shop",
  "/products/shuimo": "/works/shuimo",
  "/products/gaming": "/works/game",
  "/works/game-library": "/works/game",
  "/products/trading": "/",
  "/products/setup": "/setup",
  "/services": "/studio",
  "/services/retell": "/studio/retell",
  "/services/agent-audit": "/studio/agent-audit",
  "/services/document-extraction": "/studio/document-extraction",
  "/services/integration": "/studio/integration",
  "/agencies": "/studio#agencies",
};

export function studioRedirect(pathname: string): string | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return MOVED[path] ?? null;
}
