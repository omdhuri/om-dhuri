import { useEffect } from "react";

/**
 * Progressively reveals below-the-fold `.reveal` elements as they enter the viewport.
 * Above-the-fold Hero elements stay untouched at opacity 1 to protect FCP/LCP and avoid forced reflows.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>("section:not(#top) .reveal"));
    if (!nodes.length) return;

    const timers: number[] = [];
    let initialized = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!initialized) {
          initialized = true;
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting || (entry.rootBounds && entry.boundingClientRect.top < entry.rootBounds.bottom)) {
              observer.unobserve(el);
            } else {
              el.classList.add("reveal-pending");
            }
          }
          return;
        }

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.delay ?? 0);
          const show = () => {
            el.classList.remove("reveal-pending");
            el.classList.add("is-visible");
          };
          if (delay > 0) {
            timers.push(window.setTimeout(show, delay));
          } else {
            show();
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    for (const n of nodes) observer.observe(n);

    return () => {
      observer.disconnect();
      for (const t of timers) window.clearTimeout(t);
    };
  }, []);
}
