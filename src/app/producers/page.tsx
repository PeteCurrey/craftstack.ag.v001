"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Filter, MapPin, CheckCircle, X } from "lucide-react";
import { producers, type Producer } from "@/data/mock/producers";

const drinkTypes = ["All", "beer", "spirits", "wine", "cider", "mead"] as const;
const regions = ["All", "highlands", "yorkshire", "somerset", "sussex", "cotswolds", "scotland"] as const;
const sizes = ["All", "nano", "micro", "regional"] as const;
const certs = ["Organic", "Vegan", "B-Corp"];
const distStatuses = ["All", "local", "national", "export"] as const;

const typeLabels: Record<string, string> = {
  beer: "Craft Beer 🍺",
  spirits: "Craft Spirits 🥃",
  wine: "Artisan Wine 🍷",
  cider: "Cider 🍎",
  mead: "Mead 🍯",
};

const sizeLabels: Record<string, string> = {
  nano: "Nano",
  micro: "Micro",
  regional: "Regional",
};

export default function ProducerDirectoryPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [sizeFilter, setSizeFilter] = useState("All");
  const [certFilter, setCertFilter] = useState<string[]>([]);
  const [distFilter, setDistFilter] = useState("All");
  const [stockistsOnly, setStockistsOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const toggleCert = (cert: string) => {
    setCertFilter((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
  };

  const filtered = useMemo(() => {
    return producers.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
          !p.location.toLowerCase().includes(search.toLowerCase()) &&
          !p.ethos.toLowerCase().includes(search.toLowerCase())) return false;
      if (typeFilter !== "All" && p.type !== typeFilter) return false;
      if (regionFilter !== "All" && p.region !== regionFilter) return false;
      if (sizeFilter !== "All" && p.size !== sizeFilter) return false;
      if (distFilter !== "All" && p.distributionStatus !== distFilter) return false;
      if (certFilter.length > 0 && !certFilter.every((c) => p.certifications.includes(c))) return false;
      if (stockistsOnly && !p.takingOnStockists) return false;
      return true;
    });
  }, [search, typeFilter, regionFilter, sizeFilter, certFilter, distFilter, stockistsOnly]);

  const activeFilterCount = [
    typeFilter !== "All",
    regionFilter !== "All",
    sizeFilter !== "All",
    distFilter !== "All",
    certFilter.length > 0,
    stockistsOnly,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen section-warm">
      {/* Page Header */}
      <div className="section-dark py-16">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase">
              1,200+ Independent Producers
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-cream mb-4">
            Producer Directory
          </h1>
          <p className="text-cream/60 max-w-2xl">
            Discover the independent breweries, distilleries, wineries, cider
            makers, and meaderies behind Britain's finest craft drinks.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="sticky top-[60px] z-40 bg-cream/95 backdrop-blur-md border-b border-copper/10 shadow-sm">
        <div className="section-container py-4">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative flex-grow max-w-lg">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search producers, locations, styles…"
                className="w-full pl-10 pr-4 py-2.5 bg-cream-dark border border-copper/15 rounded-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-copper/40 text-sm"
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 border rounded-sm text-sm font-medium transition-colors ${
                showFilters || activeFilterCount > 0
                  ? "bg-copper text-cream border-copper"
                  : "border-copper/20 text-ink/70 hover:border-copper/40"
              }`}
            >
              <Filter size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-gold text-ink text-xs flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Taking Stockists */}
            <button
              onClick={() => setStockistsOnly(!stockistsOnly)}
              className={`hidden md:flex items-center gap-2 px-4 py-2.5 border rounded-sm text-sm font-medium transition-colors ${
                stockistsOnly
                  ? "bg-gold/20 border-gold/40 text-gold-dark"
                  : "border-copper/15 text-ink/50 hover:border-copper/30"
              }`}
            >
              <CheckCircle size={14} />
              Taking Stockists
            </button>

            {/* Results count */}
            <span className="text-xs text-ink/40 ml-auto hidden md:block">
              {filtered.length} producer{filtered.length !== 1 && "s"}
            </span>
          </div>

          {/* Filter Drawer */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-copper/10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {/* Type */}
              <div>
                <label className="text-xs text-ink/40 uppercase tracking-wide block mb-2">Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full border border-copper/15 rounded-sm px-3 py-2 text-sm bg-cream text-ink focus:outline-none focus:border-copper/40"
                >
                  {drinkTypes.map((t) => (
                    <option key={t} value={t}>
                      {t === "All" ? "All Types" : typeLabels[t]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Region */}
              <div>
                <label className="text-xs text-ink/40 uppercase tracking-wide block mb-2">Region</label>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="w-full border border-copper/15 rounded-sm px-3 py-2 text-sm bg-cream text-ink focus:outline-none focus:border-copper/40"
                >
                  {regions.map((r) => (
                    <option key={r} value={r}>
                      {r === "All" ? "All Regions" : r.charAt(0).toUpperCase() + r.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Size */}
              <div>
                <label className="text-xs text-ink/40 uppercase tracking-wide block mb-2">Size</label>
                <select
                  value={sizeFilter}
                  onChange={(e) => setSizeFilter(e.target.value)}
                  className="w-full border border-copper/15 rounded-sm px-3 py-2 text-sm bg-cream text-ink focus:outline-none focus:border-copper/40"
                >
                  {sizes.map((s) => (
                    <option key={s} value={s}>
                      {s === "All" ? "All Sizes" : sizeLabels[s]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Distribution */}
              <div>
                <label className="text-xs text-ink/40 uppercase tracking-wide block mb-2">Distribution</label>
                <select
                  value={distFilter}
                  onChange={(e) => setDistFilter(e.target.value)}
                  className="w-full border border-copper/15 rounded-sm px-3 py-2 text-sm bg-cream text-ink focus:outline-none focus:border-copper/40"
                >
                  {distStatuses.map((d) => (
                    <option key={d} value={d}>
                      {d === "All" ? "All Distribution" : d.charAt(0).toUpperCase() + d.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Certifications */}
              <div className="col-span-2">
                <label className="text-xs text-ink/40 uppercase tracking-wide block mb-2">Certifications</label>
                <div className="flex flex-wrap gap-2">
                  {certs.map((cert) => (
                    <button
                      key={cert}
                      onClick={() => toggleCert(cert)}
                      className={`cert-tag cursor-pointer transition-colors ${
                        certFilter.includes(cert)
                          ? "bg-gold/20 border-gold/60 text-gold-dark"
                          : "hover:border-gold/40"
                      }`}
                    >
                      {cert}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Producer Grid */}
      <div className="section-container py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-3xl text-ink/30 mb-4">No producers found</p>
            <button
              onClick={() => {
                setSearch("");
                setTypeFilter("All");
                setRegionFilter("All");
                setSizeFilter("All");
                setCertFilter([]);
                setDistFilter("All");
                setStockistsOnly(false);
              }}
              className="btn-secondary"
            >
              <X size={14} />
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((producer, idx) => (
              <ProducerCard key={producer.id} producer={producer} idx={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProducerCard({ producer, idx }: { producer: Producer; idx: number }) {
  const typeIcons: Record<string, string> = {
    beer: "🍺",
    spirits: "🥃",
    wine: "🍷",
    cider: "🍎",
    mead: "🍯",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
      className="card-artisan group shimmer-shaft"
    >
      {/* Hero */}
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
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="badge-copper">
            {typeIcons[producer.type]} {producer.type}
          </span>
          <span className="badge-slate capitalize">{producer.size}</span>
        </div>

        {producer.takingOnStockists && (
          <div className="absolute top-3 right-3">
            <span className="badge-gold flex items-center gap-1">
              <CheckCircle size={10} />
              Taking Stockists
            </span>
          </div>
        )}

        {/* Logo */}
        <div className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-cream overflow-hidden border-2 border-cream shadow-md">
          <Image
            src={producer.logo}
            alt={producer.name}
            fill
            className="object-cover"
          />
        </div>
      </Link>

      {/* Body */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link
            href={`/producers/${producer.region}/${producer.slug}`}
            className="font-display text-xl text-ink hover:text-copper transition-colors leading-tight"
          >
            {producer.name}
          </Link>
          <span className="text-[10px] text-ink/30 uppercase tracking-wide shrink-0 pt-1">
            Est. {producer.foundingYear}
          </span>
        </div>

        <div className="flex items-center gap-1 text-ink/40 text-xs mb-3">
          <MapPin size={11} />
          {producer.location}
        </div>

        <p className="text-ink/60 text-sm leading-relaxed mb-4 line-clamp-2">
          {producer.ethos}
        </p>

        {/* Certifications */}
        {producer.certifications.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {producer.certifications.map((c) => (
              <span key={c} className="cert-tag">{c}</span>
            ))}
          </div>
        )}

        {/* Quick Take */}
        <div className="border-t border-copper/10 pt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink/40 uppercase tracking-wide">Distribution</span>
            <span className="text-ink/70 capitalize font-medium">
              {producer.distributionStatus}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink/40 uppercase tracking-wide">Standout</span>
            <span className="text-ink/70 truncate ml-4 text-right max-w-[60%]">
              {producer.standoutProduct}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink/40 uppercase tracking-wide">Trade Available</span>
            <span className={producer.tradeAvailable ? "text-emerald-700 font-medium" : "text-ink/40"}>
              {producer.tradeAvailable ? "Yes" : "No"}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
