"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Search, 
  TrendingUp, 
  Calendar, 
  MessageSquare, 
  Package, 
  Bell, 
  Settings,
  ChevronRight,
  ArrowUpRight,
  Download,
  Filter
} from "lucide-react";
import { products } from "@/data/mock/products";
import { producers } from "@/data/mock/producers";

export default function BuyerDashboardPage() {
  const [activeTab, setActiveTab] = useState("intelligence");

  // Simulated data for the dashboard
  const stats = [
    { label: "New Products This Week", value: "24", trend: "+12%", icon: <TrendingUp size={16} /> },
    { label: "Verified Producers", value: "1,240", trend: "+5", icon: <Package size={16} /> },
    { label: "Trade Events", value: "8", trend: "Upcoming", icon: <Calendar size={16} /> },
    { label: "Active Samples", value: "3", trend: "1 Arriving Today", icon: <MessageSquare size={16} /> },
  ];

  const pipeline = products.slice(0, 4);
  const featuredProducers = producers.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate text-cream hidden lg:flex flex-col border-r border-slate-light/20">
        <div className="p-6 border-b border-slate-light/10">
          <Link href="/" className="font-display text-2xl text-gold">
            Craft Stack
          </Link>
          <p className="text-[10px] text-cream/40 uppercase tracking-[0.2em] mt-1">Buyer Intelligence</p>
        </div>

        <nav className="flex-grow p-4 space-y-2">
          {[
            { id: "intelligence", label: "Intelligence Hub", icon: <LayoutDashboard size={18} /> },
            { id: "directory", label: "Trade Directory", icon: <Search size={18} /> },
            { id: "pipeline", label: "Product Pipeline", icon: <TrendingUp size={18} /> },
            { id: "messages", label: "Producer Direct", icon: <MessageSquare size={18} /> },
            { id: "events", label: "Trade Calendar", icon: <Calendar size={18} /> },
            { id: "orders", label: "Sample Tracking", icon: <Package size={18} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-colors text-sm font-medium ${
                activeTab === item.id 
                  ? "bg-gold text-slate" 
                  : "text-cream/60 hover:bg-slate-light/10 hover:text-cream"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-light/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-sm text-cream/60 hover:text-cream text-sm transition-colors">
            <Settings size={18} />
            Settings
          </button>
          <div className="flex items-center gap-3 p-4 bg-slate-light/10 rounded-sm mt-4">
            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold">
              JD
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-medium text-cream truncate">John Doe</p>
              <p className="text-[10px] text-cream/40 truncate">Somerset Hospitality Group</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Header */}
        <header className="bg-white border-b border-ink/5 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="font-display text-2xl text-ink">Intelligence Hub</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-ink/40 hover:text-copper transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-copper rounded-full border-2 border-white" />
            </button>
            <div className="h-6 w-px bg-ink/10" />
            <button className="flex items-center gap-2 text-xs font-medium text-ink/60 hover:text-ink">
              Export Dashboard <Download size={14} />
            </button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 border border-ink/5 rounded-sm shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-copper/5 text-copper rounded-sm">
                    {stat.icon}
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                    stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-gold/10 text-gold-dark'
                  }`}>
                    {stat.trend}
                  </span>
                </div>
                <p className="text-2xl font-display text-ink">{stat.value}</p>
                <p className="text-xs text-ink/40 uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* New Product Pipeline */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl text-ink">New Product Pipeline</h2>
                <button className="flex items-center gap-2 text-xs font-bold text-copper hover:gap-3 transition-all uppercase tracking-widest">
                  View Full Pipeline <ChevronRight size={14} />
                </button>
              </div>

              <div className="bg-white border border-ink/5 rounded-sm shadow-sm overflow-hidden">
                <div className="p-4 border-b border-ink/5 bg-ink/[0.01] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 bg-white border border-ink/10 rounded-sm text-[10px] font-bold uppercase tracking-wider text-ink/60 flex items-center gap-2">
                      <Filter size={10} /> Filter By Type
                    </button>
                  </div>
                  <span className="text-[10px] text-ink/30 uppercase tracking-widest">Showing 4 of 24 New Items</span>
                </div>

                <div className="divide-y divide-ink/5">
                  {pipeline.map((product) => (
                    <div key={product.id} className="p-6 flex items-start gap-6 hover:bg-copper/[0.02] transition-colors group">
                      <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-sm border border-ink/5">
                        <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="badge-copper text-[9px] mb-2 inline-flex">{product.type}</span>
                            <h3 className="font-display text-lg text-ink leading-tight">{product.name}</h3>
                            <p className="text-xs text-ink/40 mt-1">{product.producerName} · {product.region}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-ink">MOQ: {product.moq || '1 Case'}</p>
                            <p className="text-[10px] text-ink/40 uppercase tracking-widest mt-1">RRP: {product.priceRRP}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center gap-4">
                          <Link href={`/products/${product.type}/${product.producerSlug}/${product.slug}`} className="text-xs font-bold text-copper flex items-center gap-1 hover:underline">
                            Full Specs <ArrowUpRight size={12} />
                          </Link>
                          <button className="text-xs font-bold text-ink/60 hover:text-ink">Request Sample</button>
                          <button className="text-xs font-bold text-ink/60 hover:text-ink">Contact Sales</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Producers / Regional Trends */}
            <div className="lg:col-span-4 space-y-6">
              <h2 className="font-display text-xl text-ink">Producer Spotlight</h2>
              
              <div className="space-y-4">
                {featuredProducers.map((producer) => (
                  <div key={producer.id} className="bg-white p-5 border border-ink/5 rounded-sm shadow-sm group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-ink/10">
                        <Image src={producer.logo} alt={producer.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h4 className="font-display text-base text-ink leading-tight group-hover:text-copper transition-colors">{producer.name}</h4>
                        <p className="text-[10px] text-ink/40 uppercase tracking-widest">{producer.location}</p>
                      </div>
                    </div>
                    <p className="text-xs text-ink/60 line-clamp-2 leading-relaxed mb-4">
                      {producer.ethos}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-ink/5">
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-widest">
                        High Availability
                      </span>
                      <Link href={`/producers/${producer.region}/${producer.slug}`} className="text-ink/30 hover:text-copper transition-colors">
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate p-6 rounded-sm text-cream">
                <h3 className="font-display text-lg text-gold mb-2">Quarterly Report</h3>
                <p className="text-xs text-cream/60 leading-relaxed mb-4">
                  The Q3 Independent Spirits Report is now available. Trends in low-ABV and hyper-local botanicals.
                </p>
                <button className="w-full btn-gold py-2 text-xs flex justify-center">
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
