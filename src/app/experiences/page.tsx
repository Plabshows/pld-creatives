"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Moon, Heart } from "lucide-react";
import SectionSeparator from "@/components/SectionSeparator";
import Navbar from "@/components/Navbar";

const experiences = [
    {
        title: "Corporate & Brand",
        slug: "corporate-brand",
        description: "Transforming brand identity into immersive physical realities for high-stakes launches and galas.",
        image: "/images/act_mirror_people_premium_new.png",
        icon: Building2,
        accent: "from-primary/20"
    },
    {
        title: "Hospitality & Destination",
        slug: "hospitality-destination",
        description: "Designing the pulse of world-class venues, beach clubs, and luxury resorts across the Emirates.",
        image: "/images/act_gogo_dancers_premium.png",
        icon: Moon,
        accent: "from-secondary/20"
    },
    {
        title: "Private & Luxury",
        slug: "private-luxury",
        description: "Exclusivity and discretion for the most ambitious destination weddings and elite private gatherings.",
        image: "/images/char_golden_mirror_premium.png",
        icon: Heart,
        accent: "from-accent/20"
    }
];

export default function ExperiencesLandingPage() {
    return (
        <main className="bg-dark text-light min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark z-10" />
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/act_mirror_people_premium_new.png"
                        alt="Performance Lab Experiences"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                </div>
                <div className="absolute inset-0 bg-grid-white opacity-[0.03] z-10" />

                <div className="container relative z-20 mx-auto px-6 text-center mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 italic">
                            Immersive <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Experiences</span>
                        </h1>
                        <p className="text-sm md:text-base font-bold uppercase tracking-[0.4em] text-primary max-w-2xl mx-auto">
                            Engineering the Atmosphere Across Global Sectors
                        </p>
                    </motion.div>
                </div>
            </section>

            <SectionSeparator />

            {/* Experiences Sections */}
            <section className="py-40 space-y-[30vh]">
                {experiences.map((exp, idx) => (
                    <div key={idx} className="relative group">
                        {/* Background Accent Gradient */}
                        <div className={`absolute top-1/2 -translate-y-1/2 ${idx % 2 === 0 ? '-right-[20%]' : '-left-[20%]'} w-[80%] h-[150%] bg-gradient-to-b ${exp.accent} to-transparent opacity-10 blur-[100px] -z-10`} />

                        <div className="container mx-auto px-6 max-w-7xl">
                            <div className={`flex flex-col lg:flex-row items-center gap-20 lg:gap-32 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                                {/* Image Side */}
                                <div className="w-full lg:w-1/2 relative h-[60vh] min-h-[500px] rounded-[30px] overflow-hidden shadow-2xl border border-white/5 order-first">
                                    <Link href={`/experiences/${exp.slug}`} className="block h-full w-full">
                                        <div className="absolute inset-0 z-10 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                                        <Image
                                            src={exp.image}
                                            alt={exp.title}
                                            fill
                                            className="object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />

                                        {/* Floating Icon */}
                                        <div className="absolute bottom-8 right-8 z-20 w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white group-hover:bg-primary group-hover:text-dark transition-all duration-500 hover:scale-110">
                                            <exp.icon size={32} />
                                        </div>
                                    </Link>
                                </div>

                                {/* Content Side */}
                                <div className="w-full lg:w-1/2 relative z-10 flex flex-col justify-center">
                                    <div className={`flex flex-col ${idx % 2 === 1 ? 'items-end text-right' : 'items-start text-left'}`}>
                                        <div className="mb-8 flex items-center gap-6">
                                            <span className="text-8xl font-black text-white/5 font-mono select-none">0{idx + 1}</span>
                                        </div>

                                        <h3 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
                                            {exp.title.split(' ').map((word, i) => (
                                                <span key={i} className="block">{word}</span>
                                            ))}
                                        </h3>

                                        <p className="text-light/60 text-xl leading-relaxed mb-16 max-w-lg font-light">
                                            {exp.description}
                                        </p>

                                        <div className={`flex flex-wrap gap-3 mb-16 ${idx % 2 === 1 ? 'justify-end' : 'justify-start'}`}>
                                            {['Strategy', 'Design', 'Production'].map((tag, i) => (
                                                <span key={i} className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-bold uppercase tracking-widest text-light/40">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <Link href={`/experiences/${exp.slug}`} className="group/btn inline-flex items-center gap-6 text-white font-black uppercase tracking-[0.25em] text-sm hover:text-primary transition-colors">
                                            <span className={`${idx % 2 === 1 ? 'order-last' : ''}`}>Explore Sector</span>
                                            <div className={`w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:border-primary group-hover/btn:text-dark transition-all ${idx % 2 === 1 ? 'rotate-180' : ''}`}>
                                                <ArrowRight size={20} />
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Separator (except last item) */}
                        {idx !== experiences.length - 1 && (
                            <div className="container mx-auto px-6 max-w-7xl mt-[15vh]">
                                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                            </div>
                        )}
                    </div>
                ))}
            </section>

            {/* Custom Project CTA */}

            {/* Separator before CTA */}
            <div className="container mx-auto px-6 max-w-7xl py-20">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-70" />
            </div>

            {/* Custom Project CTA */}

            <section className="pb-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-dark via-surface/5 to-dark z-0" />
                <div className="absolute inset-0 bg-grid-white opacity-[0.02] z-0" />

                <div className="container relative z-10 mx-auto px-6 max-w-4xl flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-[10px] font-black uppercase tracking-widest mb-8">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(37,106,244,0.5)]" />
                        Custom Commissions
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
                        Commission a <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary bg-[200%_auto] animate-shine">Masterpiece</span>
                    </h2>

                    <p className="text-light/60 text-lg md:text-xl font-medium mb-12 leading-relaxed max-w-2xl mx-auto text-center">
                        For visionaries who demand the unprecedented. Our creative directors architect site-specific realities for the world's most exclusive brands and venues.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <Link href="/#contact" className="group relative h-14 pl-8 pr-6 rounded-full bg-white text-dark flex items-center gap-4 font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-colors">
                            <span>Start Your Commission</span>
                            <div className="w-8 h-8 rounded-full bg-dark text-white flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors">
                                <ArrowRight size={14} />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
