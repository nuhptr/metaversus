/**
 * Nanostores-powered reactive store managing the active Explore world selection.
 * Decouples card selection state from DOM rendering (SOLID: SRP, DIP).
 */
import { atom, type WritableAtom } from "nanostores";

/** Listener invoked whenever the active world ID changes. */
export type WorldChangeListener = (activeWorldId: string) => void;

/** Reactive state contract for active world selection. */
export interface IExploreStore {
    readonly $activeId: WritableAtom<string>;
    getActiveId(): string;
    selectWorld(worldId: string): void;
    subscribe(listener: WorldChangeListener): () => void;
}

/** Shared Nanostores atom holding the currently active Explore world ID. */
export const $activeWorldId: WritableAtom<string> = atom<string>("");

/**
 * Updates the active world ID in a Nanostores atom if the value is non-empty and changed.
 * @param worldId Target world identifier.
 * @param store Optional target atom (defaults to {@link $activeWorldId}).
 */
export function selectWorld(
    worldId: string,
    store: WritableAtom<string> = $activeWorldId,
): void {
    if (!worldId || worldId === store.get()) return;
    store.set(worldId);
}

/**
 * Creates a Nanostores-backed {@link IExploreStore} for the Explore worlds accordion.
 * @param initialWorldId Default active world identifier.
 * @param stateAtom Optional existing Nanostores atom (defaults to a fresh atom).
 */
export function createExploreStore(
    initialWorldId: string,
    stateAtom: WritableAtom<string> = atom<string>(initialWorldId),
): IExploreStore {
    if (initialWorldId) {
        stateAtom.set(initialWorldId);
    }

    return {
        $activeId: stateAtom,
        getActiveId: () => stateAtom.get(),
        selectWorld: (worldId: string) => selectWorld(worldId, stateAtom),
        subscribe: (listener: WorldChangeListener) =>
            stateAtom.subscribe(listener),
    };
}

/**
 * Binds a Nanostores {@link IExploreStore} to declarative `[data-explore-card]` elements.
 * @param container Root element containing explore cards.
 * @param initialWorldId Default active world identifier.
 * @param store Optional store instance injected via DIP (defaults to shared {@link $activeWorldId}).
 */
export function bindExploreCards(
    container: HTMLElement,
    initialWorldId: string,
    store: IExploreStore = createExploreStore(initialWorldId, $activeWorldId),
): () => void {
    const cards = Array.from(
        container.querySelectorAll<HTMLElement>("[data-explore-card]"),
    );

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
