export interface Character {
    slug: string;
    name: string;
    category: string;
    description: string;
    longDescription: string;
    glow: string;
    rarity: string;
    image: string;
    gallery: string[];
    videoUrl?: string;
    accentColor: string;
}

export const characters: Character[] = [
    {
        slug: "tv-heads",
        name: "TV Heads",
        category: "Retro-Future Fusion",
        description: "A sentient fusion of analog tech and high-energy dance. Features functional monitor helmets with custom branding screens.",
        longDescription: "The TV Heads are our most iconic fusion of vintage technology and contemporary movement. Each performer is equipped with a custom-engineered television helmet that can display live feeds, synchronized brand logos, or abstract visual art. Their performance style blends industrial popping with clean, robotic transitions, making them the ultimate centerpiece for tech launches and high-energy club activations. Born in the experimental underground of Ibiza, they have been re-engineered for the futuristic landscape of Dubai.",
        glow: "hover:shadow-[0_0_30px_rgba(7,182,213,0.3)] border-primary/20",
        rarity: "Signature Act",
        image: "/images/char_tv_head_premium.png",
        gallery: [
            "/images/char_tv_head_premium.png",
            "/images/act_tv_heads_premium.png",
            "/images/char_tv_head.png"
        ],
        videoUrl: "https://www.youtube.com/watch?v=83GlI5g2iUM",
        accentColor: "#07B6D5"
    },
    {
        slug: "mirror-family",
        name: "Mirror Family",
        category: "Light Reflection Art",
        description: "Hundreds of geometric mirror shards combined with precision choreography. Designed to bounce light beams across the venue.",
        longDescription: "The Mirror Family represents the pinnacle of luxury entertainment. Their suits consist of over 2,000 hand-cut geometric mirrors that capture and fracture every light beam in the room. This creates a mesmerizing 'moving disco ball' effect that transforms even the most static environment into a dynamic light show. Ideal for premium weddings, gala dinners, and high-end fashion shows, they provide a sophisticated, walking art installation that leaves guests in awe.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] border-light/20",
        rarity: "Premium Collection",
        image: "/images/char_mirror_family_premium.png",
        gallery: [
            "/images/char_mirror_family_1.jpg",
            "/images/char_mirror_family_2.jpg",
            "/images/char_mirror_family_3.jpg",
            "/images/char_mirror_family_4.jpg",
            "/images/char_mirror_family_5.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=f_hu0cw9dWI",
        accentColor: "#FFFFFF"
    },
    {
        slug: "led-champagne-skirts",
        name: "LED Champagne Skirts",
        category: "Elegant & High Impact",
        description: "Elegant hostesses in illuminated skirts serving champagne.",
        longDescription: "Combine service with spectacle. Our LED Champagne Skirts feature stunning, illuminated structures that hold champagne flutes, allowing hostesses to serve guests while glowing in the venue's color scheme. A perfect welcome act for galas and VIP entrances.",
        glow: "hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] border-yellow-500/20",
        rarity: "Premium Collection",
        image: "/images/char_led_champagne_hero.png",
        gallery: ["/images/char_led_champagne_hero.png"],
        accentColor: "#FFD700"
    },
    {
        slug: "teddy-monster",
        name: "Teddy Monster",
        category: "Plush Surrealism",
        description: "A chaotic, tactile explosion of hundreds of real plush toys. Designed for maximum guest engagement and high-energy movement.",
        longDescription: "Unpredictable, vibrant, and incredibly tactile, the Teddy Monster is a fan favorite. This character is constructed from hundreds of vintage and designer plush toys, creating a massive, fuzzy silhouette that demands attention. Their performance is focused on high-energy interaction, playful disruptions, and massive social media appeal. Perfect for brand activations that want to break the mold and create a truly viral moment.",
        glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] border-secondary/20",
        rarity: "Limited Edition",
        image: "/images/char_teddy_monster_premium_v2.png",
        gallery: [
            "/images/teddy_01.jpg",
            "/images/teddy_02.jpg",
            "/images/teddy_03.jpg",
            "/images/teddy_04.jpg",
            "/images/teddy_05.jpg"
        ],
        videoUrl: "https://www.instagram.com/p/DSWmzC8Csdo/",
        accentColor: "#EC4899"
    },
    {
        slug: "cosmic-girls",
        name: "Cosmic Girls",
        category: "Avant-Garde Fashion",
        description: "High-fashion extraterrestrial aesthetics featuring iridescent sequin bodysuits and holographic helmets.",
        longDescription: "A clean, sophisticated take on sci-fi performance art. The Cosmic Girls bring a high-fashion edge to the roster, combining sleek iridescent textures with custom holographic headpieces. Their movement is fluid, geometric, and otherworldly. Most effective in sleek, modern venues where their metallic surfaces can pick up the ambient lighting design, they represent the future of luxury event hosting.",
        glow: "hover:shadow-[0_0_30px_rgba(0,245,212,0.3)] border-accent/20",
        rarity: "Series V",
        image: "/images/char_cosmic_girls_premium_v2.png",
        gallery: [
            "/images/char_cosmic_girls_gallery_1.jpg",
            "/images/char_cosmic_girls_gallery_2.jpg",
            "/images/char_cosmic_girls_gallery_3.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=0CI-SoZHNUs",
        accentColor: "#00F5D4"
    },
    {
        slug: "boombox-heads",
        name: "Boombox Heads",
        category: "Retro-Future Fusion",
        description: "Walking sound systems with integrated speakers and urban dance choreography.",
        longDescription: "Boombox Heads are the high-decibel counterparts to our LED roster. Featuring functional-looking oversized vintage boombox headpieces with integrated lighting and high-energy hip-hop movement, they are designed to bring the party directly to the guests. Perfect for festival-style events and energetic brand activations.",
        glow: "hover:shadow-[0_0_30px_rgba(255,100,0,0.3)] border-primary/20",
        rarity: "Signature Act",
        image: "/images/char_boombox_heads_premium_retry.png",
        gallery: [
            "/images/char_boombox_gallery_1.jpg",
            "/images/char_boombox_gallery_2.jpg",
            "/images/char_boombox_gallery_3.jpg",
            "/images/char_boombox_gallery_4.jpg",
            "/images/char_boombox_gallery_5.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=GKNoDGc6S14",
        accentColor: "#FF6400"
    },
    {
        slug: "the-faces",
        name: "The Faces",
        category: "Future Tech",
        description: "Interactive digital characters featuring high-resolution screen faces for personalized messaging.",
        longDescription: "The Faces represent the peak of personalized event branding. These characters feature high-resolution screen headpieces that can display live guest selfies, custom brand messages, or synchronized digital art. They are the ultimate interactive ambassadors for tech conferences and futuristic product launches.",
        glow: "hover:shadow-[0_0_30px_rgba(7,182,213,0.3)] border-primary/20",
        rarity: "Tech Limited",
        image: "/images/char_the_faces_hero_v2.png",
        gallery: [
            "/images/char_the_faces_hero_v2.png",
            "/images/char_the_faces_2.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=6TtHB4N7bXU",
        accentColor: "#07B6D5"
    },
    {
        slug: "led-skaters",
        name: "LED Skaters",
        category: "Future Tech",
        description: "High-speed light performers on illuminated skates, creating light-trails through the venue.",
        longDescription: "LED Skaters combine the fluidity of roller dance with the visual impact of programmable LEDs. They weave through crowd spaces, leaving trails of light and interacting with guests at high speed. It's a dynamic, high-energy act that excels in large, open-concept venues and sleek modern warehouses.",
        glow: "hover:shadow-[0_0_30px_rgba(0,245,212,0.3)] border-accent/20",
        rarity: "Premium Collection",
        image: "/images/char_led_skaters_premium.png",
        gallery: ["/images/char_led_skaters_premium.png"],
        accentColor: "#00F5D4"
    },
    {
        slug: "humanoids",
        name: "AI Humanoids",
        category: "Future Tech",
        description: "Hyper-realistic robotic performers with precision mechanical movement and metallic detailing.",
        longDescription: "Our Humanoids are a masterclass in robotic character movement. With finishes ranging from polished chrome to matte-carbon tech, they provide a hauntingly realistic android presence. Their movement is calculated, precise, and mesmerizing, making them ideal for high-end automotive launches and aerospace exhibitions.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] border-white/10",
        rarity: "Signature Act",
        image: "/images/char_ai_humanoids_premium.png",
        gallery: [
            "/images/char_humanoids_1.jpg",
            "/images/char_humanoids_2.jpg",
            "/images/char_humanoids_3.jpg",
            "/images/char_humanoids_4.jpg",
            "/images/char_humanoids_5.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=7Bbx15fyTG4",
        accentColor: "#FFFFFF"
    },
    {
        slug: "pom-pom-monsters",
        name: "Pom Pom Monsters",
        category: "High Fantasy",
        description: "Vibrant, tactile explosions of color and texture designed for festive engagement.",
        longDescription: "The Pom Pom Monsters are high-energy, colorful creatures that demand to be touched and photographed. Constructed from thousands of hand-tied yarn poms, they bring a whimsical, tactile joy to any festive activation. They are particularly effective in retail spaces and family-friendly luxury events in Dubai and Abu Dhabi.",
        glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] border-secondary/20",
        rarity: "Limited Edition",
        image: "/images/char_pompom_monsters_uploaded.jpg",
        gallery: [
            "/images/char_pompom_monsters_1.jpg",
            "/images/char_pompom_monsters_2.jpg",
            "/images/char_pompom_monsters_3.jpg",
            "/images/char_pompom_monsters_4.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=LjAH_vH5pgM",
        accentColor: "#EC4899"
    },
    {
        slug: "inflatables",
        name: "Organic Inflatables",
        category: "High Fantasy",
        description: "Bespoke architectural inflatable costumes that change shape and size in real-time.",
        longDescription: "Our organic inflatables are moving sculptures. These costumes use internal air systems to expand and contract, creating a biological, breathing presence. They are surreal, massive, and incredibly lightweight, allowing for a level of scale and movement that traditional costumes cannot achieve.",
        glow: "hover:shadow-[0_0_30px_rgba(0,245,212,0.3)] border-accent/20",
        rarity: "Series V",
        image: "/images/char_inflatables_premium.png",
        gallery: ["/images/char_inflatables_premium.png"],
        accentColor: "#00F5D4"
    },
    {
        slug: "slinky-man",
        name: "The Slinky Man",
        category: "High Fantasy",
        description: "A surreal, gravity-defying creature that stretches and coils through the environment.",
        longDescription: "Inspired by the classic physics toy but elevated to high-end performance art, the Slinky Man is a kinetic masterpiece. Capable of stretching over 10 feet and coiling into a compact sphere, this character provides a mesmerizing study in shape and motion that captivates audiences of all ages.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] border-light/10",
        rarity: "Premium Collection",
        image: "/images/char_slinky_man_premium.png",
        gallery: [
            "/images/char_slinky_man_1.jpg",
            "/images/char_slinky_man_2.jpg",
            "/images/char_slinky_man_3.jpg",
            "/images/char_slinky_man_4.jpg",
            "/images/char_slinky_man_5.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=bTd3Uoww-k4",
        accentColor: "#FFFFFF"
    },
    {
        slug: "golden-mirror",
        name: "Golden Mirror Dancers",
        category: "Glamour & Mirror",
        description: "The gold-standard in luxury roaming, featuring hand-cut 24k-effect mirror facets.",
        longDescription: "The Golden Mirror family is the ultimate progression of our mirror concept. Using custom gold-mirrored geometric shards, they create a warm, opulent light reflection that is perfect for royal weddings and high-end VIP galas. They represent the peak of luxury entertainment aesthetic in the UAE.",
        glow: "hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] border-yellow-500/20",
        rarity: "Ultra-Premium",
        image: "/images/char_golden_mirror_premium.png",
        gallery: [
            "/images/char_golden_mirror_1.jpg",
            "/images/char_golden_mirror_2.jpg",
            "/images/char_golden_mirror_3.jpg",
            "/images/char_golden_mirror_4.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=HsiaixESdg0",
        accentColor: "#FFD700"
    },
    {
        slug: "disco-ball-heads",
        name: "Disco Ball Heads",
        category: "Glamour & Mirror",
        description: "Walking disco balls that turn any room into a 360-degree light show.",
        longDescription: "Our Disco Ball Heads are high-impact party starters. Featuring perfectly spherical, multi-faceted mirrored headpieces, they capture and amplify every light source in the venue. They are the ultimate connection between high-fashion roaming and high-energy nightlife entertainment.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] border-white/20",
        rarity: "Premium Collection",
        image: "/images/char_disco_heads_premium.png",
        gallery: [
            "/images/char_disco_ball_1.jpg",

            "/images/char_disco_ball_3.jpg",
            "/images/char_disco_ball_4.jpg",
            "/images/char_disco_ball_5.jpg"
        ],
        videoUrl: "https://www.youtube.com/watch?v=SnnHjSdVVAc",
        accentColor: "#FFFFFF"
    },
    {
        slug: "breaking-monkeys",
        name: "Breaking Monkeys",
        category: "Street & Breakdance",
        description: "High-energy breakdancing monkeys bringing an urban jungle vibe to the party.",
        longDescription: "Our Breaking Monkeys are a crowd favorite, combining top-tier breakdancing skills with hilarious, high-energy character performance. Dressed in colorful vintage tracksuits and realistic masks, they bring a chaotic, fun, and impressive energy to any event. Perfect for pumping up the dance floor, roaming interactions, and creating viral social media moments.",
        glow: "hover:shadow-[0_0_30px_rgba(255,165,0,0.3)] border-orange-500/20",
        rarity: "Premium Collection",
        image: "/images/char_breaking_monkeys_1.jpg",
        gallery: [
            "/images/char_breaking_monkeys_1.jpg",
            "/images/char_breaking_monkeys_2.jpg",
            "/images/char_breaking_monkeys_3.jpg",
            "/images/char_breaking_monkeys_4.jpg",
            "/images/char_breaking_monkeys_5.jpg"
        ],
        accentColor: "#FFA500"
    },
    // --- Mirror World Additions ---


    {
        slug: "mirror-animals",
        name: "Mirror Animals",
        category: "Mirror World",
        description: "Geometric mirror variations featuring animal masks including Unicorns.",
        longDescription: "From majestic Unicorns to wild jungle creatures, our Mirror Animals collection brings a geometric, reflective twist to the animal kingdom. Perfect for enchanted forest themes or avant-garde nature activations.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] border-light/20",
        rarity: "Premium Collection",
        image: "/images/char_mirror_family_premium.png", // Placeholder
        gallery: ["/images/char_mirror_family_premium.png"],
        accentColor: "#FFFFFF"
    },

    // --- Crazy & Visual Additions ---
    {
        slug: "colorful-pompoms-woman",
        name: "Colorful Pompoms Woman",
        category: "Crazy & Visual",
        description: "A stylized, feminine version of the fringe monsters.",
        longDescription: "Vibrant, playful, and high-fashion. The Colorful Pompoms Woman combines the tactile fun of our monster series with a chic, editorial silhouette. A perfect walking photo opportunity.",
        glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] border-secondary/20",
        rarity: "Limited Edition",
        image: "/images/char_pompom_monsters_uploaded.jpg", // Placeholder
        gallery: ["/images/char_pompom_monsters_uploaded.jpg"],
        accentColor: "#EC4899"
    },
    {
        slug: "inflatable-gorilla",
        name: "Inflatable Gorilla",
        category: "Crazy & Visual",
        description: "Giant inflatable characters for maximum attention.",
        longDescription: "Impossible to miss. Our Giant Inflatable Gorillas dominate the space, providing a massive visual anchor for festivals, large-scale outdoor events, and high-impact brand activations.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] border-light/20",
        rarity: "Standard Act",
        image: "/images/char_gorilla_1.jpg",
        gallery: [
            "/images/char_gorilla_1.jpg",
            "/images/char_gorilla_2.jpg",
            "/images/char_gorilla_3.jpg",
            "/images/char_gorilla_4.jpg",
            "/images/char_gorilla_5.jpg"
        ],
        videoUrl: "https://youtu.be/P4uHq3zscig",
        accentColor: "#FFFFFF"
    },
    {
        slug: "the-shamans",
        name: "The Shamans",
        category: "Crazy & Visual",
        description: "Mystical and tribal aesthetic with hypnotic performances.",
        longDescription: "Channeling ancient energy through modern design. The Shamans feature intricate tribal costuming, ritualistic movement, and an aura of mystery. Ideal for desert events, beach clubs, and bohemian luxury themes.",
        glow: "hover:shadow-[0_0_30px_rgba(255,165,0,0.3)] border-orange-500/20",
        rarity: "Premium Collection",
        image: "/images/char_shamans_1.jpg",
        gallery: [
            "/images/char_shamans_1.jpg",
            "/images/char_shamans_2.jpg",
            "/images/char_shamans_3.jpg",
            "/images/char_shamans_4.jpg",
            "/images/char_shamans_5.jpg"
        ],
        accentColor: "#FFA500"
    },
    {
        slug: "the-hedges",
        name: "The Hedges",
        category: "Crazy & Visual",
        description: "Living bushes for camouflage and garden-themed surprises.",
        longDescription: "The ultimate camouflage act. These performers blend seamlessly into garden environments, posing as topiary bushes before surprising guests with sudden, playful movement. A classic icebreaker for outdoor receptions.",
        glow: "hover:shadow-[0_0_30px_rgba(0,255,0,0.2)] border-green-500/20",
        rarity: "Standard Act",
        image: "/images/char_hedges_1.jpg",
        gallery: [
            "/images/char_hedges_1.jpg",
            "/images/char_hedges_2.png",
            "/images/char_hedges_3.jpg",
            "/images/char_hedges_4.jpg",
            "/images/char_hedges_5.jpg"
        ],
        accentColor: "#00FF00"
    },
    {
        slug: "football-head",
        name: "Football Head",
        category: "Crazy & Visual",
        description: "The perfect ball-head character for sporting events.",
        longDescription: "Direct, fun, and thematic. The Football Head character is a walking celebration of the sport, engaging fans with ball tricks and high-energy interactions. Essential for stadium activations and fan zones.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] border-light/20",
        rarity: "Standard Act",
        image: "/images/char_disco_heads_premium.png", // Placeholder
        gallery: ["/images/char_disco_heads_premium.png"],
        accentColor: "#FFFFFF"
    },
    {
        slug: "smileys",
        name: "Smileys",
        category: "Crazy & Visual",
        description: "Giant emoji heads paired with elegant black suits.",
        longDescription: "Iconic digital expression brought to life. The Smileys feature oversized, recognizable emoji heads atop sharp formal wear, creating a surreal and instantly shareable visual contrast.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,0,0.3)] border-yellow-400/20",
        rarity: "Pop Culture",
        image: "/images/char_disco_heads_premium.png", // Placeholder
        gallery: ["/images/char_disco_heads_premium.png"],
        accentColor: "#FFFF00"
    },

    // --- Urban & High Energy Additions ---
    {
        slug: "breakdance-crew",
        name: "Breakdance Crew",
        category: "Urban & High Energy",
        description: "Human dancers with a retro Adidas (Old School) aesthetic.",
        longDescription: "Old school cool. Our Breakdance Crew brings the authentic B-Boy style with vintage tracksuits, boomboxes, and power moves. A high-energy injection of street culture.",
        glow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] border-light/20",
        rarity: "Standard Act",
        image: "/images/char_breaking_monkeys_1.jpg", // Placeholder
        gallery: ["/images/char_breaking_monkeys_1.jpg"],
        videoUrl: "https://www.youtube.com/watch?v=r73Nt3K2Bjs",
        accentColor: "#FFFFFF"
    },

    {
        slug: "roller-skaters",
        name: "Roller Skaters",
        category: "Urban & High Energy",
        description: "Themed skaters including LED/Neon, Teddy Skaters, and Barbie Orange Camo.",
        longDescription: "Fluid motion on wheels. Our roster of Roller Skaters includes various themes to match your event, from high-tech LED suits to playful plush costumes and vibrant retro Barbie aesthetics.",
        glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] border-secondary/20",
        rarity: "Premium Collection",
        image: "/images/char_led_skaters_premium.png",
        gallery: ["/images/char_led_skaters_premium.png"],
        accentColor: "#EC4899"
    },
    {
        slug: "led-dancers",
        name: "LED Dancers",
        category: "Urban & High Energy",
        description: "Choreographed light-up suits designed for dark environments.",
        longDescription: "Painting with light. Our LED Dancers use programmable light suits to create synchronized visual patterns in the dark. A perfect fusion of technology and dance for nightclub environments.",
        glow: "hover:shadow-[0_0_30px_rgba(0,245,212,0.3)] border-accent/20",
        rarity: "Signature Act",
        image: "/images/char_led_skaters_premium.png", // Placeholder
        gallery: ["/images/char_led_skaters_premium.png"],
        accentColor: "#00F5D4"
    }
]
