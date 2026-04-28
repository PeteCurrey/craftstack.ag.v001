"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  User, 
  Settings, 
  LogOut, 
  Heart, 
  MapPin, 
  Star, 
  TrendingUp, 
  Award,
  ChevronRight,
  Wine
} from "lucide-react";
import { products } from "@/data/mock/products";
import { producers } from "@/data/mock/producers";

export default function MyStackPage() {
  // Simulated user data
  const user = {
    name: "Alex Smith",
    profile: "Bold & Complex",
    preferences: ["Peated Spirits", "Hazy IPAs", "Barrel-aged Porter"],
  };

  const matches = products.slice(0, 3);
  const producersNearMe = producers.slice(0, 2);

  return (
    <div className="min-h-screen section-warm flex">
      {/* Mini Sidebar */}
      <aside className="w-20 lg:w-64 bg-ink text-cream hidden sm:flex flex-col border-r border-copper/10 sticky top-0 h-screen">
        <div className="p-6 border-b border-white/5">
          <Link href="/" className="font-display text-2xl text-gold hidden lg:block">Craft Stack</Link>
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center lg:hidden">
            <span className="text-gold font-bold text-xs">CS</span>
          </div>
        </div>

        <nav className="flex-grow p-4 space-y-4">
          {[
            { id: "feed", icon: <TrendingUp size={20} />, label: "Matches" },
            { id: "bookmarks", icon: <Heart size={20} />, label: "Wishlist" },
            { id: "cellar", icon: <Wine size={20} />, label: "My Cellar" },
            { id: "settings", icon: <Settings size={20} />, label: "Profile" },
          ].map((item) => (
            <button
              key={item.id}
              className={`w-full flex items-center gap-4 px-3 py-3 rounded-sm transition-colors ${
                item.id === "feed" ? "bg-copper text-cream" : "text-cream/40 hover:text-cream"
              }`}
            >
              {item.icon}
              <span className="hidden lg:block text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
          <button className="w-full flex items-center gap-4 px-3 py-3 text-cream/40 hover:text-cream transition-colors">
            <LogOut size={20} />
            <span className="hidden lg:block text-sm font-medium">Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 lg:p-12">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <header className="flex flex-col md:row md:items-end justify-between gap-6">
            <div>
              <p className="text-copper text-xs tracking-[0.3em] uppercase mb-2">Welcome back, {user.name}</p>
              <h1 className="font-display text-4xl md:text-5xl text-ink">Your Tasting Stack</h1>
            </div>
            <div className="flex gap-2">
              {user.preferences.map(pref => (
                <span key={pref} className="px-3 py-1 bg-copper/10 text-copper text-[10px] font-bold uppercase tracking-widest rounded-sm border border-copper/10">
                  {pref}
                </span>
              ))}
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Matches */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display text-2xl text-ink mb-6 flex items-center gap-3">
                  <Star className="text-gold fill-gold" size={20} />
                  Top Matches for your Palate
                </h2>
                
                <div className="grid grid-cols-1 gap-4">
                  {matches.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.type}/${product.producerSlug}/${product.slug}`}
                      className="card-artisan flex items-center gap-6 p-4 hover:border-copper/30 transition-all group"
                    >
                      <div className="relative w-20 h-20 flex-shrink-0 rounded-sm overflow-hidden border border-ink/5">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-display text-lg text-ink group-hover:text-copper transition-colors">{product.name}</h3>
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-widest">
                            98% Match
                          </span>
                        </div>
                        <p className="text-xs text-ink/40">{product.producerName} · {product.style}</p>
                      </div>
                      <div className="hidden md:flex items-center gap-6 pr-4">
                        <div className="text-right">
                          <p className="font-display text-lg text-gold">{product.editorialRating}</p>
                          <p className="text-[9px] uppercase tracking-widest text-ink/30">Editorial</p>
                        </div>
                        <ChevronRight size={20} className="text-copper/20 group-hover:text-copper group-hover:translate-x-1 transition-all" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl text-ink mb-6 flex items-center gap-3">
                  <MapPin className="text-copper" size={20} />
                  Producers near you
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {producersNearMe.map((producer) => (
                    <Link
                      key={producer.id}
                      href={`/producers/${producer.region}/${producer.slug}`}
                      className="card-artisan p-6 group"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-ink/10">
                          <Image src={producer.logo} alt={producer.name} fill className="object-cover" />
                        </div>
                        <div>
                          <h4 className="font-display text-base text-ink group-hover:text-copper transition-colors">{producer.name}</h4>
                          <p className="text-[10px] text-ink/40 uppercase tracking-widest">{producer.location}</p>
                        </div>
                      </div>
                      <p className="text-xs text-ink/60 line-clamp-2 leading-relaxed mb-4">{producer.ethos}</p>
                      <div className="flex items-center justify-between text-[10px] font-bold text-copper uppercase tracking-widest pt-4 border-t border-ink/5">
                        <span>Visit Profile</span>
                        <ChevronRight size={12} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Profile Summary Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-copper/10 p-8 rounded-sm text-center">
                <div className="w-20 h-20 rounded-full bg-copper/5 border-2 border-copper mx-auto mb-4 flex items-center justify-center overflow-hidden">
                  <User size={40} className="text-copper" />
                </div>
                <h3 className="font-display text-2xl text-ink mb-1">{user.name}</h3>
                <p className="text-xs text-ink/40 uppercase tracking-[0.2em] mb-6">Platinum Member</p>
                
                <div className="space-y-4 pt-6 border-t border-copper/10">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-ink/40">Palate Profile</span>
                    <span className="font-medium text-ink">{user.profile}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-ink/40">Reviews Submitted</span>
                    <span className="font-medium text-ink">12</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-ink/40">Producers Bookmarked</span>
                    <span className="font-medium text-ink">48</span>
                  </div>
                </div>
              </div>

              <div className="bg-gold/10 border border-gold/30 p-8 rounded-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="text-gold-dark" size={20} />
                  <h3 className="font-display text-xl text-ink">Rewards</h3>
                </div>
                <p className="text-xs text-ink/60 leading-relaxed mb-6">
                  You have 1,200 points. Redeem them for exclusive distillery tours or limited edition bottle releases.
                </p>
                <button className="btn-gold w-full py-2 text-xs flex justify-center">View Rewards</button>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
