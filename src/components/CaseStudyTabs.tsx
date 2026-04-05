"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Act } from "@/data/acts";

interface CaseStudyTabsProps {
    act: Act;
}

export default function CaseStudyTabs({ act }: CaseStudyTabsProps) {
    const [activeTab, setActiveTab] = useState<"challenge" | "solution" | "impact">("solution");

    const tabs = [
        { id: "challenge", label: "The Challenge" },
        { id: "solution", label: "The Formula" },
        { id: "impact", label: "The Impact" }
    ];

    const content = {
        challenge: act.challenge || act.description,
        solution: act.solution || act.longDescription,
        impact: act.impact || "This act has consistently driven higher engagement and brand validation across multiple deployments."
    };

    return (
        <div className="space-y-12">
            <div className="flex flex-wrap gap-4 border-b border-white/10 pb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`text-sm md:text-base font-black uppercase tracking-[0.2em] transition-colors relative pb-4 -mb-4.5 ${activeTab === tab.id ? "text-primary" : "text-light/40 hover:text-light"
                            }`}
                        style={{ color: activeTab === tab.id ? act.accentColor : undefined }}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute bottom-0 left-0 right-0 h-0.5"
                                style={{ backgroundColor: act.accentColor }}
                            />
                        )}
                    </button>
                ))}
            </div>

            <div className="min-h-[200px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-light mb-6">
                            {tabs.find(t => t.id === activeTab)?.label}
                        </h3>
                        <p className="text-xl md:text-2xl text-light/80 font-medium leading-relaxed italic border-l-4 pl-8" style={{ borderColor: `${act.accentColor}33` }}>
                            "{content[activeTab]}"
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
