/**
 * Concrete datasets for interactive worlds, onboarding steps, features, and map markers.
 */
import type {
    ExploreWorld,
    FeatureItem,
    WorldPersonMarker,
} from "@models/index";

/** Default active world identifier for the Explore accordion. */
export const defaultWorldId = "world-1";

/** Expandable metaverse worlds rendered in the Explore section. */
export const exploreWorldsData: readonly ExploreWorld[] = [
    { id: "world-1", imageUrl: "/planet-01.png", title: "The Hogwarts" },
    { id: "world-2", imageUrl: "/planet-02.png", title: "The Upside Down" },
    { id: "world-3", imageUrl: "/planet-03.png", title: "Kadirojo Permai" },
    { id: "world-4", imageUrl: "/planet-04.png", title: "Paradise Island" },
    { id: "world-5", imageUrl: "/planet-05.png", title: "Hawkins Labs" },
];

/** Ordered onboarding descriptions transformed into numbered steps by the Presenter. */
export const startingFeaturesData: readonly string[] = [
    "Find a world that suits you and you want to enter",
    "Enter the world by reading basmalah to be safe",
    "No need to beat around the bush, just stay on the gas and have fun",
];

/** Product highlight features displayed in the What's New section. */
export const newFeaturesData: readonly FeatureItem[] = [
    {
        imageUrl: "/vrpano.svg",
        title: "A new world",
        subtitle:
            "we have the latest update with new world for you to try never mind",
    },
    {
        imageUrl: "/headset.svg",
        title: "More realistic",
        subtitle:
            "In the latest update, your eyes are narrow, making the world more realistic than ever",
    },
];

/** Positioned player avatar markers displayed on the global presence map. */
export const worldMarkersData: readonly WorldPersonMarker[] = [
    {
        id: "person-1",
        imageUrl: "/people-01.png",
        alt: "Metaversus explorer avatar 1",
        positionClass: "bottom-20 right-20",
    },
    {
        id: "person-2",
        imageUrl: "/people-02.png",
        alt: "Metaversus explorer avatar 2",
        positionClass: "top-10 left-20",
    },
    {
        id: "person-3",
        imageUrl: "/people-03.png",
        alt: "Metaversus explorer avatar 3",
        positionClass: "top-1/2 left-[45%]",
    },
];
