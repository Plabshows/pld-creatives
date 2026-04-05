"use client";

import { motion } from "framer-motion";

const venues = [
    { name: "NIKKI BEACH", font: "font-sans", tracking: "tracking-widest" },
    { name: "ATLANTIS THE ROYAL", font: "font-serif", tracking: "tracking-wider" },
    { name: "BURJ AL ARAB", font: "font-serif", tracking: "tracking-normal" },
    { name: "ZUMA", font: "font-sans", tracking: "tracking-tight" },
    { name: "NAMMOS", font: "font-serif", tracking: "tracking-wide" },
    { name: "CE LA VI", font: "font-sans", tracking: "tracking-[0.3em]" },
    { name: "THE ARTS CLUB", font: "font-serif", tracking: "tracking-wider" },
    { name: "SUSHISAMBA", font: "font-sans", tracking: "tracking-widest" }
];

export default function VenuesGrid() {
    return (
        <div className="w-full py-20 border-t border-white/5">
            <div className="text-center mb-16">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-light/20 block mb-4">Strategic Partners</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-light">Venue <span className="text-primary italic">Integration</span></h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
                {venues.map((venue, index) => (
                    <motion.div
                        key={venue.name}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative bg-[#050505] p-12 flex items-center justify-center h-32 md:h-40 cursor-crosshair hover:bg-[#0a0a0a] transition-colors duration-500"
                    >
                        <span className={`text-xl md:text-2xl text-light/20 group-hover:text-primary group-hover:scale-110 transition-all duration-500 text-center ${venue.font} ${venue.tracking} font-bold`}>
                            {venue.name}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
