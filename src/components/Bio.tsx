"use client";

import { motion } from "framer-motion";


export default function Bio() {
    return (
        <div className="container mx-auto px-6 relative z-10 py-24 md:py-32">
            <div className="grid lg:grid-cols-2 gap-32 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <div className="space-y-6">
                        <span className="section-tag text-primary">Our Origin Story</span>
                        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-[0.9] text-left !mx-0 !mb-0 text-light uppercase">
                            PERFORMANCE <br /><span className="text-secondary italic">LAB</span>
                        </h2>
                    </div>

                    <div className="space-y-6">
                        <p className="text-lg md:text-xl text-light/90 font-black tracking-tight leading-tight max-w-md">
                            A bridge between <br />
                            <span className="text-primary italic">Mediterranean soul</span> <span className="text-light/20 text-sm mx-1 uppercase font-bold tracking-widest">and</span> <span className="text-secondary">Middle Eastern vision.</span>
                        </p>

                        <div className="space-y-4 border-l-2 border-primary/20 pl-6 py-1">
                            <p className="text-light/40 text-sm md:text-base font-medium leading-relaxed max-w-md italic">
                                "Born in the experimental heart of the White Isle, matured in the futuristic skyline of the Emirates."
                            </p>
                            <p className="text-light/50 text-sm md:text-base font-medium leading-relaxed max-w-md">
                                We translate the raw energy of Ibiza's legendary terrace culture into the high-octane luxury and precision of Dubai's nightlife engine.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-12 pt-8 w-full max-w-md">
                        <div className="flex flex-col">
                            <span className="text-primary font-black text-2xl md:text-4xl tracking-tighter uppercase leading-none">IBIZA</span>
                            <span className="text-[9px] font-bold text-light/20 uppercase tracking-[0.4em] mt-3">Design Hub</span>
                        </div>
                        <div className="flex-grow h-px bg-gradient-to-r from-primary via-light/10 to-secondary relative">
                            <motion.div
                                animate={{ left: ["0%", "100%", "0%"] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary/30 blur-[4px]"
                            />
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-secondary font-black text-2xl md:text-4xl tracking-tighter uppercase leading-none">DUBAI</span>
                            <span className="text-[9px] font-bold text-light/20 uppercase tracking-[0.4em] mt-3 text-right">HQ</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative lg:pl-12"
                >
                    <div className="aspect-[16/10] md:aspect-[4/3] rounded-[60px] overflow-hidden border border-light/5 relative group shadow-[0_0_80px_rgba(0,0,0,0.5)]">
                        <div className="absolute inset-0 bg-dark/20 z-10 group-hover:bg-transparent transition-colors duration-1000" />
                        <div className="absolute inset-0 bg-grid-white opacity-[0.03] z-20" />

                        {/* Ibiza to Dubai Party Fusion Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-[5s] group-hover:scale-105"
                            style={{ backgroundImage: `url('/images/party-fusion.png')` }}
                        />

                    </div>

                    {/* Ultra dynamic background glows */}
                    <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] -z-10 animate-pulse" />
                    <div className="absolute -bottom-40 -left-40 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[160px] -z-10 animate-pulse" />
                </motion.div>
            </div>


        </div >
    );
}
