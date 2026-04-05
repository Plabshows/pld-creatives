"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";

export default function ServicesPage() {
    return (
        <main className="relative bg-dark text-light min-h-screen overflow-x-hidden pt-32 pb-48">
            <div className="noise-overlay" />

            {/* Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 pointer-events-none">
                <div className="container mx-auto">
                    <Link href="/" className="pointer-events-auto group inline-flex items-center gap-4 px-6 py-3 rounded-full bg-black/20 border border-white/5 backdrop-blur-xl hover:border-primary/50 transition-all">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Back Home</span>
                    </Link>
                </div>
            </nav>

            {/* Hero Section with Background */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-32">
                <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/60 to-dark z-10" />
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/act_dance_stage_premium.png"
                        alt="Performance Lab Services"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                </div>
                <div className="absolute inset-0 bg-grid-white opacity-[0.03] z-10" />

                <div className="container relative z-20 mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="section-tag text-primary mx-auto block mb-6">Our Expertise</span>
                        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8">
                            SERVICE <br /><span className="text-secondary italic">LAB</span>
                        </h1>
                        <p className="text-sm md:text-base font-medium text-light/60 max-w-2xl mx-auto">
                            Elite entertainment production for the most demanding environments. We translate vision into high-impact live experiences.
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="container mx-auto px-6">

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <Link key={service.slug} href={`/services/${service.slug}`}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative flex flex-col h-[500px] rounded-[50px] border border-white/5 hover:border-primary/20 transition-all duration-700 shadow-2xl overflow-hidden cursor-pointer"
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0 z-0">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                                    />
                                </div>
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 z-10 bg-gradient-to-t from-dark via-dark/80 to-dark/40" />
                                <div className="absolute inset-0 z-10 bg-grid-white opacity-5" />

                                <div className="relative z-20 p-12 flex flex-col justify-end h-full">
                                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">
                                        {service.category}
                                    </div>
                                    <h3 className="text-4xl font-black text-light mb-6 tracking-tighter uppercase leading-none">
                                        {service.title}
                                    </h3>
                                    <p className="text-light/40 leading-relaxed font-medium mb-12 text-base tracking-tight">
                                        {service.description}
                                    </p>

                                    <div className="pt-10 border-t border-white/5 flex items-center justify-between">
                                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-light/20 group-hover:text-primary transition-all">Deployment Profile</span>
                                        <ArrowUpRight className="text-light/10 group-hover:text-primary transition-all group-hover:translate-x-1 group-hover:-translate-y-1" size={24} />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
