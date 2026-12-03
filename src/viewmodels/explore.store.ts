/**
 * Reactive client store managing the active Explore world card selection.
 * Decouples card selection state from DOM rendering.
 */

/** Listener invoked whenever the active world ID changes. */
export type WorldChangeListener = (activeWorldId: string) => void;

/** Minimal reactive state container for active world selection. */
export interface IExploreStore {
    getActiveId(): string;
    selectWorld(worldId: string): void;
    subscribe(listener: WorldChangeListener): () => void;
}

/**
 * Creates a lightweight reactive store for the Explore worlds accordion.
 * @param initialWorldId Default active world identifier.
 */
export function createExploreStore(initialWorldId: string): IExploreStore {
    let activeId = initialWorldId;
    const listeners = new Set<WorldChangeListener>();

    return {
        getActiveId: () => activeId,
        selectWorld(worldId: string) {
            if (!worldId || worldId === activeId) return;
            activeId = worldId;
            listeners.forEach((listener) => listener(activeId));
        },
        subscribe(listener: WorldChangeListener) {
            listeners.add(listener);
            listener(activeId);
            return () => {
                listeners.delete(listener);
            };
        },
    };
}

/**
 * Binds an {@link IExploreStore} to declarative `[data-explore-card]` elements.
 * @param container Root element containing explore cards.
 * @param initialWorldId Default active world identifier.
 */
export function bindExploreCards(
    container: HTMLElement,
    initialWorldId: string,
): () => void {
    const cards = Array.from(
        container.querySelectorAll<HTMLElement>("[data-explore-card]"),
    );
    const store = createExploreStore(initialWorldId);

    const syncDom = (activeId: string) => {
        cards.forEach((card) => {
            const isActive = card.dataset.worldId === activeId;
            card.dataset.active = String(isActive);
            card.setAttribute("aria-expanded", String(isActive));
        });
    };

    const handleClick = (event: Event) => {
        const target = event.currentTarget as HTMLElement | null;
        const worldId = target?.dataset.worldId;
        if (worldId) store.selectWorld(worldId);
    };

    const unsubscribe = store.subscribe(syncDom);
    cards.forEach((card) => card.addEventListener("click", handleClick));

    return () => {
        unsubscribe();
        cards.forEach((card) => card.removeEventListener("click", handleClick));
    };
}
