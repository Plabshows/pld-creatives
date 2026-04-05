export interface ServiceItem {
    name: string;
    image: string;
    slug: string;
}

export interface Service {
    slug: string;
    title: string;
    category: string;
    tagline: string;
    description: string;
    longDescription: string;
    features: string[];
    image: string;
    videoUrl?: string;
    accentColor: string;
    items?: ServiceItem[];
}

export const services: Service[] = [
    {
        slug: "music-and-sound",
        title: "Music & Sound",
        category: "Acoustic & Digital",
        tagline: "The heartbeat of your event.",
        description: "From world-class DJs to live instrumentalists, we curate the perfect sonic atmosphere.",
        longDescription: "Our music roster is a curated selection of artists who understand the unique energy of both Ibiza and Dubai. Whether you need a high-energy DJ set for a beach club or a sophisticated live violinist for a VIP gala, we provide performers who integrate seamlessly with your event's theme. Every performance is coordinated with our visual acts to ensure a cohesive sensory experience.",
        features: ["World-Class DJs", "Live Saxophonists", "Electric Violinists", "High-Energy Percussionists", "Bespoke Live Bands", "Custom Soundscapes"],
        image: "/images/service_music_premium.png",
        accentColor: "#07B6D5",
        items: [
            { name: "Percussionists", slug: "percussionists", image: "/images/act_percussionists_premium.png" },
            { name: "Live Bands", slug: "live-bands", image: "/images/act_live_bands_premium.png" }
        ]
    },
    {
        slug: "dance-and-stage",
        title: "Dance & Stage",
        category: "Choreographed Movement",
        tagline: "Precision in motion.",
        description: "Bespoke choreography and high-energy dance teams for any stage.",
        longDescription: "Our dance teams specialize in high-impact performance art. We move beyond simple backup dancing to create interactive stage shows that tell a story. From high-fashion Gogo dancers to complex synchronized choreography, our performers bridge the gap between human movement and visual spectacle.",
        features: ["High-Fashion Gogo Dancers", "Choreographed Stage Shows", "Urban Breakdance Teams", "Retro Roller Dance", "Premium Stilt Dancers"],
        image: "/images/service_dance_premium.png",
        accentColor: "#EC4899",
        items: [
            { name: "Dance & Stage", slug: "dance-and-stage-sub", image: "/images/act_dance_stage_premium.png" },
            { name: "Gogo Dancers", slug: "gogo-dancers", image: "/images/act_gogo_dancers_premium.png" },
            { name: "Choreographed Shows", slug: "choreographed-shows", image: "/images/act_choreographed_shows_premium.png" },
            { name: "Breakdance", slug: "breakdance", image: "/images/act_breakdance_premium_v2.png" },
            { name: "Roller Dance", slug: "roller-dance", image: "/images/act_roller_premium_v2.png" }
        ]
    },
    {
        slug: "circus-and-visuals",
        title: "Circus & Visuals",
        category: "Gravity-Defying Art",
        tagline: "Spectacle beyond limits.",
        description: "Aerial acts, fire shows, and live visual art that leaves a permanent impression.",
        longDescription: "The Circus & Visuals division focuses on 'wow' moments. We bring the thrill of the avant-garde to your event with world-class aerialists, pyrotechnic fire shows, and cutting-edge live art like VR graffiti. These acts are designed to be the peak of your production, providing memorable highlights that guests will be sharing for years.",
        features: ["World-Class Aerialists", "Pyrotechnic Fire Shows", "Interactive VR Graffiti", "Live Concept Painting", "360º Cinematic Video Booths"],
        image: "/images/service_circus_premium.png",
        accentColor: "#00F5D4",
        items: [
            { name: "Circus & Visuals", slug: "circus-visuals-sub", image: "/images/act_circus_visuals_premium.png" },
            { name: "Aerial Acts", slug: "aerial-acts", image: "/images/act_aerial_acts_premium.png" },
            { name: "Fire Shows", slug: "fire-shows", image: "/images/act_fire_shows_premium.png" },
            { name: "VR Graffiti", slug: "vr-graffiti", image: "/images/act_vr_graffiti_premium.png" },
            { name: "Live Painting", slug: "live-painting", image: "/images/act_live_painting_premium.png" },
            { name: "360º Video Booth", slug: "video-booth", image: "/images/act_360_video_booth_premium.png" }
        ]
    },
    {
        slug: "roaming-characters",
        title: "Roaming Characters",
        category: "Interactive Performance",
        tagline: "Sentient art in motion.",
        description: "Bespoke interactive characters that blur the line between performance and reality.",
        longDescription: "Our Roaming Characters are the crown jewels of Performance Lab. These aren't just costumes; they are immersive art installations that move through your event, interacting with guests and creating viral-worthy moments. From the iconic TV Heads to our sophisticated Mirror Men, each character is designed with meticulous attention to detail and a commitment to high-end entertainment. They provide the ultimate bridge between your brand's vision and the guest's experience.",
        features: ["Iconic TV Heads", "Interactive LED Characters", "Premium Mirror Family", "Sci-Fi Humanoids", "Sky-High Stilt Icons"],
        image: "/images/service_characters_premium.png",
        accentColor: "#07B6D5",
        items: [
            { name: "Roaming Characters", slug: "roaming-characters-sub", image: "/images/act_roaming_characters_premium.png" },
            { name: "Mirror People", slug: "mirror-people", image: "/images/act_mirror_people_premium_new.png" },
            { name: "LED Characters", slug: "led-characters", image: "/images/act_led_characters_premium.png" },
            { name: "TV Heads", slug: "tv-heads", image: "/images/char_tv_head_premium.png" },
            { name: "Stilt Walkers", slug: "stilt-walkers", image: "/images/act_stilt_walkers_premium.png" }
        ]
    }
];
