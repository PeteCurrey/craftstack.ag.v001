"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const regions = [
  { id: "highlands", name: "Highlands", x: 45, y: 15, slug: "craft-gin-scotland", type: "Spirits Hub" },
  { id: "yorkshire", name: "Yorkshire", x: 55, y: 45, slug: "craft-beer-leeds", type: "Beer Capital" },
  { id: "somerset", name: "Somerset", x: 40, y: 75, slug: "somerset-cider-producers", type: "Cider Heart" },
];

export default function RegionalMap() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="section-dark py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-copper/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">Regional Intelligence</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-cream mb-6">
              Discover by <span className="italic text-gold">Terroir</span>
            </h2>
            <p className="text-cream/60 text-lg leading-relaxed mb-8 max-w-xl font-body">
              The soul of artisan craft is tied to the land. From the peat-rich waters of the Highlands to 
              the heritage apple orchards of Somerset, explore the regions defining the UK's craft renaissance.
            </p>

            <div className="space-y-4">
              {regions.map((region) => (
                <Link
                  key={region.id}
                  href={`/regions/${region.slug}`}
                  onMouseEnter={() => setHovered(region.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex items-center justify-between p-4 border rounded-sm transition-all group ${
                    hovered === region.id ? "bg-copper/10 border-copper/40 translate-x-2" : "border-white/5"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-sm transition-colors ${hovered === region.id ? "bg-copper text-cream" : "bg-white/5 text-white/30"}`}>
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="font-display text-lg text-cream">{region.name}</p>
                      <p className="text-[10px] uppercase tracking-widest text-gold/60 font-bold">{region.type}</p>
                    </div>
                  </div>
                  <ArrowRight size={20} className={`text-gold transition-all ${hovered === region.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`} />
                </Link>
              ))}
            </div>

            <div className="mt-12">
              <Link href="/producers" className="btn-primary">
                View All Regions
              </Link>
            </div>
          </div>

          {/* Interactive SVG Map */}
          <div className="order-1 lg:order-2 flex justify-center relative">
            <div className="relative w-full max-w-[400px] aspect-[3/4]">
              <svg viewBox="0 0 100 100" className="w-full h-full text-white/10 fill-current stroke-white/5 stroke-[0.5]">
                {/* Simplified UK Outline */}
                <path d="M45,5 L50,8 L55,15 L60,25 L58,35 L65,45 L62,55 L68,65 L65,80 L55,90 L45,95 L35,90 L30,80 L25,70 L28,60 L22,50 L25,40 L20,30 L25,20 L35,10 Z" />
                
                {/* Connection lines */}
                {hovered && (
                  <motion.line
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    x1="10" y1="50"
                    x2={regions.find(r => r.id === hovered)?.x}
                    y2={regions.find(r => r.id === hovered)?.y}
                    className="stroke-copper/30 stroke-1 stroke-dash-2"
                  />
                )}

                {/* Region Points */}
                {regions.map((region) => (
                  <g key={region.id} className="cursor-pointer">
                    <motion.circle
                      cx={region.x}
                      cy={region.y}
                      r={hovered === region.id ? 4 : 2}
                      className={`transition-all duration-300 ${
                        hovered === region.id ? "fill-gold shadow-[0_0_15px_rgba(212,175,55,0.8)]" : "fill-copper/60"
                      }`}
                      onMouseEnter={() => setHovered(region.id)}
                      onMouseLeave={() => setHovered(null)}
                    />
                    {hovered === region.id && (
                      <motion.circle
                        cx={region.x}
                        cy={region.y}
                        r={8}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.2 }}
                        className="fill-gold"
                      />
                    )}
                  </g>
                ))}
              </svg>

              {/* Float label */}
              {hovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    position: "absolute", 
                    left: `${regions.find(r => r.id === hovered)!.x}%`, 
                    top: `${regions.find(r => r.id === hovered)!.y - 10}%` 
                  }}
                  className="bg-cream text-ink px-3 py-1.5 rounded-sm shadow-xl border border-copper/20 -translate-x-1/2 pointer-events-none"
                >
                  <p className="font-display text-sm">{regions.find(r => r.id === hovered)!.name}</p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
