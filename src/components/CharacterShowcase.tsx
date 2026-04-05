"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Character {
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

interface CharacterShowcaseProps {
    limit?: number;
}

export default function CharacterShowcase({ limit }: CharacterShowcaseProps) {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCharacters = async () => {
            const { data, error } = await supabase
                .from("pld_characters")
                .select("*")
                .eq("is_published", true)
                .order("created_at", { ascending: true });

            if (data && !error) {
                const formattedOptions = data.map((char) => ({
                    slug: char.slug,
                    name: char.name,
                    category: char.category,
                    description: char.description,
                    longDescription: char.long_description,
                    glow: char.glow,
                    rarity: char.rarity,
                    image: char.image,
                    gallery: char.gallery,
                    videoUrl: char.video_url,
                    accentColor: char.accent_color,
                }));
                setCharacters(formattedOptions);
            } else if (error) {
                console.error("Error fetching characters:", error.message);
            }
            setLoading(false);
        };

        fetchCharacters();
    }, []);

    const displayedCharacters = limit ? characters.slice(0, limit) : characters;

    return (
        <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 flex flex-col items-center text-center gap-6"
            >
                <div className="relative">
                    <span className="section-tag text-primary mx-auto">The Catalog</span>
                    <h2 className="section-headline">
                        CHARACTER <br /><span className="text-primary italic">LAB</span>
                    </h2>
                </div>
                <p className="section-description mx-auto">
                    Designed in Ibiza. Engineered for Dubai. <br />
                    <span className="text-light/70 font-semibold italic">A curated collection of sentient art designed to transform environments.</span>
                </p>
            </motion.div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <Loader className="w-10 h-10 text-primary animate-spin opacity-50" />
                </div>
            ) : (
                <div className="grid gap-10 md:gap-14 lg:grid-cols-3 xl:grid-cols-3 xl:gap-16">
                    {displayedCharacters.map((char, index) => (
                        <Link key={char.slug} href={`/characters/${char.slug}`}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative flex flex-col h-full overflow-hidden rounded-[40px] border border-light/5 bg-surface/50 backdrop-blur-xl transition-all duration-700 hover:border-primary/30 cursor-pointer float-effect"
                                style={{ animationDelay: `${index * 0.5}s` }}
                            >
                                {/* Realistic Card Texture */}
                                <div className="absolute inset-0 z-0 bg-grid-white opacity-10" />

                                {/* Character Image - Optimized Framing */}
                                <div className="relative aspect-[3/4] overflow-hidden">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full w-full bg-cover bg-[center_top] transition-all duration-700 grayscale group-hover:grayscale-0"
                                        style={{ backgroundImage: `url(${char.image})` }}
                                    />

                                    {char.videoUrl && (
                                        (char.videoUrl.includes('youtube.com') || char.videoUrl.includes('youtu.be')) ? (
                                            <iframe
                                                src={`https://www.youtube.com/embed/${char.videoUrl.split('v=')[1]?.split('&')[0]}?autoplay=1&mute=1&loop=1&playlist=${char.videoUrl.split('v=')[1]?.split('&')[0]}&controls=0&showinfo=0&rel=0&enablejsapi=1`}
                                                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                title="Character Video"
                                            />
                                        ) : char.videoUrl.includes('instagram.com') ? (
                                            <iframe
                                                src={`${char.videoUrl.split('?')[0].replace(/\/$/, "")}/embed`}
                                                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                                allow="encrypted-media"
                                                title="Instagram Video"
                                                scrolling="no"
                                                frameBorder="0"
                                            />
                                        ) : (
                                            <video
                                                src={char.videoUrl}
                                                muted
                                                loop
                                                playsInline
                                                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                                onMouseEnter={(e) => e.currentTarget.play()}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.pause();
                                                    e.currentTarget.currentTime = 0;
                                                }}
                                            />
                                        )
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent pointer-events-none" />

                                    {/* Series Tag */}
                                    <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 backdrop-blur-md z-10">
                                        <div className="h-1 w-1 rounded-full bg-primary" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-light">{char.rarity}</span>
                                    </div>
                                </div>

                                <div className="relative z-10 p-10 flex-grow flex flex-col">
                                    <div className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                                        {char.category}
                                    </div>
                                    <h3 className="mb-6 text-4xl font-black text-light group-hover:text-primary transition-colors tracking-tighter leading-none">
                                        {char.name}
                                    </h3>
                                    <p className="text-light/40 text-sm font-medium leading-relaxed mb-8">
                                        {char.description}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between border-t border-light/5 pt-6">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-light/20">Specs & Tech</span>
                                        <ExternalLink size={14} className="text-light/20 group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            )}

            {limit && characters.length > limit && !loading && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 flex justify-center"
                >
                    <Link
                        href="/characters"
                        className="group relative px-12 py-5 rounded-full bg-surface border border-white/5 overflow-hidden transition-all hover:border-primary/50"
                    >
                        <div className="relative z-10 flex items-center gap-4">
                            <span className="text-[12px] font-black uppercase tracking-[0.4em] text-light group-hover:text-primary transition-colors">
                                View Full Roster
                            </span>
                            <div className="w-8 h-px bg-primary/30 group-hover:w-12 transition-all" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                    </Link>
                </motion.div>
            )}
        </div>
    );
}
