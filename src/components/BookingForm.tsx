"use client";

import { motion } from "framer-motion";
import { Send, Calendar, MapPin } from "lucide-react";

export default function BookingForm() {
    return (
        <div className="flex flex-col gap-20 max-w-2xl mx-auto px-6">
            <div className="text-center w-full space-y-10">
                <div className="space-y-6">
                    <span className="section-tag text-secondary mx-auto">Expert Collaboration</span>
                    <h2 className="section-headline !text-5xl md:!text-6xl text-center">
                        LET'S CREATE <br /><span className="text-gradient">MAGIC</span>
                    </h2>
                </div>

                <p className="section-description mx-auto text-center text-lg font-medium text-light/40 leading-relaxed">
                    Ready to transform your event? Reach out to our team of creative directors.
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="w-full p-12 md:p-16 rounded-[60px] bg-gradient-to-b from-surface to-dark/50 border border-white/5 backdrop-blur-3xl shadow-[0_80px_160px_rgba(0,0,0,1)] relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-grid-white opacity-[0.03] pointer-events-none" />
                <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

                <form className="relative z-10 space-y-12">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-4 text-center">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Full Name</label>
                            <input
                                type="text"
                                placeholder="e.g. Alexander Pierce"
                                className="w-full h-20 bg-dark/60 border border-white/10 rounded-[32px] px-10 outline-none focus:border-primary/40 focus:bg-dark transition-all text-light placeholder:text-light/10 font-bold tracking-tight text-xl shadow-inner text-center"
                            />
                        </div>
                        <div className="space-y-4 text-center">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Email Address</label>
                            <input
                                type="email"
                                placeholder="alexander@luxury-events.com"
                                className="w-full h-20 bg-dark/60 border border-white/10 rounded-[32px] px-10 outline-none focus:border-primary/40 focus:bg-dark transition-all text-light placeholder:text-light/10 font-bold tracking-tight text-xl shadow-inner text-center"
                            />
                        </div>
                    </div>

                    <div className="space-y-4 text-center">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Experience Type</label>
                        <div className="relative flex items-center justify-center">
                            <select className="w-full h-20 bg-dark/60 border border-white/10 rounded-[32px] px-10 outline-none focus:border-primary/40 focus:bg-dark transition-all text-light font-bold text-xl appearance-none cursor-pointer shadow-inner text-center">
                                <option>Corporate Masterpiece</option>
                                <option>Elite Nightlife Activation</option>
                                <option>Private VIP Celebration</option>
                                <option>Bespoke Wedding Performance</option>
                            </select>
                            <div className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none text-primary/40">
                                <Send size={20} className="rotate-90" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 text-center">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Event Vision</label>
                        <textarea
                            rows={5}
                            placeholder="Describe the atmosphere you want to create..."
                            className="w-full bg-dark/60 border border-white/10 rounded-[40px] p-10 outline-none focus:border-primary/40 focus:bg-dark transition-all text-light placeholder:text-light/10 font-bold text-xl resize-none tracking-tight leading-relaxed shadow-inner text-center"
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01, y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full h-24 bg-primary rounded-[32px] font-black uppercase tracking-[0.4em] text-dark relative flex items-center justify-center transition-all shadow-[0_30px_60px_rgba(7,182,213,0.3)] hover:shadow-primary/60 text-lg group active:bg-primary/90 leading-none"
                    >
                        <span className="relative z-10">Send Proposal</span>
                        <div className="absolute right-10 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform">
                            <Send size={24} />
                        </div>
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
}
