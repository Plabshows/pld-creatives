"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { acts, Act } from "@/data/acts";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import SectionSeparator from "@/components/SectionSeparator";
import Image from "next/image";
import CaseStudyTabs from "@/components/CaseStudyTabs";

export default function ActPage() {
    const params = useParams();
    const act = acts.find((a: Act) => a.slug === params.slug);
    const containerRef = useRef<HTMLDivElement>(null);

    if (!act) {
        notFound();
    }

    return (
        <main ref={containerRef} className="relative bg-dark text-light min-h-screen overflow-x-hidden">
            <Navbar />
            <div className="noise-overlay" />

            {/* Premium Header/Nav */}
            <nav className="fixed top-32 left-0 w-full z-50 p-6 md:p-10 pointer-events-none">
                <div className="container mx-auto flex justify-start items-center">
                    <Link href="/services" className="pointer-events-auto group flex items-center gap-4 px-6 py-3 rounded-full bg-black/40 border border-white/5 backdrop-blur-xl hover:border-primary/50 transition-all">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">Back to Roster</span>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${act.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/60" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)] opacity-10" />
                </div>

                <div className="container relative z-10 px-6 mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center space-y-8"
                    >
                        <span className="section-tag text-primary mx-auto">
                            {act.category}
                        </span>
                        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-light uppercase tracking-tighter leading-[0.8] text-editorial">
                            {act.title.split(' ')[0]} <br />
                            <span className="italic text-primary" style={{ color: act.accentColor }}>{act.title.split(' ').slice(1).join(' ')}</span>
                        </h1>
                        <p className="text-xl md:text-3xl text-light/80 font-medium leading-relaxed max-w-3xl mx-auto italic">
                            "{act.tagline}"
                        </p>
                    </motion.div>
                </div>
            </section>

            <SectionSeparator />

            {/* Detailed Content */}
            <section className="py-32 md:py-48 bg-dark/50">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">
                        <div className="space-y-16 text-center lg:text-left flex flex-col items-center lg:items-start">
                            <div className="space-y-8 flex flex-col items-center lg:items-start">
                                <h2 className="text-4xl md:text-6xl font-black text-light uppercase tracking-tighter leading-tight">
                                    THE ART OF <br /><span className="italic text-primary">PERFORMANCE</span>
                                </h2>
                                <div className="w-24 h-1 bg-primary" style={{ backgroundColor: act.accentColor }} />
                            </div>

                            <CaseStudyTabs act={act} />

                            <div className="space-y-8 flex flex-col items-center lg:items-start w-full">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Performance Specifications</h4>
                                <div className="grid sm:grid-cols-2 gap-6 w-full text-left">
                                    {act.features.map((feature, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            viewport={{ once: true }}
                                            className="flex items-center gap-4 p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all"
                                        >
                                            <CheckCircle2 size={20} className="text-primary" style={{ color: act.accentColor }} />
                                            <span className="text-sm font-bold text-light/70 uppercase tracking-widest">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-4 bg-primary/10 rounded-[60px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden border border-white/10 p-1 bg-white/5">
                                {act.videoUrl ? (
                                    (act.videoUrl.includes('youtube.com') || act.videoUrl.includes('youtu.be')) ? (
                                        <iframe
                                            src={`https://www.youtube.com/embed/${act.videoUrl.split('v=')[1]?.split('&')[0]}?autoplay=1&mute=1&loop=1&playlist=${act.videoUrl.split('v=')[1]?.split('&')[0]}&controls=0&showinfo=0&rel=0`}
                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-auto"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            title="Act Video"
                                        />
                                    ) : (
                                        <video
                                            src={act.videoUrl}
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                                        />
                                    )
                                ) : (
                                    <>
                                        <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url(${act.image})` }} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                                        <div className="absolute bottom-12 left-12 right-12 space-y-4">
                                            <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-xl flex items-center justify-center border border-white/10">
                                                <span className="text-primary font-black text-xl">!</span>
                                            </div>
                                            <h3 className="text-2xl font-black uppercase tracking-tighter">Bespoke Curation</h3>
                                            <p className="text-sm text-light/70 font-medium">All our acts are customized to your venue's specific logistics and branding.</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <SectionSeparator />

            {/* Booking CTA */}
            <section className="py-32 md:py-48 overflow-hidden">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-5xl mx-auto p-16 md:p-32 rounded-[100px] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)] opacity-0 group-hover:opacity-10 transition-opacity duration-1000" />

                        <div className="relative z-10 w-full flex flex-col items-center justify-center text-center space-y-12">
                            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-tight text-center mx-auto">
                                ELEVATE THE <br /><span className="text-primary italic">EXPERIENCE</span>
                            </h2>
                            <p className="text-lg md:text-2xl text-light/60 max-w-2xl mx-auto font-medium text-center">
                                Ready to integrate {act.title} into your next production? <br className="hidden md:block" /> Let's design the narrative together.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
