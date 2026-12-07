"use client";

import { useEffect } from "react";
import { readFirstTouch } from "@/lib/first-touch";
import { recordStudioLink } from "@/lib/studio-events";

export function FirstTouch() {
  useEffect(() => {
    readFirstTouch();
    document.addEventListener("click", recordStudioLink, true);
    return () => document.removeEventListener("click", recordStudioLink, true);
  }, []);
  return null;
}
