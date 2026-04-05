"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Music, Zap, Star, Users, ArrowUpRight, LucideIcon, Loader } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface ServiceItem {
    name: string;
    image: string;
    slug: string;
}

interface Service {
    slug: string;
    title: string;
    items?: ServiceItem[];
}

const styleMapping: Record<string, { icon: LucideIcon, bg: string, color: string }> = {
    "music-and-sound": { icon: Music, bg: "bg-primary/10", color: "text-primary" },
    "dance-and-stage": { icon: Star, bg: "bg-secondary/10", color: "text-secondary" },
    "circus-and-visuals": { icon: Zap, bg: "bg-accent/10", color: "text-accent" },
    "roaming-characters": { icon: Users, bg: "bg-primary/5", color: "text-primary" }
};

export default function Services() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            const { data, error } = await supabase
                .from("pld_services")
                .select("*")
                .order("created_at", { ascending: true });

            if (data && !error) {
                setServices(data);
            } else if (error) {
                console.error("Error fetching services:", error.message);
            }
            setLoading(false);
        };

        fetchServices();
    }, []);

    return (
        <div className="container mx-auto">
            <div className="mb-32 flex flex-col items-center text-center gap-8 relative z-10">
                <div className="space-y-8 text-center">
                    <span className="section-tag text-primary mx-auto">Talents & Artists</span>
                    <h2 className="section-headline">
                        TALENTS <br /><span className="text-secondary italic"> & ARTISTS</span>
                    </h2>
                </div>
                <p className="section-description mx-auto max-w-2xl">
                    Beyond standard entertainment. We provide precision-engineered performances designed to elevate high-end corporate and nightlife environments.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <Loader className="w-10 h-10 text-primary animate-spin opacity-50" />
                </div>
            ) : (
                <div className="grid gap-10 md:gap-12 md:grid-cols-2 lg:grid-cols-4 xl:gap-16">
                    {services.map((service, index) => {
                        const style = styleMapping[service.slug] || { icon: Star, bg: "bg-primary/10", color: "text-primary" };
                        const Icon = style.icon;
                        const itemsString = service.items ? service.items.map(i => i.name).join(", ") : "";

                        return (
                            <Link key={service.slug} href={`/services/${service.slug}`}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative h-full flex flex-col items-center text-center p-12 rounded-[50px] bg-gradient-to-b from-surface/40 to-dark/40 border border-white/5 hover:border-primary/20 transition-all duration-700 backdrop-blur-3xl shadow-2xl overflow-hidden cursor-pointer"
                                >
                                    <div className="absolute -top-10 -right-10 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-1000">
                                        <Icon size={160} />
                                    </div>

                                    <div className={`${style.bg} ${style.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-10 border border-white/5 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                                        <Icon size={32} />
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-black text-light mb-8 tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-light/50 leading-relaxed font-medium mb-10 text-[14px] md:text-base tracking-tight italic px-4">
                                        &quot;{itemsString}&quot;
                                    </p>

                                    <div className="mt-auto w-full pt-10 border-t border-white/5 flex items-center justify-center group/link">
                                        <ArrowUpRight className="text-light/10 group-hover:text-primary transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" size={24} />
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
