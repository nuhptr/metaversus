/**
 * Domain aggregate and repository port contract for Metaversus data sources.
 * Presenters depend strictly on {@link IMetaversusRepository} (DIP).
 */
import type {
    CopySegment,
    ExploreWorld,
    FeatureItem,
    FeedbackContent,
    FooterContent,
    InsightItem,
    SiteMetadata,
    SocialLink,
    WorldPersonMarker,
} from "./metaversus.model";

/** Immutable aggregate of all landing page domain content. */
export interface MetaversusContent {
    readonly site: SiteMetadata;
    readonly aboutSegments: readonly CopySegment[];
    readonly exploreWorlds: readonly ExploreWorld[];
    readonly defaultWorldId: string;
    readonly startingFeatures: readonly string[];
    readonly newFeatures: readonly FeatureItem[];
    readonly worldMarkers: readonly WorldPersonMarker[];
    readonly insights: readonly InsightItem[];
    readonly feedback: FeedbackContent;
    readonly footer: FooterContent;
    readonly socials: readonly SocialLink[];
}

/**
 * Repository port contract decoupling Presenters from concrete data storage.
 * Any static, CMS, or API adapter implementing this interface is substitutable (LSP/DIP).
 */
export interface IMetaversusRepository {
    /** Retrieves the complete immutable landing page domain content. */
    getLandingContent(): MetaversusContent;
}
