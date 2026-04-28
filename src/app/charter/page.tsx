import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Scale, Users, Award, CheckCircle, Info } from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Charter of Independence — Craft Stack Verification",
  description: "Our strict criteria for defining and verifying independent craft drink producers. Ensuring transparency and authenticity in the artisan industry.",
};

export default function CharterPage() {
  const criteria = [
    {
      title: "Ownership",
      desc: "The producer must be less than 25% owned or controlled by an alcoholic beverage industry member that is not themselves a craft producer.",
      icon: <Scale className="text-copper" size={24} />,
    },
    {
      title: "Volume Caps",
      desc: "Annual production must fall within our defined artisan limits for each category (e.g., < 6m barrels for beer).",
      icon: <Award className="text-copper" size={24} />,
    },
    {
      title: "Transparency",
      desc: "Full disclosure of ingredients, brewing/distillation methods, and sourcing of raw materials.",
      icon: <ShieldCheck className="text-copper" size={24} />,
    },
    {
      title: "Community Focus",
      desc: "A demonstrable commitment to local employment, sustainable practices, and industry mentorship.",
      icon: <Users className="text-copper" size={24} />,
    },
  ];

  return (
    <>
      <SchemaOrg 
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Charter of Independence",
          description: "Craft Stack's standards for independent producer verification.",
        }}
      />
      <div className="min-h-screen section-warm">
        {/* Hero */}
        <div className="section-dark py-24 border-b border-copper/10">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">Industry Standards</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-cream mb-6">
              The Charter of <br />
              <span className="italic text-gold">Independence</span>
            </h1>
            <p className="text-cream/60 max-w-2xl text-lg leading-relaxed font-body">
              In an era of "craft-washing," transparency is our most valuable asset. The Craft Stack 
              Charter defines the standards for authenticity in the independent drinks industry.
            </p>
          </div>
        </div>

        <div className="section-container py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-16">
              {/* Intro */}
              <section className="prose-artisan">
                <h2 className="font-display text-3xl text-ink">Why Verification Matters</h2>
                <p className="text-lg text-ink/70 leading-relaxed">
                  Every brand on Craft Stack is manually verified against our Charter. This ensures 
                  that when you discover a "craft" spirit or beer here, it truly represents the work 
                  of independent artisans, not global conglomerates.
                </p>
              </section>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {criteria.map((item) => (
                  <div key={item.title} className="p-8 border border-copper/10 rounded-sm bg-white/50 relative group hover:border-copper/30 transition-all">
                    <div className="mb-6">{item.icon}</div>
                    <h3 className="font-display text-xl text-ink mb-3">{item.title}</h3>
                    <p className="text-sm text-ink/60 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* The Badge */}
              <section className="bg-ink text-cream p-12 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Award size={200} />
                </div>
                <div className="relative z-10 max-w-lg">
                  <h2 className="font-display text-3xl text-gold mb-6">The Verified Mark</h2>
                  <p className="text-cream/60 mb-8 leading-relaxed">
                    Producers who meet all Charter criteria are awarded the Craft Stack Verified Mark. 
                    This mark is more than a logo; it's a cryptographic proof of independence and quality.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-gold text-ink font-bold text-xs rounded-sm">
                      <CheckCircle size={16} /> VERIFIED INDEPENDENT
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="p-8 border border-copper/10 rounded-sm bg-cream-dark">
                  <Info className="text-copper mb-4" size={24} />
                  <h3 className="font-display text-xl text-ink mb-4">Report a Violation</h3>
                  <p className="text-xs text-ink/60 leading-relaxed mb-6">
                    Notice a producer that no longer meets our independence criteria? We rely on our 
                    community to keep the directory accurate.
                  </p>
                  <button className="w-full btn-secondary text-xs">Submit Report</button>
                </div>
                
                <div className="p-8 bg-copper text-cream rounded-sm">
                  <h3 className="font-display text-xl mb-4">For Producers</h3>
                  <p className="text-xs text-cream/80 leading-relaxed mb-6">
                    Ready to prove your independence and reach our global audience of buyers and enthusiasts?
                  </p>
                  <Link href="/for-producers/onboarding" className="w-full btn-gold bg-cream text-copper hover:bg-white py-3 flex justify-center text-xs">
                    Start Verification
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
