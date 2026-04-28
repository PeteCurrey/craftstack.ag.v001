"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, CheckCircle } from "lucide-react";
import { producers } from "@/data/mock/producers";

const typeIcons: Record<string, string> = {
  beer: "🍺",
  spirits: "🥃",
  wine: "🍷",
  cider: "🍎",
  mead: "🍯",
};

const typeName: Record<string, string> = {
  beer: "Craft Beer",
  spirits: "Craft Spirits",
  wine: "Artisan Wine",
  cider: "Cider",
  mead: "Mead",
};

export default function FeaturedProducers() {
  const featured = producers.slice(0, 4);

  return (
    <section className="section-warm py-20">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">
                Meet the Makers
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-ink">
              Featured Producers
            </h2>
          </div>
          <Link
            href="/producers"
            className="hidden md:flex items-center gap-2 text-copper text-sm font-medium tracking-wide uppercase hover:gap-3 transition-all"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Producer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {featured.map((producer) => (
            <motion.div
              key={producer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-artisan group shimmer-shaft"
            >
              {/* Hero Image */}
              <Link
                href={`/producers/${producer.region}/${producer.slug}`}
                className="relative block h-52 overflow-hidden"
              >
                <Image
                  src={producer.heroImage}
                  alt={producer.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />

                {/* Type Badge */}
                <div className="absolute top-3 left-3">
                  <span className="badge-copper">
                    {typeIcons[producer.type]} {typeName[producer.type]}
                  </span>
                </div>

                {/* Stockist badge */}
                {producer.takingOnStockists && (
                  <div className="absolute top-3 right-3">
                    <span className="badge-gold flex items-center gap-1">
                      <CheckCircle size={10} />
                      Taking Stockists
                    </span>
                  </div>
                )}

                {/* Logo */}
                <div className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-cream/90 overflow-hidden border-2 border-cream">
                  <Image
                    src={producer.logo}
                    alt={`${producer.name} logo`}
                    fill
                    className="object-cover"
                  />
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Link
                      href={`/producers/${producer.region}/${producer.slug}`}
                      className="font-display text-xl text-ink hover:text-copper transition-colors leading-tight"
                    >
                      {producer.name}
                    </Link>
                    <div className="flex items-center gap-1.5 text-ink/40 text-xs mt-1">
                      <MapPin size={11} />
                      {producer.location}
                    </div>
                  </div>
                  <span className="text-xs text-ink/30 uppercase tracking-wide pt-1">
                    Est. {producer.foundingYear}
                  </span>
                </div>

                <p className="text-ink/60 text-sm leading-relaxed mb-4 line-clamp-2">
                  {producer.ethos}
                </p>

                {/* Certifications */}
                {producer.certifications.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {producer.certifications.map((cert) => (
                      <span key={cert} className="cert-tag">
                        {cert}
                      </span>
                    ))}
                  </div>
                )}

                {/* Standout Product */}
                <div className="border-t border-copper/10 pt-4">
                  <p className="text-xs text-ink/40 uppercase tracking-wide mb-1">
                    Standout Product
                  </p>
                  <p className="text-sm text-ink/80 font-medium">
                    {producer.standoutProduct}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="md:hidden text-center mt-8">
          <Link href="/producers" className="btn-secondary">
            View All Producers
          </Link>
        </div>
      </div>
    </section>
  );
}
