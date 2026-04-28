"use client";

import React, { useState, useEffect } from "react";
import { Search, X, Command, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { producers } from "@/data/mock/producers";
import { products } from "@/data/mock/products";
import { articles } from "@/data/mock/articles";

export default function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const results = {
    producers: producers.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 3),
    products: products.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 3),
    articles: articles.filter((a) =>
      a.title.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 3),
  };

  const hasResults = query.length > 1 && (results.producers.length > 0 || results.products.length > 0 || results.articles.length > 0);

  const navigate = (path: string) => {
    router.push(path);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 bg-ink/5 hover:bg-ink/10 border border-ink/10 rounded-sm transition-colors group"
      >
        <Search size={14} className="text-ink/40 group-hover:text-copper" />
        <span className="text-xs text-ink/40 font-medium hidden md:inline">Search...</span>
        <kbd className="hidden md:flex items-center gap-1 px-1.5 py-0.5 rounded border border-ink/10 bg-white text-[10px] text-ink/30 font-sans">
          <Command size={10} />K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl bg-cream border border-copper/20 rounded-sm shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4 border-b border-copper/10">
                <Search size={20} className="text-copper" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search producers, products, or editorial..."
                  className="flex-grow bg-transparent border-none focus:outline-none text-ink placeholder:text-ink/30 font-body"
                />
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-ink/5 rounded-full transition-colors"
                >
                  <X size={18} className="text-ink/30" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2 scrollbar-artisan">
                {!query ? (
                  <div className="p-8 text-center">
                    <p className="text-ink/40 text-sm italic">
                      Type to discover independent spirits, breweries, and stories...
                    </p>
                  </div>
                ) : hasResults ? (
                  <div className="space-y-6 p-2">
                    {results.producers.length > 0 && (
                      <div>
                        <h3 className="px-3 text-[10px] uppercase tracking-[0.2em] text-copper/60 font-bold mb-2">Producers</h3>
                        <div className="space-y-1">
                          {results.producers.map(p => (
                            <button
                              key={p.id}
                              onClick={() => navigate(`/producers/${p.region}/${p.slug}`)}
                              className="w-full text-left px-3 py-2 rounded-sm hover:bg-copper/5 flex items-center justify-between group transition-colors"
                            >
                              <div>
                                <p className="text-sm font-medium text-ink group-hover:text-copper">{p.name}</p>
                                <p className="text-[10px] text-ink/40">{p.location} · {p.type}</p>
                              </div>
                              <ArrowRight size={14} className="text-copper/0 group-hover:text-copper transition-all transform group-hover:translate-x-1" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {results.products.length > 0 && (
                      <div>
                        <h3 className="px-3 text-[10px] uppercase tracking-[0.2em] text-copper/60 font-bold mb-2">Products</h3>
                        <div className="space-y-1">
                          {results.products.map(p => (
                            <button
                              key={p.id}
                              onClick={() => navigate(`/products/${p.type}/${p.producerSlug}/${p.slug}`)}
                              className="w-full text-left px-3 py-2 rounded-sm hover:bg-copper/5 flex items-center justify-between group transition-colors"
                            >
                              <div>
                                <p className="text-sm font-medium text-ink group-hover:text-copper">{p.name}</p>
                                <p className="text-[10px] text-ink/40">{p.producerName} · {p.style}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-display text-gold">{p.editorialRating}</span>
                                <ArrowRight size={14} className="text-copper/0 group-hover:text-copper transition-all transform group-hover:translate-x-1" />
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {results.articles.length > 0 && (
                      <div>
                        <h3 className="px-3 text-[10px] uppercase tracking-[0.2em] text-copper/60 font-bold mb-2">The Stack</h3>
                        <div className="space-y-1">
                          {results.articles.map(a => (
                            <button
                              key={a.id}
                              onClick={() => navigate(`/editorial/${a.slug}`)}
                              className="w-full text-left px-3 py-2 rounded-sm hover:bg-copper/5 flex items-center justify-between group transition-colors"
                            >
                              <div>
                                <p className="text-sm font-medium text-ink group-hover:text-copper">{a.title}</p>
                                <p className="text-[10px] text-ink/40">{a.category} · {a.readTime} min read</p>
                              </div>
                              <ArrowRight size={14} className="text-copper/0 group-hover:text-copper transition-all transform group-hover:translate-x-1" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-ink/40 text-sm">No results found for "{query}"</p>
                  </div>
                )}
              </div>

              <div className="p-3 bg-ink/[0.02] border-t border-copper/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-[10px] text-ink/30">
                    <kbd className="px-1 py-0.5 border border-ink/10 rounded bg-white">Enter</kbd>
                    <span>to select</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-ink/30">
                    <kbd className="px-1 py-0.5 border border-ink/10 rounded bg-white">↑↓</kbd>
                    <span>to navigate</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-ink/30">
                  <kbd className="px-1 py-0.5 border border-ink/10 rounded bg-white">Esc</kbd>
                  <span>to close</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
