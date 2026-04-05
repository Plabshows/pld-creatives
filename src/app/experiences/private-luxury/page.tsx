"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Crown, Heart, Lock } from "lucide-react";
import SectionSeparator from "@/components/SectionSeparator";
import Navbar from "@/components/Navbar";


const solutions = [
    {
        title: "Luxury Private Parties",
        description: "Curating the extraordinary for intimacy. From milestone birthdays to secret garden soirées, we bring world-class talent to your private domain.",
        icon: Crown,
        image: "/images/act_djs_premium.png",
        hash: "parties"
    },
    {
        title: "Weddings & Wedding Weekends",
        description: "Crafting the soundtrack to your legacy. We orchestrate multi-day entertainment journeys that reflect your personal love story with cinematic precision.",
        icon: Heart,
        image: "/images/act_violin_premium.png",
        hash: "weddings"
    },
    {
        title: "VIP & Invite-Only Experiences",
        description: "Absolute discretion for the world's most discerning guests. Bespoke performances designed for high-security, high-privacy environments.",
        icon: Lock,
        image: "/images/act_gold_girls_premium.png",
        hash: "vip"
    }
];

export default function PrivateLuxuryPage() {
    return (
        <main className="bg-dark text-light min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark z-10" />
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/char_golden_mirror_premium.png"
                        alt="Private Luxury Entertainment"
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
                            Private <span className="text-primary">&</span> Luxury
                            <br />  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Experiences</span>
                        </h1>
                        <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-primary/80 max-w-2xl mx-auto">
                            Exclusivity. Discretion. Unrivaled Artistry.
                        </p>
                    </motion.div>
                </div>
            </section>

            <SectionSeparator />

            {/* Introduction */}
            <section className="py-40 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-10 leading-tight">
                        Discretion Meets <span className="text-primary">Spectacle</span>
                    </h2>
                    <p className="text-light/60 text-lg md:text-xl leading-relaxed font-medium">
                        In the world of private events, true luxury is found in flawless execution and uncompromised creativity. We produce intimate yet grand experiences—milestone celebrations, exclusive soirées, and invitation-only gatherings where every detail is calibrated to reflect your status and taste.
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
                        <span className="section-tag text-primary">Private Gallery</span>
                        <h2 className="section-headline text-center">Moments of <span className="text-primary italic">Awe</span></h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 h-[600px]">
                        <div className="col-span-1 row-span-2 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_gold_girls_premium.png"
                                alt="Luxury Wedding"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 text-xl font-black uppercase z-10">Wedding</div>
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_aerial_acts_premium.png"
                                alt="Private Party"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 text-xl font-black uppercase z-10">Private Party</div>
                        </div>
                        <div className="col-span-1 row-span-2 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_violin_premium.png"
                                alt="VIP Lounge"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 text-xl font-black uppercase z-10">VIP Lounge</div>
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden bg-white/5 group">
                            <Image
                                src="/images/act_sax_premium.png"
                                alt="Exclusive Event"
                                fill
                                className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 flex justify-center pb-40">
                <Link href="/#contact" className="h-20 px-12 rounded-full bg-primary flex items-center justify-center gap-4 text-dark font-black uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-2xl shadow-primary/20">
                    <span>Request Consultation</span>
                    <ArrowRight size={20} />
                </Link>
            </section>
        </main>
    );
}
