/**
 * Nanostores-backed Presenter managing active Explore world selection.
 * Decouples card selection state and actions from passive DOM views (SRP, DIP).
 */
import { atom, type WritableAtom } from "nanostores";

/** Callback invoked whenever the active Explore world identifier changes. */
export type WorldChangeListener = (activeWorldId: string) => void;

/** Presentation state and action contract for active world selection. */
export interface IExplorePresenter {
    readonly $activeId: WritableAtom<string>;
    getActiveId(): string;
    selectWorld(worldId: string): void;
    subscribe(listener: WorldChangeListener): () => void;
}

/** Shared Nanostores atom holding the currently selected Explore world identifier. */
export const $activeWorldId: WritableAtom<string> = atom<string>("");

/**
 * Updates the active world identifier in a Nanostores atom when non-empty and changed.
 * @param worldId Target world identifier to activate.
 * @param stateAtom Optional target atom (defaults to {@link $activeWorldId}).
 */
export function selectWorld(
    worldId: string,
    stateAtom: WritableAtom<string> = $activeWorldId,
): void {
    if (!worldId || worldId === stateAtom.get()) return;
    stateAtom.set(worldId);
}

/**
 * Creates a Nanostores-backed {@link IExplorePresenter} for the Explore accordion.
 * @param initialWorldId Default active world identifier.
 * @param stateAtom Optional existing Nanostores atom (defaults to a fresh atom).
 */
export function createExplorePresenter(
    initialWorldId: string,
    stateAtom: WritableAtom<string> = atom<string>(initialWorldId),
): IExplorePresenter {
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
 * Binds an {@link IExplorePresenter} to declarative `[data-explore-card]` elements.
 * @param sectionContainer Root container element holding explore cards.
 * @param initialWorldId Default active world identifier.
 * @param presenter Optional Presenter injected via DIP (defaults to shared atom).
 */
export function bindExploreCards(
    sectionContainer: HTMLElement,
    initialWorldId: string,
    presenter: IExplorePresenter = createExplorePresenter(
        initialWorldId,
        $activeWorldId,
    ),
): () => void {
    const cardElements = Array.from(
        sectionContainer.querySelectorAll<HTMLElement>("[data-explore-card]"),
    );

    const updateCardElements = (activeId: string) => {
        cardElements.forEach((cardElement) => {
            const isActive = cardElement.dataset.worldId === activeId;
            cardElement.dataset.active = String(isActive);
            cardElement.setAttribute("aria-expanded", String(isActive));
        });
    };

    const handleCardClick = (clickEvent: Event) => {
        const targetElement = clickEvent.currentTarget as HTMLElement | null;
        const worldId = targetElement?.dataset.worldId;
        if (worldId) presenter.selectWorld(worldId);
    };

    const unsubscribe = presenter.subscribe(updateCardElements);
    cardElements.forEach((cardElement) =>
        cardElement.addEventListener("click", handleCardClick),
    );

    return () => {
        unsubscribe();
        cardElements.forEach((cardElement) =>
            cardElement.removeEventListener("click", handleCardClick),
        );
    };
}
