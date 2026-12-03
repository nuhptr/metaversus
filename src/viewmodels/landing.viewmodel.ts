/**
 * Landing page ViewModel transforming immutable domain models into
 * narrow, section-ready presentation slices (SOLID: SRP, ISP, DIP).
 */
import type {
    CopySegment,
    ExploreWorld,
    FeatureItem,
    FeedbackContent,
    FooterContent,
    IMetaversusModel,
    InsightItem,
    SiteMetadata,
    SocialLink,
    StartingStep,
    WorldPersonMarker,
} from "@models/index";

/** Presentation contract exposed to the landing page binder. */
export interface ILandingViewModel {
    readonly site: SiteMetadata;
    readonly aboutSegments: readonly CopySegment[];
    readonly exploreWorlds: readonly ExploreWorld[];
    readonly defaultWorldId: string;
    readonly startingSteps: readonly StartingStep[];
    readonly newFeatures: readonly FeatureItem[];
    readonly worldMarkers: readonly WorldPersonMarker[];
    readonly insights: readonly InsightItem[];
    readonly feedback: FeedbackContent;
    readonly footer: FooterContent;
    readonly socials: readonly SocialLink[];
}

/**
 * Formats a 1-based step index as a zero-padded display number.
 * @param index Zero-based array index.
 */
function formatStepNumber(index: number): string {
    return String(index + 1).padStart(2, "0");
}

/** Concrete ViewModel backed by an injected {@link IMetaversusModel}. */
export class LandingViewModel implements ILandingViewModel {
    readonly site: SiteMetadata;
    readonly aboutSegments: readonly CopySegment[];
    readonly exploreWorlds: readonly ExploreWorld[];
    readonly defaultWorldId: string;
    readonly startingSteps: readonly StartingStep[];
    readonly newFeatures: readonly FeatureItem[];
    readonly worldMarkers: readonly WorldPersonMarker[];
    readonly insights: readonly InsightItem[];
    readonly feedback: FeedbackContent;
    readonly footer: FooterContent;
    readonly socials: readonly SocialLink[];

    /** @param model Domain model implementation injected via DIP. */
    constructor(model: IMetaversusModel) {
        this.site = model.site;
        this.aboutSegments = model.aboutSegments;
        this.exploreWorlds = model.exploreWorlds;
        this.defaultWorldId = model.defaultWorldId;
        this.startingSteps = model.startingFeatures.map((text, index) => ({
            number: formatStepNumber(index),
            text,
        }));
        this.newFeatures = model.newFeatures;
        this.worldMarkers = model.worldMarkers;
        this.insights = model.insights;
        this.feedback = model.feedback;
        this.footer = model.footer;
        this.socials = model.socials;
    }
}

/**
 * Factory creating a {@link LandingViewModel} instance from any {@link IMetaversusModel}.
 * @param model Domain data provider.
 */
export function createLandingViewModel(
    model: IMetaversusModel,
): ILandingViewModel {
    return new LandingViewModel(model);
}
