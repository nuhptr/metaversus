/**
 * Domain model contracts for the Metaversus landing page.
 * All structures are readonly to preserve immutability across MVP layers.
 */

/** SEO and document shell metadata for the Metaversus site. */
export interface SiteMetadata {
    readonly title: string;
    readonly description: string;
    readonly brand: string;
}

/** Expandable metaverse world card item displayed in the Explore section. */
export interface ExploreWorld {
    readonly id: string;
    readonly imageUrl: string;
    readonly title: string;
}

/** Numbered onboarding step item displayed in the Get Started section. */
export interface StartingStep {
    readonly number: string;
    readonly text: string;
}

/** Product highlight feature card displayed in the What's New section. */
export interface FeatureItem {
    readonly imageUrl: string;
    readonly title: string;
    readonly subtitle: string;
}

/** Editorial insight article card displayed in the Insights section. */
export interface InsightItem {
    readonly id: string;
    readonly imageUrl: string;
    readonly title: string;
    readonly subtitle: string;
}

/** Social network icon link displayed in the Footer section. */
export interface SocialLink {
    readonly name: string;
    readonly url: string;
    readonly href: string;
}

/** Positioned avatar marker rendered on the global presence map. */
export interface WorldPersonMarker {
    readonly id: string;
    readonly imageUrl: string;
    readonly alt: string;
    readonly positionClass: string;
}

/** Inline text segment supporting visual emphasis in About section copy. */
export interface CopySegment {
    readonly text: string;
    readonly highlight?: boolean;
}

/** Founder testimonial content rendered in the Feedback section. */
export interface FeedbackContent {
    readonly name: string;
    readonly role: string;
    readonly quote: string;
    readonly imageUrl: string;
    readonly stampUrl: string;
}

/** Footer call-to-action banner and legal metadata. */
export interface FooterContent {
    readonly heading: string;
    readonly callToActionLabel: string;
    readonly callToActionIconUrl: string;
    readonly brand: string;
    readonly copyright: string;
}
