"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Building2, Moon, Heart, Rocket, ArrowRight, Loader, LucideIcon } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const iconMap: Record<string, LucideIcon> = {
    Building2,
    Moon,
    Heart,
    Rocket
};

interface ExperienceType {
    title: string;
    description: string;
    icon: string;
    accent: string;
    tags: string[];
}

export default function Experiences() {
    const [experienceTypes, setExperienceTypes] = useState<ExperienceType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExperiences = async () => {
            const { data, error } = await supabase
                .from("pld_experiences")
                .select("*")
                .eq("is_published", true)
                .order("created_at", { ascending: true });

            if (data && !error) {
                setExperienceTypes(data);
            } else if (error) {
                console.error("Error fetching experiences:", error.message);
            }
            setLoading(false);
        };

        fetchExperiences();
    }, []);

    return (
        <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-32 flex flex-col items-center text-center gap-8"
            >
                <div className="relative">
                    <span className="section-tag text-secondary mx-auto">Sector Specialists</span>
                    <h2 className="section-headline">
                        ENGINEERING <br /><span className="text-primary italic">THE ATMOSPHERE</span>
                    </h2>
                </div>
                <p className="section-description mx-auto max-w-2xl">
                    Performance Lab is a precision-engineered entertainment engine. We don&apos;t just provide talent; we curate sentient environments across the most demanding global sectors.
                </p>
            </motion.div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <Loader className="w-10 h-10 text-primary animate-spin opacity-50" />
                </div>
            ) : (
                <div className="grid gap-10 md:gap-12 md:grid-cols-2 lg:grid-cols-4 xl:gap-16">
                    {experienceTypes.map((exp, index) => {
                        const hrefMap: Record<string, string> = {
                            "Corporate Masterpieces": "/experiences/corporate-brand",
                            "Elite Nightlife": "/experiences/hospitality-destination",
                            "Signature Weddings": "/experiences/private-luxury",
                            "Brand Activations": "/experiences/corporate-brand#activations"
                        };

                        const Icon = iconMap[exp.icon] || Building2;

                        return (
                            <Link key={exp.title} href={hrefMap[exp.title] || "#"} className="block group">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative flex flex-col p-8 md:p-10 rounded-[40px] bg-gradient-to-b from-surface/40 to-dark/40 border border-white/5 group-hover:border-primary/20 transition-all duration-700 backdrop-blur-3xl overflow-hidden text-center h-full"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${exp.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000`} />
                                    <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />

                                    <div className="relative z-10 flex flex-col items-center">
                                        <div className="mb-8 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-primary group-hover:text-dark transition-all duration-500 shadow-xl">
                                            <Icon size={24} />
                                        </div>

                                        <h3 className="text-2xl md:text-3xl font-black text-light mb-4 tracking-tighter uppercase leading-tight group-hover:text-primary transition-colors">
                                            {exp.title}
                                        </h3>

                                        <p className="text-light/40 leading-relaxed font-bold mb-8 text-[13px] md:text-sm tracking-tight italic">
                                            &quot;{exp.description}&quot;
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-8 justify-center">
                                            {exp.tags.map(tag => (
                                                <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[7px] font-black uppercase tracking-widest text-light/30 italic group-hover:text-primary/60 transition-colors">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-auto pt-8 border-t border-white/5 w-full flex items-center justify-center gap-3 group/link">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-light/20 group-hover:text-primary transition-colors">Explorer Sector</span>
                                            <ArrowRight size={14} className="text-light/10 group-hover:text-primary transition-all duration-500 group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
