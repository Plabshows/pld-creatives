"use client";

import { motion } from "framer-motion";
import { useParams, notFound } from "next/navigation";
import { landings } from "@/data/landings";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
    const params = useParams();
    const landing = landings.find((l) => l.slug === params.slug);

    if (!landing) {
        // For the sake of the demo, if a landing isn't in the data, we'll create a generic one
        // but in a real app, you'd use notFound();
    }

    const title = landing?.title || params.slug?.toString().replace(/-/g, ' ');

    return (
        <main className="relative bg-dark text-light min-h-screen overflow-x-hidden">
            <div className="absolute inset-0 bg-grid-white opacity-5 z-0" />

            {/* SEO Optimized Hero */}
            <section className="relative pt-48 pb-32">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Premium Entertainment Agency UAE</span>
                        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-tight mb-8">
                            {title}
                        </h1>
                        <p className="text-xl md:text-3xl text-light/40 max-w-4xl mx-auto font-medium leading-relaxed">
                            {landing?.contentHero || "Providing high-impact entertainment solutions tailored for the most exclusive venues in Dubai and Abu Dhabi."}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Body / Expertise */}
            <section className="relative py-32 bg-surface">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">WHY <span className="text-primary italic">CHOOSE US</span></h2>
                            <p className="text-lg text-light/40 leading-relaxed">
                                {landing?.contentBody || "PLD Creatives specializes in creating immersive environments that resonate with high-end audiences. Our expertise in the UAE market ensures that every performance aligns with local luxury standards and cultural sensitivities."}
                            </p>
                            <div className="grid gap-4">
                                {["Bespoke Performance Design", "Technical Rider Management", "World-Class Artist Roster", "UAE Market Expertise"].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-dark/50 border border-white/5">
                                        <CheckCircle2 className="text-primary" />
                                        <span className="font-bold">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative aspect-video rounded-[40px] overflow-hidden">
                            <img src="/images/char_tv_head.png" alt="Hero performance" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-32">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-4xl mx-auto space-y-12">
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">ELEVATE YOUR EVENT</h2>
                        <div className="flex flex-col md:flex-row justify-center gap-6">
                            <Link href="/#contact" className="h-18 px-12 rounded-full bg-primary text-dark flex items-center justify-center font-black uppercase tracking-widest text-xs">
                                Get Absolute Pricing
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
