"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, User, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GlobalSearch from "./GlobalSearch";

const navLinks = [
  {
    name: "Discover",
    href: "/discover",
    children: [
      { name: "Taste Profile Quiz", href: "/join-craft-stack" },
      { name: "Best Craft Gin UK", href: "/craft-gin-guide" },
      { name: "Near You", href: "/discover#near-you" },
      { name: "Box Subscriptions", href: "/discover#subscriptions" },
    ],
  },
  {
    name: "Producers",
    href: "/producers",
    children: [
      { name: "All Producers", href: "/producers" },
      { name: "Craft Beer", href: "/producers?type=beer" },
      { name: "Craft Spirits", href: "/producers?type=spirits" },
      { name: "Artisan Wine", href: "/producers?type=wine" },
      { name: "Cider & Mead", href: "/producers?type=cider" },
    ],
  },
  { name: "The Stack", href: "/editorial" },
  { name: "Events", href: "/events" },
];

const tradeLinks = [
  { name: "For Producers", href: "/for-producers" },
  { name: "Buyer Hub", href: "/for-buyers" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-copper/10 py-3 shadow-sm shadow-copper/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="font-display text-2xl md:text-3xl text-copper group-hover:text-copper-light transition-colors">
              Craft Stack
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium tracking-wide text-ink/70 hover:text-copper transition-colors"
                >
                  {link.name}
                  {link.children && <ChevronDown size={14} className="opacity-50" />}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.children && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-52 bg-cream/95 backdrop-blur-md border border-copper/10 rounded-sm shadow-xl shadow-ink/10 py-2"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-ink/70 hover:text-copper hover:bg-copper/5 transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <div className="flex items-center space-x-3 border-l border-copper/15 ml-4 pl-4">
              <GlobalSearch />
              {tradeLinks.map((link) =>
                link.name === "Buyer Hub" ? (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="px-4 py-2 text-xs font-medium tracking-widest uppercase bg-slate text-cream rounded-sm hover:bg-slate-light transition-colors"
                  >
                    {link.name}
                  </Link>
                ) : link.name === "For Producers" ? (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="px-4 py-2 text-xs font-medium tracking-widest uppercase bg-copper text-cream rounded-sm hover:bg-copper-light transition-colors"
                  >
                    {link.name}
                  </Link>
                ) : null
              )}
              <button
                aria-label="Search"
                className="p-2 text-ink/60 hover:text-copper transition-colors"
              >
                <Search size={18} />
              </button>
              <Link
                href="/auth/login"
                className="p-2 text-ink/60 hover:text-copper transition-colors"
                aria-label="Account"
              >
                <User size={18} />
              </Link>
            </div>
          </div>

          {/* Mobile toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              aria-label="Search"
              className="p-2 text-ink/60 hover:text-copper transition-colors"
            >
              <Search size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-copper focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream/98 backdrop-blur-md border-b border-copper/10 overflow-hidden"
          >
           <div className="px-4 py-6 space-y-1">
              <div className="px-2 mb-6">
                <GlobalSearch />
              </div>
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-ink/80 hover:text-copper hover:bg-copper/5 rounded-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                  {link.children && (
                    <div className="pl-6 space-y-0.5 mb-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-4 py-2 text-sm text-ink/60 hover:text-copper transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-4 border-t border-copper/10 space-y-2">
                <Link
                  href="/for-producers"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-medium tracking-widest uppercase text-copper bg-copper/10 rounded-sm"
                >
                  For Producers
                </Link>
                <Link
                  href="/for-buyers"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-sm font-medium tracking-widest uppercase text-cream bg-slate rounded-sm"
                >
                  Buyer Hub
                </Link>
                <Link
                  href="/auth/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 text-sm text-ink/60"
                >
                  <User size={16} />
                  <span>My Account</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
