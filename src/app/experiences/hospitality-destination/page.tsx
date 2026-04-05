"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Music, Sun, MapPin, Coffee } from "lucide-react";
import SectionSeparator from "@/components/SectionSeparator";
import Navbar from "@/components/Navbar";


const solutions = [
    {
        title: "Hotel & Resort Entertainment",
        description: "Defining venue identity through curated atmospheric performances. From lobby pianists to pool deck DJs, we ensure every touchpoint reinforces your brand.",
        icon: Coffee,
        image: "/images/act_sax_premium.png",
        hash: "hotels"
    },
    {
        title: "Nightlife & High-End Club Events",
        description: "Designing the pulse of the evening. High-energy characters, podium dancers, and immersive theatrical moments for the world's top venues.",
        icon: Music,
        image: "/images/act_gogo_dancers_premium.png",
        hash: "nightlife"
    },
    {
        title: "Beach Clubs & Daytime Events",
        description: "Elevating sun-soaked luxury. Sophisticated musical curation and roaming characters that enhance the guest experience without intruding.",
        icon: Sun,
        image: "/images/act_percussionists_premium.png",
        hash: "beach-clubs"
    },
    {
        title: "Destination & City Events",
        description: "Large-scale cultural activations that put destinations on the map. Parades, festivals, and public space interventions.",
        icon: MapPin,
        image: "/images/act_stilt_walkers_premium.png",
        hash: "city-events"
    }
];

export default function HospitalityDestinationPage() {
    return (
        <main className="bg-dark text-light min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark z-10" />
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/act_gogo_dancers_premium.png"
                        alt="Hospitality Entertainment"
                        fill
                        className="object-cover grayscale-0 opacity-40"
                        priority
                    />
                </div>

                <div className="absolute inset-0 bg-grid-white opacity-[0.03] z-0" />

                <div className="container relative z-20 mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-6">
                            Hospitality <span className="text-primary">&</span> Destination
                            <br />  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Experiences</span>
                        </h1>
                        <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-primary/80 max-w-2xl mx-auto">
                            Designing the Pulse of World-Class Venues
                        </p>
                    </motion.div>
                </div>
            </section>

            <SectionSeparator />

            {/* Introduction */}
            <section className="py-40 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-10 leading-tight">
                        Atmospheric <span className="text-primary">Mastery</span>
                    </h2>
                    <p className="text-light/60 text-lg md:text-xl leading-relaxed font-medium">
                        We specialize in designing the invisible—the energy of a space, the mood of a moment, the rhythm of the night. Our hospitality entertainment is calibrated for one purpose: to make guests never want to leave. From sunrise to last call, we orchestrate sensory experiences that define what it means to be in the right place at the right time.
                    </p>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className="py-40 bg-surface/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
                        {solutions.map((item, idx) => (
                            <div key={idx} id={item.hash} className="group relative p-6 rounded-[32px] bg-white/5 border border-white/5 hover:border-primary/20 transition-all duration-500 hover:bg-white/10 overflow-hidden flex flex-col h-[320px]">
                                <div className="absolute inset-0 z-0">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent" />
                                </div>

                                <div className="relative z-10 flex flex-col h-full mt-auto">
                                    <div className="mb-auto flex justify-end">
                                        <div className="p-2.5 rounded-full bg-white/10 text-primary backdrop-blur-sm">
                                            <item.icon size={20} />
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-black uppercase tracking-tight mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                                    <p className="text-light/70 leading-relaxed font-medium text-sm">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Placeholder */}
            <section className="py-40">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col items-center mb-16">
                        <span className="section-tag text-primary">Portfolio</span>
                        <h2 className="section-headline text-center">Venue <span className="text-primary italic">Integration</span></h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 h-[600px]">
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_gogo_dancers_premium.png"
                                alt="Beach Club"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 text-xl font-black uppercase z-10">Beach Club Series</div>
                        </div>
                        <div className="col-span-1 row-span-2 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_djs_premium.png"
                                alt="Residency Launch"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 text-xl font-black uppercase z-10">Residency Launch</div>
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_percussionists_premium.png"
                                alt="Live Performance"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_fire_shows_premium.png"
                                alt="Fire Show"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_stilt_walkers_premium.png"
                                alt="Roaming Entertainment"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 flex justify-center pb-40">
                <Link href="/#contact" className="h-20 px-12 rounded-full bg-primary flex items-center justify-center gap-4 text-dark font-black uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-2xl shadow-primary/20">
                    <span>Book Venue Talent</span>
                    <ArrowRight size={20} />
                </Link>
            </section>
        </main>
    );
}
