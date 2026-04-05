"use client";

import React from "react";

const SectionSeparator = () => (
    <div className="relative w-full py-32 overflow-hidden flex justify-center">
        <div className="h-[1px] w-full max-w-7xl relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-light/10 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-[1px] bg-primary/20 blur-[2px]" />

            {/* Brand Mark Center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border border-primary/50 bg-dark shadow-[0_0_15px_rgba(7,182,213,0.5)] z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rotate-45 border border-primary/10 -z-10 animate-pulse" />
        </div>
    </div>
);

export default SectionSeparator;
