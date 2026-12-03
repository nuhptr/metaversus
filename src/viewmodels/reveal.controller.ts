/**
 * Scroll-reveal controller using Nanostores and IntersectionObserver.
 * Keeps content visible by default and only enables reveal motion after JS initializes.
 */
import { atom, type WritableAtom } from "nanostores";

/** Nanostores atom tracking whether progressive scroll-reveal motion is active. */
export const $revealReady: WritableAtom<boolean> = atom<boolean>(false);

/**
 * Observes `[data-reveal]` elements and marks them revealed when entering the viewport.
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
        $revealReady.set(false);
        return () => {};
    }

    const unsubscribe = $revealReady.subscribe((isReady) => {
        if (isReady) {
            document.documentElement.dataset.revealReady = "true";
        } else {
            delete document.documentElement.dataset.revealReady;
        }
    });

    $revealReady.set(true);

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

    targets.forEach((element) => observer.observe(element));

    return () => {
        unsubscribe();
        observer.disconnect();
    };
}
