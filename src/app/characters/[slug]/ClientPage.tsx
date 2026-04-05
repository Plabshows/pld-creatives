"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Play, Sparkles, Zap, Shield, Camera } from "lucide-react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { characters } from "@/data/characters";
import { useRef } from "react";
import SectionSeparator from "@/components/SectionSeparator";

export default function CharacterPage() {
    const params = useParams();
    const character = characters.find((c) => c.slug === params.slug);
    const containerRef = useRef<HTMLDivElement>(null);

    if (!character) {
        notFound();
    }

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

    return (
        <main ref={containerRef} className="relative bg-dark text-light min-h-screen overflow-x-hidden">
            <div className="noise-overlay" />

            {/* Premium Header/Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 pointer-events-none">
                <div className="container mx-auto flex justify-between items-center">
                    <Link href="/characters" className="pointer-events-auto group flex items-center gap-4 px-6 py-3 rounded-full bg-black/20 border border-white/5 backdrop-blur-xl hover:border-primary/50 transition-all">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Back to Roster</span>
                    </Link>
                    <div className="pointer-events-auto hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-black/20 border border-white/5 backdrop-blur-xl">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">PERFORMANCE LAB</span>
                        <div className="w-px h-4 bg-white/10" />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-light/40">{character.category}</span>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="absolute inset-0 z-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[3s] scale-105"
                        style={{ backgroundImage: `url(${character.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-dark/60" />
                </motion.div>

                <div className="container relative z-10 px-6 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl flex flex-col items-center"
                    >
                        <span className="inline-block px-4 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-8">
                            {character.category}
                        </span>
                        <h1 className="text-7xl md:text-[12rem] font-black text-light uppercase tracking-tighter leading-[0.8] mb-12 text-editorial">
                            {character.name.split(' ')[0]} <br />
                            <span className="italic text-primary" style={{ color: character.accentColor }}>{character.name.split(' ').slice(1).join(' ')}</span>
                        </h1>
                        <p className="text-xl md:text-3xl text-light/80 font-medium leading-relaxed max-w-2xl mx-auto">
                            {character.description}
                        </p>
                    </motion.div>
                </div>


            </section>



            <SectionSeparator />

            {/* Immersive Video/Content Section */}
            <section className="relative py-48 md:py-64 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12 text-center lg:text-left flex flex-col items-center lg:items-start"
                        >
                            <div className="space-y-6 flex flex-col items-center lg:items-start">
                                <h2 className="text-4xl md:text-6xl font-black text-light uppercase tracking-tighter">
                                    THE <span className="italic text-primary">NARRATIVE</span>
                                </h2>
                                <div className="w-24 h-1 bg-primary" style={{ backgroundColor: character.accentColor }} />
                            </div>
                            <p className="text-lg md:text-xl text-light/70 font-medium leading-relaxed">
                                {character.longDescription}
                            </p>
                            <div className="grid grid-cols-2 gap-8 pt-8">
                                {[
                                    { icon: Zap, label: "Energy Level", value: "High Impact" },
                                    { icon: Sparkles, label: "Visual Style", value: character.category },
                                    { icon: Shield, label: "Protocol", value: "Premium" },
                                    { icon: Camera, label: "Visuals", value: "Sentient Art" },
                                ].map((spec, i) => (
                                    <div key={i} className="flex flex-col gap-2">
                                        <spec.icon size={20} className="text-primary" style={{ color: character.accentColor }} />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-light/60">{spec.label}</span>
                                        <span className="text-sm font-bold text-light">{spec.value}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-video rounded-[40px] overflow-hidden border border-white/5 group"
                        >
                            {character.videoUrl && (character.videoUrl.includes('youtube.com') || character.videoUrl.includes('youtu.be')) ? (
                                <iframe
                                    src={`https://www.youtube.com/embed/${character.videoUrl.split('v=')[1]?.split('&')[0]}?autoplay=1&mute=1&loop=1&playlist=${character.videoUrl.split('v=')[1]?.split('&')[0]}&controls=0&showinfo=0&rel=0`}
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 aspect-video pointer-events-none"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    title="Character Video"
                                />
                            ) : character.videoUrl ? (
                                <video
                                    src={character.videoUrl}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                                />
                            ) : (
                                <div className="w-full h-full bg-surface flex items-center justify-center">
                                    <Play size={48} className="text-primary/20" />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent pointer-events-none" />

                        </motion.div>
                    </div>
                </div>
            </section>



            <SectionSeparator />

            {/* Gallery Section */}
            <section className="relative py-48 bg-dark/50">
                <div className="container mx-auto px-6">
                    <div className="mb-24 flex flex-col items-center text-center gap-6">
                        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px]">Visual Archive</span>
                        <h2 className="text-5xl md:text-8xl font-black text-light uppercase tracking-tighter">GALLERY</h2>
                    </div>

                    <div className="columns-1 md:columns-2 gap-8 space-y-8">
                        {character.gallery.map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative rounded-[30px] overflow-hidden border border-white/5 group"
                            >
                                <img
                                    src={img}
                                    alt={`${character.name} view ${i + 1}`}
                                    className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>



            <SectionSeparator />

            {/* CTA */}
            <section className="relative py-48 bg-dark">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto space-y-12 flex flex-col items-center"
                    >
                        <h2 className="text-5xl md:text-7xl font-black text-light uppercase tracking-tighter leading-none text-center">
                            BOOK THE <br />
                            <span className="italic text-primary" style={{ color: character.accentColor }}>{character.name} EXPERIENCES</span>
                        </h2>
                        <Link
                            href="/#contact"
                            className="inline-flex h-20 items-center justify-center gap-4 rounded-full bg-primary px-12 font-black text-dark uppercase tracking-widest text-sm hover:scale-105 transition-transform glow-primary leading-none"
                            style={{ backgroundColor: character.accentColor }}
                        >
                            Request Technical Rider
                        </Link>
                    </motion.div>
                </div>
            </section>

        </main >
    );
}
