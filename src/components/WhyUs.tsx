"use client";

import { motion } from "framer-motion";
import { Star, Award, Microscope, Zap } from "lucide-react";
import SectionSeparator from "@/components/SectionSeparator";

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
        <section className="relative py-40 md:py-56 bg-dark/30 overflow-hidden" id="why-us">

            <div className="container mx-auto px-6 relative z-10 text-center mb-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <span className="section-tag text-primary mx-auto">The Lab Difference</span>
                    <h2 className="section-headline !max-w-none">
                        WHY <br /><span className="text-secondary italic">PERFORMANCE LAB?</span>
                    </h2>
                    <p className="section-description mx-auto max-w-3xl">
                        We are not a talent agency. We are a precision-engineered <br className="hidden md:block" /> entertainment engine focused on quality, original art, and high-impact legacy.
                    </p>
                </motion.div>
            </div>

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 lg:gap-24">
                    {values.map((value, idx) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative p-10 md:p-14 rounded-[60px] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 hover:border-primary/20 transition-all duration-700 flex flex-col items-center text-center"
                        >
                            <div className={`w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-10 border border-white/10 group-hover:scale-110 group-hover:bg-primary transition-all duration-700 ${value.color}`}>
                                <value.icon size={32} />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-6 group-hover:text-primary transition-colors leading-none">
                                {value.title}
                            </h3>
                            <p className="text-light/40 text-sm md:text-base leading-relaxed font-medium italic px-4">
                                "{value.description}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Removed inner separator as it's handled by parent */}
            <div className="py-12 md:py-24"></div>

            {/* Quality & History Section - Simplified for Home */}
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center gap-16 lg:gap-24">
                    <div className="max-w-4xl space-y-8">
                        <div className="space-y-6">
                            <span className="section-tag text-secondary mx-auto">Ibiza & Dubai Heritage</span>
                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-light leading-none">
                                THE ORIGINAL <br />SHOW ARCHITECTS
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 pt-10">
                            <div className="flex flex-col items-center gap-6 group">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-xl">
                                    <Award className="text-primary group-hover:text-dark" size={28} />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-black uppercase tracking-wide">Foundational Creators</h4>
                                    <p className="text-light/40 text-sm italic font-medium max-w-[280px]">We lived the evolution of nightlife. From the underground clubs of Ibiza to the luxury rooftops of Dubai.</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-6 group">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-xl">
                                    <Zap className="text-primary group-hover:text-dark" size={28} />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-black uppercase tracking-wide">Elite Show Curation</h4>
                                    <p className="text-light/40 text-sm italic font-medium max-w-[280px]">Over 200 bespoke productions engineered for the world's most demanding hospitality brands.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
