"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import CharacterShowcase from "@/components/CharacterShowcase";
import Bio from "@/components/Bio";
import Services from "@/components/Services";
import Experiences from "@/components/Experiences";
import BookingForm from "@/components/BookingForm";

import SectionSeparator from "@/components/SectionSeparator";
import WhyUs from "@/components/WhyUs";
import Image from "next/image";
import TrustBar from "@/components/TrustBar";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [videoDuration, setVideoDuration] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setVideoDuration(videoRef.current.duration);
        }
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (videoRef.current && videoDuration) {
            videoRef.current.currentTime = latest * videoDuration;
        }
    });

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.playbackRate = 0;
        }
    }, []);

    const opacity = useTransform(smoothProgress, [0, 0.1, 0.8, 1], [1, 1, 0, 0]);
    const scale = useTransform(smoothProgress, [0, 1], [1, 1.1]);
    const textY = useTransform(smoothProgress, [0, 0.5], [0, -100]);

    return (
        <main className="relative bg-dark text-light overflow-x-hidden w-full">
            <div className="noise-overlay" />

            {/* WhatsApp Sticky Button */}
            <a
                href="https://wa.me/34630787144"
                target="_blank"
                className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-transform md:h-18 md:w-18"
            >
                <MessageCircle size={32} />
                <span className="absolute -top-2 -left-2 flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-white"></span>
                </span>
            </a>

            {/* Scroll Trigger Container */}
            <section ref={containerRef} className="relative h-[120vh]">
                <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                    {/* Frame-by-Frame Video Background */}
                    <div className="absolute inset-0 z-0 h-full w-full pointer-events-none bg-black">
                        <video
                            ref={videoRef}
                            onLoadedMetadata={handleLoadedMetadata}
                            src="/images/transition.mp4"
                            muted
                            playsInline
                            preload="auto"
                            poster="/images/transition.webp"
                            className="absolute inset-0 w-full h-full object-cover brightness-[0.7] contrast-[1.1]"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent z-10" />
                        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-transparent z-10" />

                        {/* Animated Grid Decoration */}
                        <div className="absolute inset-0 bg-grid-white opacity-[0.03] z-10" />
                    </div>

                    {/* Hero Content */}
                    <motion.div
                        style={{ opacity, scale, y: textY }}
                        className="container relative z-20 mx-auto px-6 text-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center gap-6"
                        >
                            <div className="relative max-w-4xl mx-auto">
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-light leading-none tracking-tighter mb-8 uppercase">
                                    We don’t provide <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">entertainment.</span>
                                    <br />
                                    We design <span className="italic">experiences</span> people remember.
                                </h1>

                                <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-primary/80 mb-12">
                                    Live shows · Performance · Art · Technology
                                </p>

                                <div className="flex justify-center">
                                    <a
                                        href="#experiences"
                                        className="group relative px-10 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-light font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-white/10 hover:border-primary/50 transition-all flex items-center gap-3"
                                    >
                                        <span>Explore Experiences</span>
                                    </a>
                                </div>
                            </div>

                        </motion.div>
                    </motion.div>

                </div>
            </section>

            {/* Trust Bar */}
            <TrustBar />

            <SectionSeparator />

            {/* Why Us Section */}
            <WhyUs />

            <SectionSeparator />

            {/* Main Content Sections */}
            <section id="bio" className="relative py-48 md:py-64 lg:py-80 bg-dark/30">
                <Bio />
            </section>

            <SectionSeparator />

            <section id="services" className="relative py-48 md:py-64 lg:py-80 bg-dark">
                <Services />
            </section>

            <SectionSeparator />

            <section id="characters" className="relative py-56 md:py-80 lg:py-96 bg-dark/30">
                <CharacterShowcase limit={6} />
            </section>

            <SectionSeparator />

            <section id="experiences" className="relative py-56 md:py-80 lg:py-96 bg-dark">
                <Experiences />
            </section>

            <SectionSeparator />



            <section id="contact" className="relative py-56 md:py-80 lg:py-96 bg-surface/5 overflow-hidden flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,var(--color-primary)_0%,transparent_70%)] opacity-10" />
                </div>
                <div className="container mx-auto relative z-10 flex flex-col items-center justify-center">
                    <BookingForm />
                </div>
            </section>

        </main>
    );
}
