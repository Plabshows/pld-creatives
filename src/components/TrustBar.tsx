"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface CounterProps {
    end: number;
    suffix?: string;
    label: string;
    duration?: number;
}

const Counter = ({ end, suffix = "", label, duration = 2 }: CounterProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (isInView) {
            let startTime: number;
            let animationFrame: number;

            const animate = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

                setCount(Math.floor(progress * end));

                if (progress < 1) {
                    animationFrame = requestAnimationFrame(animate);
                } else {
                    setCount(end);
                }
            };

            animationFrame = requestAnimationFrame(animate);
            return () => cancelAnimationFrame(animationFrame);
        }
    }, [isInView, end, duration]);

    return (
        <div ref={ref} className="flex flex-col items-center">
            <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl font-black text-primary tracking-tighter">
                    {count}
                </span>
                <span className="text-2xl md:text-3xl font-black text-primary tracking-tighter">
                    {suffix}
                </span>
            </div>
            <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-light/60 mt-2">
                {label}
            </p>
        </div>
    );
};

export default function TrustBar() {
    return (
        <section className="w-full py-24 md:py-32 border-y border-white/5 bg-dark/50 backdrop-blur-sm relative z-30">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-white/5">
                    <Counter end={20} suffix="+" label="Years of Innovation" />
                    <Counter end={500} suffix="+" label="Concepts Executed" />
                    <Counter end={200} suffix="+" label="Global Clients" />
                </div>
            </div>
        </section>
    );
}
