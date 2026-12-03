/**
 * Scroll-reveal controller using IntersectionObserver.
 * Respects `prefers-reduced-motion` by revealing elements immediately when motion is reduced.
 */

/**
 * Observes all `[data-reveal]` elements and marks them visible on scroll.
 * @param root Optional root container to query within (defaults to `document`).
 */
export function initScrollReveals(root: ParentNode = document): () => void {
  const targets = Array.from(
    root.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  if (targets.length === 0) return () => {};

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => {
      el.dataset.revealed = "true";
    });
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.dataset.revealed = "true";
        observer.unobserve(element);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );

  targets.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}
