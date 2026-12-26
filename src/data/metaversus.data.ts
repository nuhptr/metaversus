/**
 * Concrete Metaversus data aggregate and static repository implementation.
 * Implements {@link IMetaversusRepository} to satisfy Dependency Inversion (DIP).
 */
import type { IMetaversusRepository, MetaversusContent } from "@models/index";

import {
    aboutSegmentsData,
    feedbackData,
    footerData,
    insightsData,
    siteMetadata,
    socialsData,
} from "./editorial.data";
import {
    defaultWorldId,
    exploreWorldsData,
    newFeaturesData,
    startingFeaturesData,
    worldMarkersData,
} from "./worlds.data";

/** Immutable Metaversus landing page dataset assembled from modular slices. */
export const metaversusData: MetaversusContent = {
    site: siteMetadata,
    aboutSegments: aboutSegmentsData,
    exploreWorlds: exploreWorldsData,
    defaultWorldId,
    startingFeatures: startingFeaturesData,
    newFeatures: newFeaturesData,
    worldMarkers: worldMarkersData,
    insights: insightsData,
    feedback: feedbackData,
    footer: footerData,
    socials: socialsData,
};

/**
 * In-memory static repository serving Metaversus landing page content.
 * Substitutable for any async/CMS implementation of {@link IMetaversusRepository} (LSP).
 */
export class StaticMetaversusRepository implements IMetaversusRepository {
    private readonly content: MetaversusContent;

    /**
     * Creates a static repository backed by an immutable content snapshot.
     * @param content Optional custom content dataset (defaults to {@link metaversusData}).
     */
    constructor(content: MetaversusContent = metaversusData) {
        this.content = content;
    }

    /** Returns the immutable Metaversus landing page domain content. */
    getLandingContent(): MetaversusContent {
        return this.content;
    }
}
