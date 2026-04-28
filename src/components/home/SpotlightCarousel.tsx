"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Award } from "lucide-react";
import { products } from "@/data/mock/products";

const typeLabels: Record<string, string> = {
  beer: "Craft Beer",
  spirits: "Craft Spirits",
  wine: "Artisan Wine",
  cider: "Cider",
  mead: "Mead",
};

const typeColors: Record<string, string> = {
  beer: "bg-amber-700/80",
  spirits: "bg-copper/80",
  wine: "bg-purple-800/80",
  cider: "bg-emerald-700/80",
  mead: "bg-gold-dark/80",
};

const spotlightProducts = products.slice(0, 5);

export default function SpotlightCarousel() {
  const [active, setActive] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % spotlightProducts.length);
    }, 5000);
  };

  useEffect(() => {
    if (isAutoPlaying) startAutoPlay();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isAutoPlaying]);

  const go = (dir: "prev" | "next") => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsAutoPlaying(false);
    setActive((prev) =>
      dir === "next"
        ? (prev + 1) % spotlightProducts.length
        : (prev - 1 + spotlightProducts.length) % spotlightProducts.length
    );
  };

  const current = spotlightProducts[active];

  return (
    <section className="section-dark py-20 overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                This Week's Best
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-cream">
              Spotlight
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => go("prev")}
              className="w-10 h-10 rounded-full border border-cream/20 text-cream/60 hover:border-gold/50 hover:text-gold flex items-center justify-center transition-all"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go("next")}
              className="w-10 h-10 rounded-full border border-cream/20 text-cream/60 hover:border-gold/50 hover:text-gold flex items-center justify-center transition-all"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Main Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[480px]">
          {/* Active Card — Large */}
          <div className="lg:col-span-7 relative rounded-sm overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="relative h-[400px] lg:h-full"
              >
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  {/* Type badge */}
                  <div className={`inline-flex items-center gap-1.5 text-xs tracking-widest uppercase px-3 py-1 rounded-sm text-cream w-fit mb-4 ${typeColors[current.type]}`}>
                    {typeLabels[current.type]}
                  </div>

                  {/* Name */}
                  <h3 className="font-display text-3xl text-cream mb-1">
                    {current.name}
                  </h3>
                  <p className="text-cream/60 text-sm mb-4">
                    {current.producerName} · {current.style} · {current.abv}% ABV
                  </p>

                  {/* Ratings */}
                  <div className="flex items-center gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center">
                        <span className="font-display text-gold text-sm">
                          {current.editorialRating}
                        </span>
                      </div>
                      <div>
                        <div className="text-cream/40 text-[10px] tracking-wide uppercase">
                          Editorial
                        </div>
                        <div className="text-cream/70 text-xs">Score</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          size={12}
                          className={
                            i <= Math.round(current.communityRating)
                              ? "text-gold fill-gold"
                              : "text-cream/20"
                          }
                        />
                      ))}
                      <span className="text-cream/50 text-xs ml-1">
                        ({current.reviewCount})
                      </span>
                    </div>

                    {current.award && (
                      <div className="flex items-center gap-1.5 text-gold/80 text-xs">
                        <Award size={12} />
                        {current.award}
                      </div>
                    )}
                  </div>

                  <Link
                    href={`/products/${current.type}/${current.producerSlug}/${current.slug}`}
                    className="btn-primary w-fit text-sm"
                  >
                    Read Tasting Notes
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Thumbnail Stack */}
          <div className="lg:col-span-5 flex flex-row lg:flex-col gap-3">
            {spotlightProducts.map((product, idx) => (
              <button
                key={product.id}
                onClick={() => setActive(idx)}
                className={`relative flex-1 lg:flex-none lg:h-full rounded-sm overflow-hidden transition-all duration-200 group ${
                  idx === active
                    ? "ring-2 ring-gold/60"
                    : "opacity-60 hover:opacity-90"
                }`}
              >
                <div className="relative h-20 lg:h-full min-h-[70px]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-ink/50" />
                  <div className="absolute inset-0 flex flex-col justify-end p-3">
                    <div className="text-cream text-xs font-medium truncate hidden lg:block">
                      {product.name}
                    </div>
                    <div className={`text-[10px] tracking-wide text-cream/60 hidden lg:block`}>
                      {typeLabels[product.type]}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {spotlightProducts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === active
                  ? "w-8 h-1.5 bg-gold"
                  : "w-1.5 h-1.5 bg-cream/20"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
