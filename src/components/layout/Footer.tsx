import React from "react";
import Link from "next/link";
import { Camera, MessageSquare, Briefcase, Globe, Mail } from "lucide-react";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { name: "About Us", href: "/about" },
      { name: "The Stack", href: "/editorial" },
      { name: "Events", href: "/events" },
      { name: "Glossary", href: "/glossary" },
      { name: "Answers", href: "/answers" },
      { name: "Independence Charter", href: "/charter" },
    ],
  },
  {
    title: "For Producers",
    links: [
      { name: "List Your Brand", href: "/for-producers" },
      { name: "Producer Tiers", href: "/pricing" },
      { name: "Marketing Support", href: "/producers/support" },
      { name: "Success Stories", href: "/producers/stories" },
    ],
  },
  {
    title: "For Buyers",
    links: [
      { name: "Buyer Intelligence", href: "/for-buyers" },
      { name: "Trade Samples", href: "/trade/samples" },
      { name: "Wholesale Directory", href: "/producers" },
      { name: "Market Trends", href: "/trade/insights" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Help Center", href: "/help" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream pt-20 pb-10 overflow-hidden relative">
      {/* Decorative copper line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-copper via-gold to-copper opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-3xl text-gold">Craft Stack</span>
            </Link>
            <p className="text-cream/60 text-sm leading-relaxed mb-6 max-w-xs">
              The world's most visually compelling intelligence and marketplace platform for the independent craft drinks industry.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-cream/40 hover:text-gold transition-colors" aria-label="Instagram">
                <Camera size={20} />
              </Link>
              <Link href="#" className="text-cream/40 hover:text-gold transition-colors" aria-label="X / Twitter">
                <MessageSquare size={20} />
              </Link>
              <Link href="#" className="text-cream/40 hover:text-gold transition-colors" aria-label="LinkedIn">
                <Briefcase size={20} />
              </Link>
              <Link href="#" className="text-cream/40 hover:text-gold transition-colors" aria-label="Facebook">
                <Globe size={20} />
              </Link>
            </div>
          </div>

          {/* Nav Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-display text-lg text-gold/80 mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-cream/50 hover:text-cream transition-colors text-sm tracking-wide"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-cream/10 pt-12 pb-16">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl mb-4 text-cream">Stay in the loop</h3>
            <p className="text-cream/60 text-sm mb-6">
              Weekly editorial highlights, new producer alerts, and industry intelligence delivered to your inbox.
            </p>
            <form className="flex space-x-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-grow bg-cream/5 border border-cream/10 rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold/50 transition-colors"
              />
              <button className="bg-copper hover:bg-copper/90 text-cream px-8 py-3 rounded-sm font-medium transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Industry Badges */}
        <div className="flex flex-wrap items-center justify-between gap-8 pt-12 border-t border-cream/10">
          <div className="flex flex-wrap items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text labels as placeholder logo marks */}
            <span className="font-display text-xl tracking-tighter">SIBA</span>
            <span className="font-display text-xl tracking-tighter">CAMRA</span>
            <span className="font-display text-xl tracking-tighter">WSTA</span>
            <span className="font-display text-xl tracking-tighter">IMBIBE</span>
          </div>
          <div className="text-cream/30 text-xs tracking-widest uppercase">
            © 2026 Craft Stack. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
