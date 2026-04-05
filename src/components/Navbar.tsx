"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight, Search } from "lucide-react";
import { navLinks } from "@/data/navData";
import Image from "next/image";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [mounted, setMounted] = useState(false);
    const timeoutRef = useRef<any>(null);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleMouseEnter = (label: string) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setActiveDropdown(label);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 150);
    };

    if (!mounted) return null;

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? "py-4" : "py-8"
                }`}
        >
            <div className="container mx-auto px-6">
                <div className={`relative flex items-center justify-between rounded-full transition-all duration-700 ${isScrolled
                    ? "bg-dark/90 backdrop-blur-2xl border border-white/10 px-10 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                    : "bg-dark/20 backdrop-blur-md border border-white/5 px-8 py-3"
                    }`}>
                    {/* Logo */}
                    <a href="/" className="flex items-center group">
                        <div className="relative w-52 h-20 transition-all duration-500 group-hover:scale-105 overflow-hidden">
                            <Image
                                src="/images/logo.png"
                                alt="Performance Lab Logo"
                                fill
                                className="object-contain object-left scale-[1.4] origin-left"
                                priority
                            />
                        </div>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <div
                                key={link.label}
                                className="relative py-4"
                                onMouseEnter={() => handleMouseEnter(link.label)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <a
                                    href={link.href}
                                    className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.25em] transition-all duration-300 ${activeDropdown === link.label ? "text-primary" : "text-light/70 hover:text-primary"
                                        }`}
                                >
                                    {link.label}
                                    {(link.subItems || link.columns) && (
                                        <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === link.label ? "rotate-180" : ""}`} />
                                    )}
                                </a>

                                {/* Mega Menu Panel */}
                                <AnimatePresence>
                                    {activeDropdown === link.label && (link.subItems || link.columns) && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                            className={`absolute top-full pt-4 left-1/2 -translate-x-1/2 ${link.columns?.length === 4 ? "w-[90vw] max-w-7xl" :
                                                link.columns?.length === 3 ? "w-[80vw] max-w-5xl" :
                                                    "w-[70vw] max-w-lg"
                                                }`}
                                        >
                                            <div className="p-10 rounded-[40px] bg-[#0c0c0e] backdrop-blur-3xl border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden relative">
                                                <div className="absolute inset-0 bg-grid-white opacity-[0.03] pointer-events-none" />

                                                {link.description && (
                                                    <div className="mb-8 border-b border-white/5 pb-6 text-center px-4">

                                                        <p className="text-light text-xl md:text-2xl font-black tracking-tight leading-tight">{link.description}</p>
                                                    </div>
                                                )}

                                                <div className={`grid gap-12 ${link.columns?.length === 4 ? "grid-cols-4" :
                                                    link.columns?.length === 3 ? "grid-cols-3" : "grid-cols-1"
                                                    }`}>
                                                    {link.subItems && (
                                                        <div className="flex flex-col items-center gap-2 w-full">
                                                            {link.subItems.map((sub) => (
                                                                <a
                                                                    key={sub.label}
                                                                    href={sub.href}
                                                                    className="flex flex-col items-center justify-center group/sub text-light/40 hover:text-primary transition-all duration-500 py-3 px-8 rounded-3xl hover:bg-white/[0.03] text-center w-full"
                                                                >
                                                                    <span className="text-[13px] font-black uppercase tracking-[0.2em] block">{sub.label}</span>
                                                                    <div className="w-0 h-px bg-primary opacity-0 group-hover/sub:opacity-100 group-hover/sub:w-16 transition-all duration-700 mt-2" />
                                                                </a>
                                                            ))}
                                                        </div>
                                                    )}

                                                    {link.columns && link.columns.map((col, idx) => (
                                                        <div
                                                            key={col.title}
                                                            className={`flex flex-col items-center text-center space-y-10 group/col px-6 ${idx !== (link.columns?.length ?? 0) - 1 ? "md:border-r border-white/5" : ""
                                                                }`}
                                                        >
                                                            <div className="w-full">
                                                                {col.href ? (
                                                                    <a
                                                                        href={col.href}
                                                                        className="text-[9px] font-black text-primary/30 uppercase tracking-[0.5em] mb-4 group-hover/col:text-primary transition-colors duration-500 block hover:scale-105"
                                                                    >
                                                                        {col.title}
                                                                    </a>
                                                                ) : (
                                                                    <p className="text-[9px] font-black text-primary/30 uppercase tracking-[0.5em] mb-4 group-hover/col:text-primary transition-colors duration-500">{col.title}</p>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-col gap-4 items-center">
                                                                {col.items.map((item, itemIdx) => {
                                                                    const itemLabel = typeof item === 'string' ? item : item.label;
                                                                    const itemHref = typeof item === 'string' ? (col.href || "#") : item.href;

                                                                    return (
                                                                        <a
                                                                            key={typeof item === 'string' ? item : `${item.label}-${itemIdx}`}
                                                                            href={itemHref}
                                                                            className="text-[13px] md:text-[14px] font-bold text-light/40 hover:text-white transition-all duration-500 flex flex-col items-center gap-2 group/item tracking-tight leading-snug"
                                                                        >
                                                                            <span className="relative text-center max-w-[180px]">
                                                                                {itemLabel}
                                                                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-px bg-primary opacity-0 group-hover/item:opacity-100 group-hover/item:w-full transition-all duration-500" />
                                                                            </span>
                                                                        </a>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}

                        <div className="h-6 w-px bg-white/10 mx-2" />

                        {/* Search Icon & Input */}
                        <div className="relative flex items-center">
                            <AnimatePresence>
                                {isSearchOpen && (
                                    <motion.input
                                        initial={{ width: 0, opacity: 0, scale: 0.8 }}
                                        animate={{ width: 200, opacity: 1, scale: 1 }}
                                        exit={{ width: 0, opacity: 0, scale: 0.8 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        type="text"
                                        placeholder="SEARCH..."
                                        className="bg-transparent border-b border-white/20 text-light text-xs font-bold tracking-widest uppercase py-1 px-2 focus:outline-none focus:border-primary placeholder:text-light/20 mr-4"
                                        autoFocus
                                        onBlur={() => !searchValue && setIsSearchOpen(false)}
                                        onChange={(e) => setSearchValue(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && searchValue.trim()) {
                                                window.location.href = `/search?q=${encodeURIComponent(searchValue)}`;
                                                setIsSearchOpen(false);
                                            }
                                        }}
                                        value={searchValue}
                                    />
                                )}
                            </AnimatePresence>
                            <button
                                onClick={() => {
                                    setIsSearchOpen(!isSearchOpen);
                                    if (isSearchOpen && searchValue.trim()) {
                                        window.location.href = `/search?q=${encodeURIComponent(searchValue)}`;
                                    }
                                }}
                                className="text-light/70 hover:text-primary transition-colors p-2"
                            >
                                <Search size={18} />
                            </button>
                        </div>

                        <div className="h-6 w-px bg-white/10 mx-2" />

                        <a href="#contact">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 bg-primary hover:bg-white text-dark py-3 rounded-full text-[10px] font-black uppercase tracking-[0.25em] transition-all duration-500 shadow-xl shadow-primary/20 hover:shadow-white/30 flex items-center justify-center leading-none text-center"
                            >
                                Start Project
                            </motion.button>
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-light p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 200 }}
                        className="fixed inset-0 z-[110] bg-[#050505] backdrop-blur-3xl p-10 flex flex-col items-center justify-center text-center"
                    >
                        <button
                            className="absolute top-10 right-10 text-light p-5 bg-white/5 rounded-full border border-white/10"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <X size={32} />
                        </button>

                        <div className="space-y-12 overflow-y-auto max-h-[70vh] py-10 w-full flex flex-col items-center">
                            {navLinks.map((link) => (
                                <div key={link.label} className="space-y-6 w-full flex flex-col items-center">
                                    <a
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-4xl md:text-5xl font-black text-light hover:text-primary transition-colors uppercase tracking-tighter block leading-none"
                                    >
                                        {link.label}
                                    </a>
                                    <div className="flex flex-col items-center space-y-8 border-t border-white/5 pt-12 w-full max-w-[340px]">
                                        {link.subItems?.map(sub => (
                                            <a key={sub.label} href={sub.href} onClick={() => setIsMobileMenuOpen(false)} className="text-light/50 text-sm font-black uppercase tracking-[0.2em] block py-2 text-center hover:text-primary transition-colors">{sub.label}</a>
                                        ))}
                                        {link.columns?.map(col => (
                                            <div key={col.title} className="space-y-5 flex flex-col items-center w-full">
                                                {col.href ? (
                                                    <a
                                                        href={col.href}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                        className="text-[10px] font-black text-primary/30 uppercase tracking-[0.4em] mt-10 mb-3 text-center block hover:text-primary transition-colors"
                                                    >
                                                        {col.title}
                                                    </a>
                                                ) : (
                                                    <p className="text-[10px] font-black text-primary/30 uppercase tracking-[0.4em] mt-10 mb-3 text-center">{col.title}</p>
                                                )}
                                                <div className="flex flex-col items-center gap-3">
                                                    {col.items.map((item, itemIdx) => {
                                                        const itemLabel = typeof item === 'string' ? item : item.label;
                                                        const itemHref = typeof item === 'string' ? (col.href || "#") : item.href;
                                                        return (
                                                            <a
                                                                key={typeof item === 'string' ? item : `${item.label}-${itemIdx}`}
                                                                href={itemHref}
                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                                className="text-light/30 text-[13px] font-bold uppercase tracking-widest block py-2 text-center hover:text-light transition-colors"
                                                            >
                                                                {itemLabel}
                                                            </a>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 border-t border-white/10 pt-10">
                            <button className="w-full bg-primary text-dark h-20 rounded-3xl font-black uppercase tracking-widest text-xl shadow-2xl shadow-primary/20 flex items-center justify-center leading-none">
                                Start Project
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
