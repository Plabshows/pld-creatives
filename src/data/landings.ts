export interface Landing {
    slug: string;
    title: string;
    contentHero: string;
    contentBody: string;
}

export const landings: Landing[] = [
    {
        slug: "corporate-entertainment-dubai",
        title: "Corporate Entertainment in Dubai",
        contentHero: "Premium entertainment strategies for high-end corporate events, gala dinners, and exhibitions in the UAE.",
        contentBody: "Our corporate entertainment division specializes in 'The Future of Networking.' We provide sophisticated, tech-driven characters like the TV Heads and Mirror Men that break the ice and create shared experiences among VIP guests. Our performances are designed to align with corporate brand values while providing the signature avant-garde edge of Performance Lab."
    },
    {
        slug: "luxury-wedding-entertainment",
        title: "Luxury Wedding Entertainment",
        contentHero: "Bespoke immersive atmosphere design for the most exclusive weddings in Dubai and Abu Dhabi.",
        contentBody: "A wedding is a narrative journey. We provide a bridge between traditional luxury and modern performance art. Our Mirror Family and Cosmic Girls provide a celestial atmosphere that transforms high-end wedding venues into ethereal landscapes. Every performance is synchronized with the couple's vision to create a truly one-of-a-kind celebration."
    },
    {
        slug: "nightlife-entertainment-ae",
        title: "Nightlife Entertainment UAE",
        contentHero: "Ibiza-born high-impact performance production for beach clubs and nightclubs across the Emirates.",
        contentBody: "Born in the legendary clubs of Ibiza and refined for Dubai's elite nightlife, our performances are pure energy. We provide high-intensity choreographed shows, fire spectacles, and interactive characters that elevate the club environment into a world-class production. Our artists are veterans of the most famous stages on the planet."
    }
];
