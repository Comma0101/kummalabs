import * as React from "react";
import type { ReactNode } from "react";

type ViewTransitionProps = { name: string; children: ReactNode };

// Next's bundled React provides ViewTransition (enabled by `experimental.viewTransition`). The installed
// @types/react predates it, so it is read off the module; without it the children render unchanged.
const ViewTransition = (React as unknown as { ViewTransition?: React.ComponentType<ViewTransitionProps> }).ViewTransition;

/** Pairs a work's picture in the catalogue with the same picture on its exhibit, so one grows into the other. */
export function Grow({ slug, children }: { slug: string; children: ReactNode }) {
  return ViewTransition ? <ViewTransition name={`work-${slug}`}>{children}</ViewTransition> : <>{children}</>;
}
