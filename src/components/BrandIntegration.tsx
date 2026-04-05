"use client";

import { motion } from "framer-motion";

const brands = [
    "VOGUE", "HARPER'S BAZAAR", "CLUBS DUBAI", "WHITE DUBAI", "GIVENCHY", "PRADA", "DIOR", "CHANEL"
];

export default function BrandIntegration() {
    return (
        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col items-center text-center gap-6 mb-24">
                <div className="relative">

                    <h2 className="section-headline">
                        BRAND <br /><span className="text-primary italic">FUSION</span>
                    </h2>
                </div>
                <p className="section-description mx-auto">
                    We've collaborated with the world's most iconic luxury houses to redefine brand presence.
                </p>
            </div>

            {/* Editorial Marquee */}
            <div className="relative flex overflow-hidden py-20 border-y border-light/5 bg-surface/20">
                <div className="absolute inset-0 bg-grid-white opacity-5" />
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="flex whitespace-nowrap gap-32 items-center"
                >
                    {[...brands, ...brands].map((brand, i) => (
                        <span
                            key={i}
                            className="text-6xl md:text-[10rem] font-black text-light/5 hover:text-primary transition-all duration-700 cursor-default tracking-tighter uppercase italic"
                        >
                            {brand}
                        </span>
                    ))}
                </motion.div>
            </div>

        </div>
    );
}
