"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Play, Sparkles, Zap, Shield, Camera, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { services, Service } from "../../../data/services";
import { acts, Act } from "../../../data/acts";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import SectionSeparator from "@/components/SectionSeparator";

export default function ServicePage() {
    const params = useParams();
    const service = services.find((s: Service) => s.slug === params.slug);
    const containerRef = useRef<HTMLDivElement>(null);

    if (!service) {
        notFound();
    }

    return (
        <main ref={containerRef} className="relative bg-dark text-light min-h-screen overflow-x-hidden">
            <div className="noise-overlay" />

            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${service.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/60" />
                </div>

                <div className="container relative z-10 px-6 mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <span className="inline-block px-4 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-8">
                            {service.category}
                        </span>
                        <h1 className="text-6xl md:text-[10rem] font-black text-light uppercase tracking-tighter leading-[0.8] mb-8 text-editorial">
                            {service.title.split(' ')[0]} <br />
                            <span className="italic text-primary" style={{ color: service.accentColor }}>{service.title.split(' ').slice(1).join(' ')}</span>
                        </h1>
                        <p className="text-xl md:text-3xl text-light/80 font-medium leading-relaxed max-w-2xl mx-auto">
                            {service.tagline}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Immersive Detail Section */}
            <SectionSeparator />
            <section className="relative py-32 bg-dark">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">
                        <div className="space-y-12">
                            <div className="space-y-6">
                                <h2 className="text-4xl md:text-6xl font-black text-light uppercase tracking-tighter">
                                    ENGINEERING <span className="italic text-primary">EMOTION</span>
                                </h2>
                                <div className="w-24 h-1 bg-primary" style={{ backgroundColor: service.accentColor }} />
                            </div>
                            <p className="text-lg md:text-xl text-light/70 font-medium leading-relaxed">
                                {service.longDescription}
                            </p>

                            <div className="space-y-4">
                                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Core Advantages</h4>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {service.features.map((feature: string, i: number) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-surface/50 border border-white/5">
                                            <CheckCircle2 size={18} className="text-primary" style={{ color: service.accentColor }} />
                                            <span className="text-sm font-bold text-light/80">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative aspect-square rounded-[40px] overflow-hidden border border-white/5">
                            {service.videoUrl && (
                                <video
                                    src={service.videoUrl}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover opacity-60"
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            <SectionSeparator />

            {/* Acts Grid */}
            <section className="relative py-32 bg-dark/50">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col items-center text-center mb-24 gap-6">
                        <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">The Roster</span>
                        <h2 className="text-5xl md:text-7xl font-black text-light uppercase tracking-tighter">PERFORMANCE <span className="italic">ROSTER</span></h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {acts.filter((act: Act) => act.category === service.title).map((act: Act, i: number) => (
                            <Link key={act.slug} href={`/services/acts/${act.slug}`}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group relative h-[500px] rounded-[40px] overflow-hidden border border-white/5 bg-surface/20"
                                >
                                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" style={{ backgroundImage: `url(${act.image})` }} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
                                    <div className="absolute bottom-10 left-10 right-10 space-y-4">
                                        <h3 className="text-3xl font-black text-white uppercase tracking-tighter">{act.title}</h3>
                                        <p className="text-white/40 text-sm font-medium line-clamp-2">{act.tagline}</p>
                                        <div className="pt-4 border-t border-white/10 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Explore Act</span>
                                            <ArrowRight size={20} className="text-primary" />
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <SectionSeparator />

            {/* WhatsApp CTA */}
            <section className="relative py-32 bg-surface">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <h2 className="text-4xl md:text-6xl font-black text-light uppercase tracking-tighter">
                            DUBAI & ABU DHABI <span className="italic text-primary">EXCLUSIVE</span>
                        </h2>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <Link
                                href="/#contact"
                                className="h-16 px-10 rounded-full bg-primary flex items-center justify-center font-black text-dark uppercase tracking-widest text-xs glow-primary leading-none"
                                style={{ backgroundColor: service.accentColor }}
                            >
                                Get a Precise Quote
                            </Link>
                            <a
                                href="https://wa.me/34630787144"
                                target="_blank"
                                className="h-16 px-10 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center font-black text-light uppercase tracking-widest text-xs hover:bg-white/5 transition-all leading-none"
                            >
                                WhatsApp Concierge
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
