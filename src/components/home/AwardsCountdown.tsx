"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Clock } from "lucide-react";

const AWARDS_DATE = new Date("2026-09-15T19:00:00");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function AwardsCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const diff = AWARDS_DATE.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, mins, secs });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.mins },
    { label: "Seconds", value: timeLeft.secs },
  ];

  return (
    <section className="section-warm py-20">
      <div className="section-container">
        <div className="relative bg-ink rounded-sm overflow-hidden">
          {/* Decorative grain */}
          <div className="absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

          {/* Copper accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-copper via-gold to-copper" />

          <div className="relative px-8 py-14 md:px-16 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <Award size={20} className="text-gold" />
                <span className="text-gold text-xs tracking-[0.3em] uppercase">
                  Annual Awards
                </span>
              </div>

              <h2 className="font-display text-4xl md:text-5xl text-cream mb-5 leading-tight">
                Craft Stack Awards{" "}
                <span className="italic text-gold">2026</span>
              </h2>

              <p className="text-cream/60 font-body leading-relaxed mb-8 max-w-md">
                The independent drinks industry's most prestigious annual
                celebration. Over 80 categories across craft beer, spirits,
                wine, cider, and mead. Nominations now open.
              </p>

              <div className="flex items-center gap-2 text-cream/40 text-sm mb-8">
                <Clock size={14} />
                <span>15 September 2026 · Tobacco Dock, London</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/events/craft-stack-awards-2026" className="btn-gold">
                  Nominate a Producer
                </Link>
                <Link href="/events/craft-stack-awards-2026" className="btn-ghost">
                  Book Tickets
                </Link>
              </div>
            </div>

            {/* Right: Countdown */}
            <div>
              <p className="text-cream/30 text-xs tracking-[0.3em] uppercase mb-6 text-center md:text-right">
                Countdown to Awards Night
              </p>
              <div className="grid grid-cols-4 gap-3">
                {units.map(({ label, value }) => (
                  <motion.div
                    key={label}
                    className="flex flex-col items-center bg-cream/5 border border-cream/10 rounded-sm py-5 px-2"
                  >
                    <motion.span
                      key={value}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="font-display text-3xl md:text-4xl text-gold"
                    >
                      {pad(value)}
                    </motion.span>
                    <span className="text-cream/30 text-[10px] tracking-widest uppercase mt-2">
                      {label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
