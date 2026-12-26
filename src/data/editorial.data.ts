/**
 * Concrete editorial datasets for site metadata, About copy, Insights, Feedback, and Footer.
 */
import type {
    CopySegment,
    FeedbackContent,
    FooterContent,
    InsightItem,
    SiteMetadata,
    SocialLink,
} from "@models/index";

/** Document metadata and brand wordmark for the Metaversus landing page. */
export const siteMetadata: SiteMetadata = {
    title: "Metaversus",
    description:
        "Metaversus is a metaverse that is built on top of the Ethereum blockchain.",
    brand: "METAVERSUS",
};

/** Emphasized copy segments rendered in the About section. */
export const aboutSegmentsData: readonly CopySegment[] = [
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
];

/** Editorial insight articles rendered in the Insights section. */
export const insightsData: readonly InsightItem[] = [
    {
        id: "insight-1",
        imageUrl: "/planet-06.png",
        title: "The launch of the Metaverse makes Elon musk ketar-ketir",
        subtitle:
            "Magna etiam tempor orci eu lobortis elementum nibh tellus molestie. Diam maecenas sed enim ut sem viverra alique.",
    },
    {
        id: "insight-2",
        imageUrl: "/planet-07.png",
        title: "7 tips to easily master the madness of the Metaverse",
        subtitle:
            "Vitae congue eu consequat ac felis donec. Et magnis dis parturient montes nascetur ridiculus mus. Convallis tellus id interdum",
    },
    {
        id: "insight-3",
        imageUrl: "/planet-08.png",
        title: "With one platform you can explore the whole world virtually",
        subtitle:
            "Quam quisque id diam vel quam elementum. Viverra nam libero justo laoreet sit amet cursus sit. Mauris in aliquam sem",
    },
];

/** Founder testimonial copy and artwork rendered in the Feedback section. */
export const feedbackData: FeedbackContent = {
    name: "Samantha",
    role: "Founder | Metaversus",
    quote: "“With the development of today's technology, metaverse is very useful for today's work, or can be called web 3.0. by using metaverse you can use it as anything”",
    imageUrl: "/planet-09.png",
    stampUrl: "/stamp.png",
};

/** Footer call-to-action banner and copyright metadata. */
export const footerData: FooterContent = {
    heading: "Enter the Metaverse",
    callToActionLabel: "Enter Metaverse",
    callToActionIconUrl: "/headset.svg",
    brand: "Metaversus",
    copyright: "Copyright © 2021 - 2022 Metaversus. All rights reserved.",
};

/** Social network icon links rendered in the Footer section. */
export const socialsData: readonly SocialLink[] = [
    { name: "twitter", url: "/twitter.svg", href: "#footer" },
    { name: "linkedin", url: "/linkedin.svg", href: "#footer" },
    { name: "instagram", url: "/instagram.svg", href: "#footer" },
    { name: "facebook", url: "/facebook.svg", href: "#footer" },
];
