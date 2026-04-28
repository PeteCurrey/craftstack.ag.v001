"use client";

import React from "react";
import { motion } from "framer-motion";

const colors = [
  { name: "Copper", hex: "#8B3A0F", class: "bg-copper" },
  { name: "Cream", hex: "#F5EDD3", class: "bg-cream" },
  { name: "Ink Black", hex: "#0F0F0F", class: "bg-ink" },
  { name: "Slate Blue", hex: "#3A4A6B", class: "bg-slate" },
  { name: "Pale Gold", hex: "#D4AF37", class: "bg-gold" },
];

const typography = [
  { label: "Display - Abril Fatface", class: "font-display text-4xl", desc: "Used for high-impact headings and brand expression." },
  { label: "Editorial - Merriweather", class: "font-body text-lg", desc: "Used for body copy, stories, and detailed information." },
];

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen section-warm py-20">
      <div className="section-container">
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Style Guide</span>
          </div>
          <h1 className="font-display text-6xl text-ink">Design System</h1>
          <p className="text-ink/60 max-w-2xl mt-4 leading-relaxed">
            "Artisan craft meets editorial excellence." A design language built on texture, 
            high-contrast typography, and a palette inspired by copper stills and aged oak.
          </p>
        </header>

        <div className="space-y-24">
          {/* Colors */}
          <section>
            <h2 className="font-display text-3xl text-ink mb-10">Palette</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {colors.map((color) => (
                <div key={color.name} className="group">
                  <div className={`h-40 rounded-sm ${color.class} border border-ink/5 mb-4 shadow-sm group-hover:scale-[1.02] transition-transform`} />
                  <p className="font-display text-lg text-ink">{color.name}</p>
                  <p className="text-xs text-ink/40 uppercase tracking-widest">{color.hex}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section>
            <h2 className="font-display text-3xl text-ink mb-10">Typography</h2>
            <div className="space-y-12">
              {typography.map((t) => (
                <div key={t.label} className="border-b border-copper/10 pb-12">
                  <p className="text-xs text-copper tracking-[0.2em] uppercase mb-6">{t.label}</p>
                  <p className={t.class}>The quick brown fox jumps over the lazy dog.</p>
                  <p className="text-sm text-ink/60 mt-4 max-w-xl">{t.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Components */}
          <section>
            <h2 className="font-display text-3xl text-ink mb-10">Utility Components</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-6">
                <p className="text-xs text-copper tracking-[0.2em] uppercase">Buttons</p>
                <div className="flex flex-col gap-4">
                  <button className="btn-primary w-fit">Primary Button</button>
                  <button className="btn-secondary w-fit">Secondary Button</button>
                  <button className="btn-gold w-fit">Gold CTA Button</button>
                  <button className="btn-ghost w-fit">Ghost Button</button>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-xs text-copper tracking-[0.2em] uppercase">Badges</p>
                <div className="flex flex-wrap gap-3">
                  <span className="badge-copper">Craft Spirits</span>
                  <span className="badge-gold">Award Winner</span>
                  <span className="badge-slate">Micro Distillery</span>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-xs text-copper tracking-[0.2em] uppercase">Editorial Rating</p>
                <div className="score-circle w-20 h-20">
                  <span className="font-display text-3xl text-gold">94</span>
                </div>
              </div>
            </div>
          </section>

          {/* Textures */}
          <section>
            <h2 className="font-display text-3xl text-ink mb-10">Artisan Surfaces</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-12 bg-cream border border-copper/10 rounded-sm relative overflow-hidden group">
                <div className="grain-overlay opacity-10" />
                <p className="relative z-10 font-display text-2xl text-ink">Grainy Cream</p>
                <p className="relative z-10 text-sm text-ink/60 mt-2 italic">Standard editorial surface</p>
              </div>
              <div className="p-12 bg-ink border border-white/5 rounded-sm relative overflow-hidden group">
                <div className="grain-overlay opacity-5" />
                <p className="relative z-10 font-display text-2xl text-cream">Textured Ink</p>
                <p className="relative z-10 text-sm text-cream/40 mt-2 italic">High-contrast focus sections</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
