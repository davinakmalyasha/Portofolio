"use client";

import { useEffect } from "react";
import { PROJECTS_DATA } from "../data/projects";
import { getThumbnailUrl } from "../utils/image";

// URLs this session already warmed — module-level so revisiting slides or
// re-renders never re-warm. Browser + optimizer caches make repeats free.
const warmed = new Set<string>();

function worksThumbUrls(): string[] {
  const urls: string[] = [];
  for (const work of PROJECTS_DATA) {
    const first = work.images && work.images[0];
    if (first) urls.push(getThumbnailUrl(first));
  }
  return urls;
}

/**
 * Travel-time decode warmup for the Works section. Called from Canvas3D on
 * every slide change; warms the Works card images while that slide is two
 * away (i.e. during the flight toward it, or one stop before it opens), so
 * opening the pod becomes paint-only instead of fetch+decode+mount.
 *
 * Polite by construction: sequential, idle-gated, one image at a time, with
 * a bounded fallback so a saturated main thread still advances. Never
 * re-warms a URL. Works-only for now; Experience mirrors the pattern later.
 */
export function useSectionWarmup(activeSlide: number): void {
  useEffect(() => {
    // Works is slide index 2. Warm while it is still unmounted (|diff| > 1)
    // but reachable next — exactly the distance-2 approach window.
    if (Math.abs(activeSlide - 2) !== 2) return;

    const queue = worksThumbUrls().filter((url) => {
      if (warmed.has(url)) return false;
      warmed.add(url);
      return true;
    });
    if (queue.length === 0) return;

    let cancelled = false;

    const pump = (): void => {
      if (cancelled) return;
      const src = queue.shift();
      if (!src) return;
      // Same optimizer URL the card will request (w=384 matches the
      // card's 380px sizes slot, q=85 is allow-listed), so this primes the
      // exact cache entry instead of a throwaway variant.
      const img = new window.Image();
      let settled = false;
      const cont = (): void => {
        if (settled || cancelled) return;
        settled = true;
        if ("requestIdleCallback" in window) {
          (window as unknown as {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
          }).requestIdleCallback(pump, { timeout: 800 });
        } else {
          setTimeout(pump, 120);
        }
      };
      img.onload = () => {
        const decoder = (img as HTMLImageElement & { decode?: () => Promise<void> }).decode;
        if (typeof decoder === "function") {
          decoder.call(img).then(cont, cont);
        } else {
          cont();
        }
      };
      img.onerror = cont;
      img.src = `/_next/image?url=${encodeURIComponent(src)}&w=384&q=85`;
      // Slow-network guard: never let one hanging fetch stall the queue.
      setTimeout(cont, 6000);
    };

    pump();
    return () => {
      cancelled = true;
    };
  }, [activeSlide]);
}
