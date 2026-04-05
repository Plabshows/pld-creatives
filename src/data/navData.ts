export interface NavSubItem {
    label: string;
    href: string;
}

export interface NavColumn {
    title: string;
    href?: string;
    items: (string | { label: string; href: string })[];
}

export interface NavLink {
    label: string;
    href: string;
    description?: string;
    highlight?: boolean;
    subItems?: NavSubItem[];
    columns?: NavColumn[];
}

export const navLinks: NavLink[] = [
    {
        label: "THE LAB",
        href: "/#bio",
        subItems: [
            { label: "Our Story (Ibiza to Dubai)", href: "/#bio" },
            { label: "Why Us (Quality & Safety)", href: "/about/why-us" }
        ]
    },
    {
        label: "TALENTS & ARTISTS",
        href: "/services",
        description: "Talents & Artists",
        columns: [
            {
                title: "Music & Sound",
                href: "/services/music-and-sound",
                items: [
                    { label: "DJs", href: "/services/acts/djs" },
                    { label: "Saxophonists", href: "/services/acts/saxophonists" },
                    { label: "Violinists", href: "/services/acts/violinists" },
                    { label: "Percussionists", href: "/services/acts/percussionists" },
                    { label: "Live Bands", href: "/services/acts/live-bands" }
                ]
            },
            {
                title: "Dance & Stage",
                href: "/services/dance-and-stage",
                items: [
                    { label: "Gogo Dancers", href: "/services/acts/gogo-dancers" },
                    { label: "Choreographed Shows", href: "/services/acts/choreographed-shows" },
                    { label: "Breakdance", href: "/services/acts/breakdance" },
                    { label: "Roller dance", href: "/services/acts/roller-dance" }
                ]
            },
            {
                title: "Circus & Visuals",
                href: "/services/circus-and-visuals",
                items: [
                    { label: "Aerial Acts", href: "/services/acts/aerial-acts" },
                    { label: "Fire Shows", href: "/services/acts/fire-shows" },
                    { label: "VR Graffiti", href: "/services/acts/vr-graffiti" },
                    { label: "Live Painting", href: "/services/acts/live-painting" },
                    { label: "360º Video Booth", href: "/services/acts/360-video-booth" }
                ]
            },
            {
                title: "Roaming Characters",
                href: "/services/roaming-characters",
                items: [
                    { label: "Mirror People", href: "/characters/mirror-family" },
                    { label: "LED Characters", href: "/services/acts/led-characters" },
                    { label: "TV Heads", href: "/characters/tv-heads" },
                    { label: "Stilt Walkers", href: "/services/acts/stilt-walkers" }
                ]
            }
        ]
    },
    {
        label: "CHARACTERS LAB",
        href: "/characters",
        description: "Our Exclusive Iconic Characters",
        highlight: true,
        columns: [
            {
                title: "Elegant & High Impact",
                href: "/characters",
                items: [
                    { label: "Golden Mirror Men", href: "/characters/golden-mirror" },
                    { label: "Mirror Men & Women", href: "/characters/mirror-family" },
                    { label: "LED Champagne Skirts", href: "/characters/led-champagne-skirts" },
                    { label: "Mirror Animals", href: "/characters/mirror-animals" },
                    { label: "Mirror Ball Heads", href: "/characters/disco-ball-heads" },
                    { label: "Cosmic Girls", href: "/characters/cosmic-girls" }
                ]
            },
            {
                title: "Tech & Digital",
                href: "/characters",
                items: [
                    { label: "TV Heads", href: "/characters/tv-heads" },
                    { label: "The Faces", href: "/characters/the-faces" },
                    { label: "Boombox Heads", href: "/characters/boombox-heads" },
                    { label: "The Humanoids", href: "/characters/humanoids" }
                ]
            },
            {
                title: "Crazy & Visual",
                href: "/characters",
                items: [
                    { label: "Pom Pom Monsters", href: "/characters/pom-pom-monsters" },
                    { label: "Colorful Woman", href: "/characters/colorful-pompoms-woman" },
                    { label: "Teddy Monster", href: "/characters/teddy-monster" },
                    { label: "Inflatable Gorilla", href: "/characters/inflatable-gorilla" },
                    { label: "The Shamans", href: "/characters/the-shamans" },
                    { label: "Smileys", href: "/characters/smileys" },
                    { label: "The Hedges", href: "/characters/the-hedges" },
                    { label: "Football Head", href: "/characters/football-head" },
                    { label: "Smileys", href: "/characters/smileys" }
                ]
            },
            {
                title: "Urban & Energy",
                href: "/characters",
                items: [
                    { label: "Breakdance Monkeys", href: "/characters/breaking-monkeys" },
                    { label: "Breakdance Crew", href: "/characters/breakdance-crew" },
                    { label: "Roller Skaters", href: "/characters/roller-skaters" },
                    { label: "LED Dancers", href: "/characters/led-dancers" }
                ]
            }
        ]
    },
    {
        label: "EXPERIENCES",
        href: "/experiences",
        description: "Curated for your Event Type",
        subItems: [
            { label: "Corporate & Brand", href: "/experiences/corporate-brand" },
            { label: "Hospitality & Destination", href: "/experiences/hospitality-destination" },
            { label: "Private & Luxury", href: "/experiences/private-luxury" }
        ]
    }
];
