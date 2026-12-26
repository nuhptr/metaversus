/**
 * Landing page Presenter transforming domain repository data into
 * narrow, section-ready presentation slices (MVP + SOLID: SRP, ISP, DIP).
 */
import type {
    CopySegment,
    ExploreWorld,
    FeatureItem,
    FeedbackContent,
    FooterContent,
    IMetaversusRepository,
    InsightItem,
    SiteMetadata,
    SocialLink,
    StartingStep,
    WorldPersonMarker,
} from "@models/index";

/** Presentation contract exposed by the landing Presenter to the composition root. */
export interface ILandingPresenter {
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
 * Formats a zero-based step index into a two-digit display label (e.g., "01").
 * @param stepIndex Zero-based array index of the onboarding step.
 */
function formatStepNumber(stepIndex: number): string {
    return String(stepIndex + 1).padStart(2, "0");
}

/** Concrete Presenter coordinating domain content from an injected repository. */
export class LandingPresenter implements ILandingPresenter {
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

    /**
     * Instantiates the Presenter from an injected {@link IMetaversusRepository}.
     * @param repository Domain data repository abstraction (DIP).
     */
    constructor(repository: IMetaversusRepository) {
        const content = repository.getLandingContent();

        this.site = content.site;
        this.aboutSegments = content.aboutSegments;
        this.exploreWorlds = content.exploreWorlds;
        this.defaultWorldId = content.defaultWorldId;
        this.startingSteps = content.startingFeatures.map(
            (stepText, stepIndex) => ({
                number: formatStepNumber(stepIndex),
                text: stepText,
            }),
        );
        this.newFeatures = content.newFeatures;
        this.worldMarkers = content.worldMarkers;
        this.insights = content.insights;
        this.feedback = content.feedback;
        this.footer = content.footer;
        this.socials = content.socials;
    }
}

/**
 * Factory creating a {@link LandingPresenter} from any {@link IMetaversusRepository}.
 * @param repository Domain repository implementation.
 */
export function createLandingPresenter(
    repository: IMetaversusRepository,
): ILandingPresenter {
    return new LandingPresenter(repository);
}
