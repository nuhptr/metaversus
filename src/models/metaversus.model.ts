/**
 * Domain model contracts for the Metaversus landing page.
 * All structures are readonly to preserve immutability across MVVM layers.
 */

/** SEO and document shell metadata. */
export interface SiteMetadata {
    readonly title: string;
    readonly description: string;
    readonly brand: string;
}

/** Expandable metaverse world card item. */
export interface ExploreWorld {
    readonly id: string;
    readonly imgUrl: string;
    readonly title: string;
}

/** Numbered onboarding step item. */
export interface StartingStep {
    readonly number: string;
    readonly text: string;
}

/** Product highlight feature card. */
export interface FeatureItem {
    readonly imgUrl: string;
    readonly title: string;
    readonly subtitle: string;
}

/** Editorial insight article card. */
export interface InsightItem {
    readonly id: string;
    readonly imgUrl: string;
    readonly title: string;
    readonly subtitle: string;
}

/** Social network icon link. */
export interface SocialLink {
    readonly name: string;
    readonly url: string;
    readonly href: string;
}

/** Positioned avatar marker on the global map. */
export interface WorldPersonMarker {
    readonly id: string;
    readonly imgUrl: string;
    readonly alt: string;
    readonly positionClass: string;
}

/** Inline text segment supporting emphasis in About copy. */
export interface CopySegment {
    readonly text: string;
    readonly highlight?: boolean;
}

/** Founder testimonial content. */
export interface FeedbackContent {
    readonly name: string;
    readonly role: string;
    readonly quote: string;
    readonly imageUrl: string;
    readonly stampUrl: string;
}

/** Footer call-to-action and legal metadata. */
export interface FooterContent {
    readonly heading: string;
    readonly ctaLabel: string;
    readonly ctaIconUrl: string;
    readonly brand: string;
    readonly copyright: string;
}

/**
 * Dependency Inversion contract for Metaversus data sources.
 * ViewModels depend strictly on this interface rather than concrete datasets.
 */
export interface IMetaversusModel {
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
