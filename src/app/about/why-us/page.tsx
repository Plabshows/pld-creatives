"use client";

import { motion } from "framer-motion";
import { Star, Award, Microscope, Zap, ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import SectionSeparator from "@/components/SectionSeparator";
import Image from "next/image";

const values = [
    {
        title: "The Authentic Originators",
        description: "We are the pioneers who defined the interactive show culture. We don't follow trends; we created the blueprint that others now follow.",
        icon: Zap,
        color: "text-primary"
    },
    {
        title: "20+ Years of Ibiza Legacy",
        description: "Two decades engineering the most iconic shows on the White Isle. We bring 20 years of expertise from the world's most demanding entertainment capital.",
        icon: Star,
        color: "text-secondary"
    },
    {
        title: "Bespoke Costume Couture",
        description: "Every character in our roster features original, hand-crafted costumes designed in our studio to ensure a unique, museum-quality aesthetic.",
        icon: Award,
        color: "text-accent"
    },
    {
        title: "Precision Show Logic",
        description: "We don't just 'roam'. Every performance follows a precision-engineered show flow, coordinated with your event's specific pulse and timing.",
        icon: Microscope,
        color: "text-primary"
    }
];

export default function WhyUs() {
    return (
        <main className="relative bg-dark text-light min-h-screen overflow-x-hidden">
            <Navbar />
            <div className="noise-overlay" />

            {/* Hero Section */}
            <section className="relative py-48 md:py-64 lg:py-80 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)] opacity-5" />
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-12"
                    >
                        <span className="section-tag text-primary mx-auto">The Lab Difference</span>
                        <h1 className="section-headline !max-w-none">
                            WHY <br /><span className="text-secondary italic">PERFORMANCE LAB?</span>
                        </h1>
                        <p className="section-description mx-auto max-w-3xl">
                            We are not a talent agency. We are a precision-engineered <br className="hidden md:block" /> entertainment engine focused on quality, original art, and high-impact legacy.
                        </p>
                    </motion.div>
                </div>
            </section>

            <SectionSeparator />

            {/* Core Values Grid */}
            <section className="py-48 md:py-64 lg:py-80 bg-dark/30">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-20">
                        {values.map((value, idx) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative p-16 md:p-20 rounded-[80px] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 hover:border-primary/20 transition-all duration-700 flex flex-col items-center text-center"
                            >
                                <div className={`w-24 h-24 rounded-3xl bg-white/5 flex items-center justify-center mb-12 border border-white/10 group-hover:scale-110 group-hover:bg-primary transition-all duration-700 ${value.color}`}>
                                    <value.icon size={40} />
                                </div>
                                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8 group-hover:text-primary transition-colors leading-none">
                                    {value.title}
                                </h3>
                                <p className="text-light/40 text-[15px] md:text-lg leading-relaxed font-medium italic px-6">
                                    "{value.description}"
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <SectionSeparator />

            {/* Quality & History Section */}
            <section className="py-48 md:py-64 lg:py-80">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col items-center text-center gap-24 lg:gap-32">
                        <div className="max-w-4xl space-y-12">
                            <div className="space-y-8">
                                <span className="section-tag text-secondary mx-auto">Ibiza & Dubai Heritage</span>
                                <h2 className="section-headline !max-w-none">
                                    THE ORIGINAL <br />SHOW ARCHITECTS
                                </h2>
                            </div>
                            <div className="grid md:grid-cols-2 gap-12 pt-10">
                                <div className="flex flex-col items-center gap-8 group">
                                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-xl">
                                        <Award className="text-primary group-hover:text-dark" size={28} />
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-xl font-black uppercase tracking-wide">Foundational Creators</h4>
                                        <p className="text-light/40 text-sm md:text-base italic font-medium max-w-[280px]">We lived the evolution of nightlife. From the underground clubs of Ibiza to the luxury rooftops of Dubai.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-8 group">
                                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-xl">
                                        <Zap className="text-primary group-hover:text-dark" size={28} />
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-xl font-black uppercase tracking-wide">Elite Show Curation</h4>
                                        <p className="text-light/40 text-sm md:text-base italic font-medium max-w-[280px]">Over 200 bespoke productions engineered for the world's most demanding hospitality brands.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full max-w-2xl relative">
                            <div className="aspect-square rounded-[100px] bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 border border-white/5 flex items-center justify-center p-20 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-1000">
                                <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />
                                <div className="relative z-10 text-center space-y-8">
                                    <div className="text-8xl md:text-[160px] font-black tracking-tighter text-primary drop-shadow-[0_0_50px_rgba(7,182,213,0.3)]">20+</div>
                                    <div className="text-xs md:text-sm font-black uppercase tracking-[0.8em] text-light/20">Years of Excellence</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <SectionSeparator />

            {/* CTA Section */}
            <section className="py-48 md:py-64 lg:py-80 overflow-hidden bg-dark/30">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-5xl mx-auto p-16 md:p-32 rounded-[100px] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)] opacity-0 group-hover:opacity-10 transition-opacity duration-1000" />
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16 leading-tight"> Ready to elevate <br className="md:hidden" /> your venue?</h2>
                        <Link
                            href="/#contact"
                            className="inline-flex h-20 px-16 items-center justify-center rounded-full bg-primary text-dark font-black uppercase tracking-[0.2em] text-xs glow-primary transition-all hover:scale-105 active:scale-95"
                        >
                            Start Project
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-dark pt-32 pb-20 px-6 overflow-hidden relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10" />
                <div className="container mx-auto">
                    <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-20">
                        <div className="flex flex-col items-center gap-6">
                            <div className="relative w-48 h-12 transition-all duration-500 group-hover:scale-105">
                                <Image
                                    src="/images/logo.png"
                                    alt="Performance Lab Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-center gap-4">
                                    <div className="h-px w-8 bg-primary/30" />
                                    <p className="text-primary text-[10px] font-black tracking-[0.8em] uppercase opacity-80">DUBAI • IBIZA</p>
                                    <div className="h-px w-8 bg-primary/30" />
                                </div>
                            </div>
                        </div>
                        <p className="text-light/40 max-w-2xl mx-auto font-medium leading-relaxed text-lg tracking-tight">
                            Premiere interactive entertainment agency specializing in high-impact immersive characters and performances across the UAE.
                        </p>
                    </div>
                </div>

                <div className="pt-16 flex flex-col items-center gap-12">
                    <div className="text-light/5 text-[9px] font-black uppercase tracking-[1em] text-center">
                        © 2026 PERFORMANCE LAB. PRECISION ENGINEERED ENTERTAINMENT.
                    </div>
                </div>
            </footer>
        </main>
    );
}
