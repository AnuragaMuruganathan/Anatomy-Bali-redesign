"use client";

import { useState } from "react";

// Module state survives client navigations, so the curtain only plays on the first load.
let firstMount = true;

/** Ink curtain that lifts on the first page load. Hidden in CSS under reduced motion so markup matches the server. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [show] = useState(() => {
    // Every prerendered page ships with the curtain; only the browser tracks whether it has already played.
    if (typeof window === "undefined") return true;
    const first = firstMount;
    firstMount = false;
    return first;
  });
  return (
    <>
      {show && (
        <div aria-hidden className="curtain pointer-events-none fixed inset-0 z-[60] bg-ink motion-reduce:hidden" />
      )}
      {children}
    </>
  );
}
