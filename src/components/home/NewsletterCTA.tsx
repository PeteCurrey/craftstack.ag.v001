"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="section-warm py-20">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">
                Stay Informed
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-ink mb-5 leading-tight">
              The Craft Stack
              <br />
              <span className="italic text-copper">Weekly Edit</span>
            </h2>
            <p className="text-ink/60 font-body leading-relaxed max-w-md">
              Every week: five new producers to know, the editorial team's tasting notes, 
              trade intelligence, events calendar, and the award nominations worth watching. 
              Never miss the best of independent British drinks.
            </p>
          </div>

          {/* Right */}
          <div>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-ink/70 mb-2">
                    Your email address
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hello@yourname.com"
                      required
                      className="flex-grow px-4 py-3 bg-cream-dark border border-copper/20 rounded-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-copper/50 transition-colors text-sm"
                    />
                    <button type="submit" className="btn-primary whitespace-nowrap">
                      Subscribe
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="trade-news"
                    className="mt-1 accent-copper"
                  />
                  <label htmlFor="trade-news" className="text-xs text-ink/50 leading-relaxed">
                    I'm a trade buyer — include Buyer Intelligence updates (new
                    product pipeline, pricing alerts, event invites)
                  </label>
                </div>

                <p className="text-xs text-ink/30">
                  No spam. Unsubscribe anytime. By subscribing you agree to our{" "}
                  <Link href="/privacy" className="underline hover:text-copper">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-copper/10 border border-copper/20 rounded-sm text-center"
              >
                <Mail size={32} className="text-copper mx-auto mb-4" />
                <h3 className="font-display text-2xl text-ink mb-2">
                  You're in the loop.
                </h3>
                <p className="text-ink/60 text-sm">
                  Your first Craft Stack Weekly Edit lands on Friday. Welcome to
                  the community.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
