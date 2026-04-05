export interface Act {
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
    challenge?: string;
    solution?: string;
    impact?: string;
}

export const acts: Act[] = [
    {
        slug: "djs",
        title: "World-Class DJs",
        category: "Music & Sound",
        tagline: "Sonic architects for elite atmospheres.",
        description: "Curated DJs specializing in Ibiza-style house, deep melodic, and premium open-format sets.",
        longDescription: "Our DJs are more than just playlist curators; they are sound architects who understand the energy flow of a luxury event. From sunset beach club sessions to high-energy nightclub takeovers, we provide artists who have graced the decks of the world's most famous venues. Each set is tailored to the specific vibe of your brand and coordinated with our visual performers for a synchronized multisensory experience.",
        features: ["Ibiza & Dubai Resident Quality", "Live Hybrid Sets (DJ + Instruments)", "Bespoke Branding Integration", "Pro Sound Management"],
        image: "/images/act_djs_premium.png",
        accentColor: "#07B6D5",
        challenge: "A leading luxury beach club needed to elevate their sunset transition from chilled vibes to high-energy party without losing their sophisticated clientele.",
        solution: "We curated a lineup of specialized 'Sunset Architects'—DJs who master the art of the slow build. Integrating live saxophonists for organic texture.",
        impact: "Resident retention increased by 40% post-sunset, with F&B spend per head rising due to the prolonged dwell time."
    },
    {
        slug: "saxophonists",
        title: "Live Saxophonists",
        category: "Music & Sound",
        tagline: "Pure soul, amplified.",
        description: "Elegant and energetic live saxophone performances that bridge the gap between acoustic and digital.",
        longDescription: "Performance Lab saxophonists bring an undeniable human energy to any event. Specializing in 'Freestyle Improvisation' over house and lounge beats, they move through the crowd, interacting with guests and creating immersive musical moments. Whether it's a sophisticated cocktail reception or a high-energy dance floor peak, our sax artists deliver premium sound and visual style.",
        features: ["Wireless Roaming Performance", "LED Integrated Saxophones", "Custom Costume Coordination", "Session Musicians for Live Bands"],
        image: "/images/act_sax_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "violinists",
        title: "Electric Violinists",
        category: "Music & Sound",
        tagline: "Strings of the future.",
        description: "Avant-garde electric violin shows combining classical technique with futuristic visual presentation.",
        longDescription: "Our electric violinists redefine the concept of string performance. Using high-end electric instruments and often featuring integrated LED lighting, they provide a futuristic show that is as much about the visual spectacle as the music. From high-fashion runways to epic show openers, they bring a level of class and technological edge that fits perfectly into the Dubai luxury scene.",
        features: ["Custom LED Violins", "High-Fashion Aesthetics", "Cinematic Soundscapes", "Choreographed Stage Shows"],
        image: "/images/act_violin_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "percussionists",
        title: "High-Energy Percussion",
        category: "Music & Sound",
        tagline: "The primitive beat of the neon age.",
        description: "Explosive live percussion featuring tribal rhythms and futuristic LED drums.",
        longDescription: "Drums are the heartbeat of the show. Our percussionists bring a visceral, primal energy to the mix, often using transparent LED-lit drums that react to every strike. They specialize in 'High-Impact' performances that drive the energy of a dance floor or provide a powerful rhythmic backbone to a stage production.",
        features: ["Interactive LED Water Drums", "Roaming Percussion Sets", "Hybrid DJ Support", "Custom Branding on Drum Heads"],
        image: "/images/act_percussionists_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "live-bands",
        title: "Bespoke Live Bands",
        category: "Music & Sound",
        tagline: "Full-scale sonic impact.",
        description: "Custom-curated live bands ranging from sophisticated lounge jazz to high-voltage show bands.",
        longDescription: "We don't provide standard cover bands. We curate elite ensembles designed for specific event narratives. Whether it is a 'Future Soul' quartet with holographic visual backdrops or a high-energy party band with full brass and secondary dancers, our bands are engineered to provide a stadium-quality experience in a luxury event setting.",
        features: ["Multi-Genre Versatility", "Full Stage Production", "Bespoke Setlists", "High-Fashion Styling"],
        image: "/images/act_live_bands_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "gogo-dancers",
        title: "High-Fashion Gogo",
        category: "Dance & Stage",
        tagline: "Style in every step.",
        description: "Elite atmospheric dancers featuring museum-quality costumes and refined movement.",
        longDescription: "Our Gogo dancers represent the pinnacle of atmospheric movement. We move away from the generic to provide 'Couture Performance.' Every dancer is styled in hand-crafted costumes from our studio, designed to enhance the visual aesthetic of the venue. Their movement is calculated to create a vibe, not just fill space, serving as living art installations that define the energy of the night.",
        features: ["Original Costume Design", "Versatile Styles (Vogue, Commercial, Ethnic)", "Prop-Integrated Performance", "Synchronized Group Acts"],
        image: "/images/act_gogo_dancers_premium.png",
        accentColor: "#EC4899"
    },
    {
        slug: "choreographed-shows",
        title: "Choreographed Shows",
        category: "Dance & Stage",
        tagline: "Precision-engineered spectacle.",
        description: "High-impact choreographed stage productions customized for show openers and gala finales.",
        longDescription: "When you need a central showpiece, our choreographed productions deliver. We combine elite dancers, custom soundscapes, and often specialized props or technology to tell a story in 5 to 10 minutes of high-intensity movement. These shows are designed to capture 100% of guest attention and provide the defining 'Wow' moment of the event.",
        features: ["Custom Narrative Development", "Synchronized Visual Media", "Large-Scale Ensembles", "Acquatic & Aerial Integration Options"],
        image: "/images/act_choreographed_shows_premium.png",
        accentColor: "#EC4899"
    },
    {
        slug: "breakdance",
        title: "Urban Acrobatics",
        category: "Dance & Stage",
        tagline: "High-voltage kinetic energy.",
        description: "Elite B-Boys and acrobatic dancers performing gravity-defying urban movement.",
        longDescription: "Our urban dancers bring an explosive, athletic energy to the stage. This isn't just street dance; it's a high-precision acrobatic show. From headspins and power moves to synchronized floorwork, our breakdance teams are ideal for high-energy product launches, urban-themed activations, and high-impact show openers.",
        features: ["World-Class Power Movers", "Synchronized Floor Choreography", "Acrobatic Flips & Tricks", "Urban/Tech Aesthetics"],
        image: "/images/act_breakdance_premium_v2.png",
        videoUrl: "https://www.youtube.com/watch?v=r73Nt3K2Bjs",
        accentColor: "#EC4899"
    },
    {
        slug: "roller-dance",
        title: "Retro Roller Stars",
        category: "Dance & Stage",
        tagline: "Liquid motion on wheels.",
        description: "Sleek, atmospheric roller skating performances combining disco-glam with contemporary skill.",
        longDescription: "Roller dance brings a unique fluid energy that bridges the gap between roaming and stage performance. Our skaters move through the venue with effortless grace, performing spins, splits, and synchronized routines. It's a nostalgic yet futuristic act that works perfectly for expansive venues where they can utilize the full floor space.",
        features: ["LED Integrated Skates", "Disco & Retro Stylings", "Crowd Interaction", "Synchronized Group Formations"],
        image: "/images/act_roller_premium_v2.png",
        accentColor: "#EC4899"
    },
    {
        slug: "aerial-acts",
        title: "Aerial Spectacles",
        category: "Circus & Visuals",
        tagline: "Gravity is a choice.",
        description: "Breathtaking performances on silks, hoops, and custom structures in the sky.",
        longDescription: "Our aerialists turn the vertical space of your venue into a canvas of motion. Combining incredible strength with poetic grace, they perform high above the audience, creating a sense of wonder and awe. Every act is engineered with strict safety standards while maintaining a high-fashion, avant-garde aesthetic that fits the most exclusive galas.",
        features: ["Silks, Hoops, & Moon Acts", "Ambient Long-Set Performances", "High-Impact Show Openers", "Duo & Ensemble Formations"],
        image: "/images/act_aerial_acts_premium.png",
        accentColor: "#00F5D4"
    },
    {
        slug: "fire-shows",
        title: "Inferno Productions",
        category: "Circus & Visuals",
        tagline: "Taming the primal element.",
        description: "Epic pyrotechnic and fire manipulation shows featuring world-class technicians.",
        longDescription: "Fire is the ultimate elemental showstopper. Our fire team consists of certified performers who use fire fans, staffs, poi, and specialized pyrotechnic props to create a mesmerizing spectacle of heat and light. We specialize in safe but visually overwhelming shows that are perfect for outdoor gala dinners and beach club finales.",
        features: ["Certified Pyrotechnicians", "Multi-Prop Synchronized Logic", "Custom Soundtrack Integration", "Safe 'Indoor Fire' Options Available"],
        image: "/images/act_fire_shows_premium.png",
        videoUrl: "https://www.youtube.com/watch?v=D8cze5CQ-tY",
        accentColor: "#00F5D4"
    },
    {
        slug: "vr-graffiti",
        title: "VR Graffiti Art",
        category: "Circus & Visuals",
        tagline: "Digital streets, virtual paint.",
        description: "Interactive digital art where guests can spray virtual graffiti on a giant LED wall.",
        longDescription: "VR Graffiti is the ultimate high-tech icebreaker. We provide a giant digital wall where guests use 'virtual spray cans' to create art in real-time. It's safe, mess-free, and incredibly addictive, serving as a social magnet at brand activations and corporate exhibitions. Every creation can be instantly shared on social media with custom branding.",
        features: ["Real-Time Digital Spray Cans", "Giant LED Wall Integration", "Custom Brand Stencils", "Instant Social Media Exports"],
        image: "/images/act_vr_graffiti_premium.png",
        videoUrl: "https://www.youtube.com/watch?v=qa8c6VOLRRo",
        accentColor: "#00F5D4"
    },
    {
        slug: "live-painting",
        title: "Live Concept Art",
        category: "Circus & Visuals",
        tagline: "Creation as performance.",
        description: "Fine artists creating massive artworks in real-time as guests watch the journey.",
        longDescription: "Live painting transforms the static act of creation into a dynamic performance. Our artists work on large-scale canvases, often using neon or metallic paints that glow under UV light. Guests get to witness the evolution of a masterpiece over the course of the event, with the final artwork serving as a permanent legacy of the night.",
        features: ["Large-Scale Canvas Performance", "UV & Glow Paint Options", "Digital Live Painting (iPad)", "Speed Painting Shows"],
        image: "/images/act_live_painting_premium.png",
        accentColor: "#00F5D4"
    },
    {
        slug: "360-video-booth",
        title: "360º Video Matrix",
        category: "Circus & Visuals",
        tagline: "Every angle, captured.",
        description: "The ultimate content creation hub for high-end events and red carpet arrivals.",
        longDescription: "The 360º Video Booth is the definitive social media engine for modern luxury events. Guests step onto a platform and a high-speed camera captures them from every angle, creating a cinematic slow-motion video with instant music and branding integration. It's a high-impact branding tool that ensures your event lives on through a thousand social media shares.",
        features: ["High-Speed Cinematic Capture", "Instant Branding & Filters", "Custom Background Lighting", "Real-Time Digital Delivery"],
        image: "/images/act_360_video_booth_premium.png",
        accentColor: "#00F5D4"
    },
    {
        slug: "led-characters",
        title: "Neon Guardians",
        category: "Roaming Characters",
        tagline: "Light given life.",
        description: "Programmable LED characters featuring thousands of pixels for immersive brand interaction.",
        longDescription: "Our LED characters are sentient light installations. Featuring advanced programmable pixel suits, they can display specific brand colors, patterns, or even scrolling text. They are high-impact roaming assets that excel in dark or low-light environments, serving as beacons of interaction and futuristic style.",
        features: ["DMX Programmable LED Suits", "Brand Color Integration", "Synchronized Light Shows", "Stilt-Walking Formations Available"],
        image: "/images/act_led_characters_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "stilt-walkers",
        title: "Sky-High Icons",
        category: "Roaming Characters",
        tagline: "Dominate the horizon.",
        description: "Giant interactive characters reaching 10ft high in custom premium costumes.",
        longDescription: "Stilt walkers provide the essential vertical dimension to event entertainment. We move away from simple street performance to create massive icons of style. Our stilt characters feature couture costumes designed for maximum visual impact, ensuring that your event is visible from every corner of the venue. They are the ultimate ambassadors for large-scale festivals and luxury outdoor galas.",
        features: ["Bespoke Couture Stylings", "Theatrical Interaction", "Group Formations", "10ft Atmospheric Presence"],
        image: "/images/act_stilt_walkers_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "mirror-people",
        title: "Mirror People",
        category: "Roaming Characters",
        tagline: "Reflecting the vibe.",
        description: "Stunning performers covered in thousands of mirror facets, reflecting light and energy.",
        longDescription: "Our Mirror People are living disco balls, interacting with guests and reflecting the event's lighting and energy back into the crowd. Perfect for high-energy dance floors and futuristic themes.",
        features: ["Full Mirror Suits", "Light Reflection Interactions", "Futuristic Aesthetic", "Dance Floor Animation"],
        image: "/images/act_mirror_people_premium_new.png",
        videoUrl: "https://www.youtube.com/watch?v=f_hu0cw9dWI",
        accentColor: "#07B6D5"
    },
    {
        slug: "tv-heads",
        title: "TV Heads",
        category: "Roaming Characters",
        tagline: "Media in motion.",
        description: "Interactive characters with working screens for heads, displaying custom branding or abstract visual art.",
        longDescription: "TV Heads are a surreal and memorable addition to any tech-forward or avant-garde event. The screens can display logos, messages, or synchronized visual patterns.",
        features: ["Custom Video Content", "Brand Logo Display", "Surreal Interaction", "Tech-Forward Aesthetic"],
        image: "/images/char_tv_head_premium.png",
        accentColor: "#07B6D5"
    },
    {
        slug: "breaking-monkeys",
        title: "Breaking Monkeys",
        category: "Dance & Stage",
        tagline: "Urban jungle chaos.",
        description: "A crew of elite breakdancers in monkey personas, bringing high-energy street style.",
        longDescription: "Breaking Monkeys are more than just characters; they are a full-blown breakdance crew. They deliver high-power sets involving headspins, flips, and synchronized choreography, all while maintaining their mischievous monkey personas. This act is perfect for injecting a massive burst of energy into a party or serving as a unique show opener.",
        features: ["Elite Breakdance Skills", "Interactive Roaming", "Comedy & Improv", "Custom Tracksuits"],
        image: "/images/char_breaking_monkeys_1.jpg",
        accentColor: "#FFA500"
    }
];
