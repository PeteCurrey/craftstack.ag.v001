"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Beer, Wine, Beaker, Star } from "lucide-react";

const roles = [
  {
    id: "producer",
    icon: <Beaker size={24} />,
    title: "I'm a Producer",
    description:
      "List your brewery, distillery, or winery. Connect with trade buyers. Build your audience.",
    href: "/for-producers",
    cta: "Start your listing",
    accent: "copper" as const,
  },
  {
    id: "buyer",
    icon: <Award size={24} />,
    title: "I'm a Trade Buyer",
    description:
      "Discover brilliant independents. Access trade pricing, MOQs, and direct producer contact.",
    href: "/for-buyers",
    cta: "Access Buyer Hub",
    accent: "slate" as const,
  },
  {
    id: "consumer",
    icon: <Beer size={24} />,
    title: "I'm a Consumer",
    description:
      "Find craft drinks you'll love. Track your cellar. Discover producers near you.",
    href: "/join-craft-stack",
    cta: "Take the taste quiz",
    accent: "gold" as const,
  },
];

const stats = [
  { value: "1,200+", label: "Independent Producers" },
  { value: "8,400+", label: "Products Reviewed" },
  { value: "340+", label: "Trade Buyers" },
  { value: "96", label: "Avg Editorial Score" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Full-bleed background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1527281405613-3974d4677e4b?w=2400&h=1400&fit=crop&q=85"
          alt="Copper pot stills in an artisan distillery"
          fill
          className="object-cover"
          priority
        />
        {/* Multi-stop gradient for editorial overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 section-container pb-16 pt-40 w-full">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-10 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              The Independent Drinks Platform
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-cream leading-[1.05] mb-6"
          >
            Where{" "}
            <span className="italic text-gold">Independent</span>
            <br />
            Drinks Find
            <br />
            Their{" "}
            <span className="italic text-copper-light">Audience</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream/75 text-lg md:text-xl font-body mb-10 leading-relaxed max-w-2xl"
          >
            The world's most visually compelling intelligence, community, and
            marketplace platform for craft beer, craft spirits, artisan wine,
            cider, and mead.
          </motion.p>

          {/* Role CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-16"
          >
            <Link
              href="/for-producers"
              className="btn-primary"
            >
              For Producers
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/for-buyers"
              className="btn-ghost"
            >
              Buyer Intelligence
            </Link>
            <Link
              href="/join-craft-stack"
              className="btn-gold"
            >
              <Star size={14} />
              Take the Taste Quiz
            </Link>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-cream/10 border border-cream/10 rounded-sm overflow-hidden"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-ink/40 backdrop-blur-sm px-6 py-4 text-center"
            >
              <div className="font-display text-2xl md:text-3xl text-gold">
                {stat.value}
              </div>
              <div className="text-cream/50 text-xs tracking-wide mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-cream/40 to-transparent" />
        <span className="text-cream/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
