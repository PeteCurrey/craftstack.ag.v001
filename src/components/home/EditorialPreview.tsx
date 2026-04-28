"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { articles } from "@/data/mock/articles";
import { format } from "date-fns";

const categoryColors: Record<string, string> = {
  "Brewery Profiles": "text-amber-600",
  "Distillery Stories": "text-copper",
  "Ingredient Deep Dives": "text-emerald-700",
  "Technique Guides": "text-slate",
  "Regional Spotlights": "text-purple-700",
  "Award Winners": "text-gold-dark",
};

export default function EditorialPreview() {
  const featured = articles.filter((a) => a.featured).slice(0, 1)[0];
  const rest = articles.filter((a) => !a.featured || a.id !== featured.id).slice(0, 3);

  return (
    <section className="section-dark py-20">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                Editorial
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-cream">
              The Stack
            </h2>
          </div>
          <Link
            href="/editorial"
            className="hidden md:flex items-center gap-2 text-gold text-sm font-medium tracking-wide uppercase hover:gap-3 transition-all"
          >
            All Stories
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Article — Large */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 relative rounded-sm overflow-hidden group"
            >
              <Link href={`/editorial/${featured.slug}`} className="block relative h-[440px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <span
                    className={`text-xs tracking-widest uppercase font-medium mb-3 ${categoryColors[featured.category]}`}
                  >
                    {featured.category}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-cream mb-3 leading-tight">
                    {featured.title}
                  </h3>
                  <p className="text-cream/60 text-sm leading-relaxed mb-5 max-w-lg">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={featured.author.avatar}
                      alt={featured.author.name}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <div>
                      <p className="text-cream/80 text-sm font-medium">{featured.author.name}</p>
                      <p className="text-cream/40 text-xs">{featured.author.role}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1 text-cream/40 text-xs">
                      <Clock size={12} />
                      {featured.readTime} min read
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Side Articles */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {rest.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex gap-4 bg-cream/5 border border-cream/8 rounded-sm overflow-hidden hover:border-gold/20 transition-colors"
              >
                <div className="relative w-28 flex-shrink-0">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <Link
                  href={`/editorial/${article.slug}`}
                  className="flex flex-col justify-center py-4 pr-4"
                >
                  <span
                    className={`text-xs tracking-widest uppercase font-medium mb-1.5 ${categoryColors[article.category]}`}
                  >
                    {article.category}
                  </span>
                  <h4 className="font-display text-base text-cream leading-snug mb-2 group-hover:text-gold transition-colors">
                    {article.title}
                  </h4>
                  <div className="flex items-center gap-2 text-cream/30 text-xs">
                    <Clock size={10} />
                    {article.readTime} min ·{" "}
                    {format(new Date(article.publishDate), "d MMM yyyy")}
                  </div>
                </Link>
              </motion.div>
            ))}

            {/* View All CTA */}
            <Link
              href="/editorial"
              className="flex items-center justify-between p-5 bg-copper/10 border border-copper/20 rounded-sm hover:bg-copper/15 transition-colors group"
            >
              <div>
                <p className="font-display text-xl text-cream">
                  Read The Stack
                </p>
                <p className="text-cream/40 text-xs mt-1">
                  Craft drinks journalism from expert editors
                </p>
              </div>
              <ArrowRight
                size={20}
                className="text-copper group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
