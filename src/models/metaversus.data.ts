/**
 * Concrete immutable dataset implementing {@link IMetaversusModel}.
 */
import type { IMetaversusModel } from "./metaversus.model";

/** Default Metaversus landing page domain dataset. */
export const metaversusData: IMetaversusModel = {
    site: {
        title: "Metaversus",
        description:
            "Metaversus is a metaverse that is built on top of the Ethereum blockchain.",
        brand: "METAVERSUS",
    },
    aboutSegments: [
        { text: "Metaverse ", highlight: true },
        {
            text: "is a new thing in the future, where you can enjoy the virtual world by feeling like it's really real, you can feel what you feel in this metaverse world, because this is really the ",
        },
        { text: "madness of the metaverse ", highlight: true },
        { text: "of today, using only " },
        { text: "VR", highlight: true },
        {
            text: " devices you can easily explore the metaverse world you want, turn your dreams into reality. Let's explore the madness of the metaverse by scrolling down",
        },
    ],
    defaultWorldId: "world-1",
    exploreWorlds: [
        { id: "world-1", imgUrl: "/planet-01.png", title: "The Hogwarts" },
        { id: "world-2", imgUrl: "/planet-02.png", title: "The Upside Down" },
        { id: "world-3", imgUrl: "/planet-03.png", title: "Kadirojo Permai" },
        { id: "world-4", imgUrl: "/planet-04.png", title: "Paradise Island" },
        { id: "world-5", imgUrl: "/planet-05.png", title: "Hawkins Labs" },
    ],
    startingFeatures: [
        "Find a world that suits you and you want to enter",
        "Enter the world by reading basmalah to be safe",
        "No need to beat around the bush, just stay on the gas and have fun",
    ],
    newFeatures: [
        {
            imgUrl: "/vrpano.svg",
            title: "A new world",
            subtitle:
                "we have the latest update with new world for you to try never mind",
        },
        {
            imgUrl: "/headset.svg",
            title: "More realistic",
            subtitle:
                "In the latest update, your eyes are narrow, making the world more realistic than ever",
        },
    ],
    worldMarkers: [
        {
            id: "person-1",
            imgUrl: "/people-01.png",
            alt: "Metaversus explorer avatar 1",
            positionClass: "bottom-20 right-20",
        },
        {
            id: "person-2",
            imgUrl: "/people-02.png",
            alt: "Metaversus explorer avatar 2",
            positionClass: "top-10 left-20",
        },
        {
            id: "person-3",
            imgUrl: "/people-03.png",
            alt: "Metaversus explorer avatar 3",
            positionClass: "top-1/2 left-[45%]",
        },
    ],
    insights: [
        {
            id: "insight-1",
            imgUrl: "/planet-06.png",
            title: "The launch of the Metaverse makes Elon musk ketar-ketir",
            subtitle:
                "Magna etiam tempor orci eu lobortis elementum nibh tellus molestie. Diam maecenas sed enim ut sem viverra alique.",
        },
        {
            id: "insight-2",
            imgUrl: "/planet-07.png",
            title: "7 tips to easily master the madness of the Metaverse",
            subtitle:
                "Vitae congue eu consequat ac felis donec. Et magnis dis parturient montes nascetur ridiculus mus. Convallis tellus id interdum",
        },
        {
            id: "insight-3",
            imgUrl: "/planet-08.png",
            title: "With one platform you can explore the whole world virtually",
            subtitle:
                "Quam quisque id diam vel quam elementum. Viverra nam libero justo laoreet sit amet cursus sit. Mauris in aliquam sem",
        },
    ],
    feedback: {
        name: "Samantha",
        role: "Founder | Metaversus",
        quote: "“With the development of today's technology, metaverse is very useful for today's work, or can be called web 3.0. by using metaverse you can use it as anything”",
        imageUrl: "/planet-09.png",
        stampUrl: "/stamp.png",
    },
    footer: {
        heading: "Enter the Metaverse",
        ctaLabel: "Enter Metaverse",
        ctaIconUrl: "/headset.svg",
        brand: "Metaversus",
        copyright: "Copyright © 2021 - 2022 Metaversus. All rights reserved.",
    },
    socials: [
        { name: "twitter", url: "/twitter.svg", href: "#footer" },
        { name: "linkedin", url: "/linkedin.svg", href: "#footer" },
        { name: "instagram", url: "/instagram.svg", href: "#footer" },
        { name: "facebook", url: "/facebook.svg", href: "#footer" },
    ],
};
