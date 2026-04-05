import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full border-t border-white/5 bg-dark pt-32 pb-20 overflow-hidden relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10" />

            {/* Centered Content */}
            <div className="w-full flex justify-center px-6">
                <div className="w-full max-w-2xl">
                    <div className="flex flex-col items-center space-y-16">

                        {/* Logo */}
                        <div className="relative w-80 h-28">
                            <Image
                                src="/images/logo.png"
                                alt="Performance Lab Logo"
                                fill
                                className="object-contain"
                            />
                        </div>

                        {/* Description */}
                        <p className="text-light/40 font-medium leading-relaxed text-base tracking-tight text-center w-full">
                            Interactive entertainment agency specializing in high-impact immersive characters and performances
                        </p>

                        {/* Divider */}
                        <div className="w-full border-t border-white/5" />

                        {/* Discovery Section */}
                        <div className="space-y-4 w-full flex flex-col items-center">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.6em] text-light/20">Discovery</h4>
                            <ul className="space-y-3 flex flex-col items-center">
                                <li><Link href="/characters" className="text-light/60 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.2em] hover:scale-105 inline-block">Character Lab</Link></li>
                                <li><Link href="/services" className="text-light/60 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.2em] hover:scale-105 inline-block">Services</Link></li>
                            </ul>
                        </div>

                        {/* Client Desk Section */}
                        <div className="space-y-4 w-full flex flex-col items-center">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.6em] text-light/20">Client Desk</h4>
                            <ul className="space-y-3 flex flex-col items-center">
                                <li><a href="mailto:info@performance-lab.com" className="text-light/60 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.2em] hover:scale-105 inline-block">Email Inquiry</a></li>
                                <li><a href="https://wa.me/34630787144" target="_blank" className="text-light/60 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.2em] hover:scale-105 inline-block">WhatsApp Hub</a></li>
                                <li><Link href="/#contact" className="text-primary font-black uppercase text-[12px] tracking-[0.2em] hover:scale-110 transition-transform inline-block">Start Project</Link></li>
                            </ul>
                        </div>

                        {/* Social Links */}
                        <div className="space-y-4 w-full flex flex-col items-center">
                            <ul className="space-y-3 flex flex-col items-center">
                                <li><a href="#" className="text-light/30 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.3em] hover:scale-105 inline-block">Instagram</a></li>
                                <li><a href="#" className="text-light/30 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.3em] hover:scale-105 inline-block">Youtube</a></li>
                                <li><a href="#" className="text-light/30 hover:text-primary transition-all font-black uppercase text-[12px] tracking-[0.3em] hover:scale-105 inline-block">LinkedIn</a></li>
                            </ul>
                        </div>

                        {/* Divider */}
                        <div className="w-full border-t border-white/5" />

                        {/* Copyright */}
                        <div className="text-light/5 text-[9px] font-black uppercase tracking-[0.3em] text-center w-full">
                            © 2026 PERFORMANCE LAB. PRECISION ENGINEERED ENTERTAINMENT.
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
}

