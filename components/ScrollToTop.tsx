"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { scrollToPageTop } from "@/lib/scrollToPageTop";

// The page that Back or Forward is going to. It listens from the moment this file loads, ahead of
// Next's own listener: that one redraws the page at once, so any later and Back would pass for a
// newly opened page.
let poppedTo: string | null = null;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedTo = window.location.pathname;
  });
}

/**
 * A newly opened page starts at the top. It acts only when the path really changes: never on the
 * first load and never because smooth scrolling has finished loading, as people are reading by then.
 * Back and forward are left to the browser, which returns people to where they were.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const lenis = useLenis();
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    const isBackOrForward = poppedTo === pathname;
    poppedTo = null;
    if (isBackOrForward || window.location.hash) return;

    scrollToPageTop(lenis);
    lenis?.resize();
  }, [pathname, lenis]);

  return null;
}
