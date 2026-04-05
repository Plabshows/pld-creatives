"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { searchContent, SearchResult } from "@/lib/search";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";
    const [results, setResults] = useState<SearchResult[]>([]);

    useEffect(() => {
        if (query) {
            const res = searchContent(query);
            // Remove duplicates based on URL
            const unique = res.filter((v, i, a) => a.findIndex(t => (t.url === v.url)) === i);
            setResults(unique);
        } else {
            setResults([]);
        }
    }, [query]);

    return (
        <div className="pt-40 pb-20 container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-black text-light mb-8">
                    Search Results for <span className="text-primary">"{query}"</span>
                </h1>

                {results.length > 0 ? (
                    <div className="grid gap-6">
                        {results.map((result, index) => (
                            <Link
                                key={index}
                                href={result.url}
                                className="group block p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:bg-white/10"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70 mb-2 block">
                                            {result.category}
                                        </span>
                                        <h3 className="text-2xl font-bold text-light mb-3 group-hover:text-primary transition-colors">
                                            {result.title}
                                        </h3>
                                        <p className="text-light/60 line-clamp-2">
                                            {result.description}
                                        </p>
                                    </div>
                                    <div className="ml-4 h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-light group-hover:text-dark transition-colors">
                                            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5 dashed">
                        <p className="text-light/40 text-lg">No results found matching your query.</p>
                        <p className="text-light/20 text-sm mt-2">Try searching for "Mirror Family", "DJs", or "Fire Shows"</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <main className="bg-dark min-h-screen">
            <Navbar />
            <Suspense fallback={
                <div className="pt-40 container mx-auto px-6 text-center text-light/50">
                    Loading search...
                </div>
            }>
                <SearchContent />
            </Suspense>
            <Footer />
        </main>
    );
}
