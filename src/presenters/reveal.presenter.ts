/**
 * Scroll-reveal Presenter using Nanostores and IntersectionObserver.
 * Defers observation by two animation frames so above-the-fold Hero elements
 * paint their hidden initial offset before smoothly transitioning into view.
 */
import { atom, type WritableAtom } from "nanostores";

/** Nanostores atom tracking whether progressive scroll-reveal motion is active. */
export const $revealReady: WritableAtom<boolean> = atom<boolean>(false);

/**
 * Observes `[data-reveal]` elements and marks them revealed upon entering the viewport.
 * @param rootNode Optional root container to query within (defaults to `document`).
 */
export function initializeScrollReveals(
    rootNode: ParentNode = document,
): () => void {
    const revealTargets = Array.from(
        rootNode.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (revealTargets.length === 0) {
        return () => {};
    }

    if (!("IntersectionObserver" in window)) {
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

    let observer: IntersectionObserver | null = null;
    let outerFrameId = 0;
    let innerFrameId = 0;

    outerFrameId = window.requestAnimationFrame(() => {
        innerFrameId = window.requestAnimationFrame(() => {
            observer = new IntersectionObserver(
                (intersectionEntries) => {
                    intersectionEntries.forEach((intersectionEntry) => {
                        if (!intersectionEntry.isIntersecting) return;

                        const revealElement =
                            intersectionEntry.target as HTMLElement;

                        revealElement.dataset.revealed = "true";
                        observer?.unobserve(revealElement);
                    });
                },
                { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
            );

            revealTargets.forEach((revealElement) =>
                observer?.observe(revealElement),
            );
        });
    });

    return () => {
        window.cancelAnimationFrame(outerFrameId);
        window.cancelAnimationFrame(innerFrameId);
        unsubscribe();
        observer?.disconnect();
    };
}
