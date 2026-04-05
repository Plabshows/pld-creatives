"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { characters } from "@/data/characters";

export default function CharactersPage() {
    return (
        <main className="relative bg-dark text-light min-h-screen overflow-x-hidden pt-32 pb-48">
            <div className="noise-overlay" />

            {/* Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 pointer-events-none">
                <div className="container mx-auto">
                    <Link href="/" className="pointer-events-auto group inline-flex items-center gap-4 px-6 py-3 rounded-full bg-black/20 border border-white/5 backdrop-blur-xl hover:border-primary/50 transition-all">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Back Home</span>
                    </Link>
                </div>
            </nav>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-24 flex flex-col items-center text-center gap-8"
                >
                    <div className="relative">
                        <span className="section-tag text-primary mx-auto">The Archive</span>
                        <h1 className="section-headline !mb-0">
                            CHARACTER <br /><span className="text-secondary italic">LAB</span>
                        </h1>
                    </div>
                    <p className="section-description mx-auto max-w-2xl">
                        Design excellence meet architectural performance. Explore our collection of sentient art designed to transform environments.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {characters.map((char, index) => (
                        <Link key={char.slug} href={`/characters/${char.slug}`}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative flex flex-col h-full overflow-hidden rounded-[40px] border border-light/5 bg-surface/30 backdrop-blur-xl transition-all duration-700 hover:border-primary/30 cursor-pointer"
                            >
                                <div className="absolute inset-0 z-0 bg-grid-white opacity-5" />

                                <div className="relative aspect-[3/4] overflow-hidden">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full w-full bg-cover bg-center"
                                        style={{ backgroundImage: `url(${char.image})` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />

                                    <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 backdrop-blur-md">
                                        <div className="h-1 w-1 rounded-full bg-primary" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-light">{char.rarity}</span>
                                    </div>
                                </div>

                                <div className="relative z-10 p-8 flex-grow flex flex-col">
                                    <div className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                                        {char.category}
                                    </div>
                                    <h3 className="mb-4 text-3xl font-black text-light group-hover:text-primary transition-colors tracking-tighter leading-none">
                                        {char.name}
                                    </h3>
                                    <p className="text-light/40 text-xs font-medium leading-relaxed mb-6">
                                        {char.description}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between border-t border-light/5 pt-6">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-light/20">Operational Specs</span>
                                        <ExternalLink size={14} className="text-light/20 group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}

