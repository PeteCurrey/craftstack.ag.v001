import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Lock, CheckCircle, ArrowRight, TrendingUp, Search, Calendar } from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Buyer Intelligence Hub — New Craft Spirits, Beer & Wine for Trade Buyers | Craft Stack",
  description:
    "Access trade-exclusive data: new product pipeline, MOQ & pricing, producer trade contacts, and seasonal buyer guides. The smarter way to find brilliant independents.",
};

const features = [
  {
    icon: <TrendingUp size={20} className="text-slate" />,
    title: "New Product Pipeline",
    description:
      "Weekly-updated feed of new products entering the market from independent producers. Seasonal ranges, limited editions, and first-to-market opportunities.",
  },
  {
    icon: <Search size={20} className="text-slate" />,
    title: "Trade-Only Directory",
    description:
      "Full producer directory including direct trade email, phone, MOQ requirements, and pricing — not visible to consumers.",
  },
  {
    icon: <Calendar size={20} className="text-slate" />,
    title: "Event Calendar",
    description:
      "Trade shows, buyer tastings, and producer open days — all in one calendar. Priority access to Craft Stack hosted buyer events.",
  },
  {
    icon: <CheckCircle size={20} className="text-slate" />,
    title: "Seasonal Buyer Guides",
    description:
      "Quarterly guides: Summer Gin Picks, Christmas Gifting Spirits, Easter Craft Beer — curated by the editorial team.",
  },
];

const previewItems = [
  {
    tag: "New This Week",
    tagColor: "badge-copper",
    title: "Hebridean Rum Co. — White Rum & Dark Rum",
    meta: "Spirits · Isle of Lewis · MOQ: 6 bottles · RRP: £38–£45",
    note: "First Scottish-distilled rum from sugarcane grown on the island. Exceptional provenance story.",
  },
  {
    tag: "Limited Edition",
    tagColor: "badge-gold",
    title: "Cloudy Vale Brewery — Barrel-Aged Christmas Porter",
    meta: "Beer · Leeds · MOQ: 24 cans · RRP: £3.80",
    note: "1,000-can release. Pre-orders open. Ships October.",
  },
  {
    tag: "Taking Stockists",
    tagColor: "badge-slate",
    title: "Meadow Song Meadery — Spring Blossom Mead",
    meta: "Mead · Cotswolds · MOQ: 6 bottles · RRP: £24",
    note: "CAMRA recommended. Ideal for farm shops and deli counters. Organic certified.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Buyer Intelligence Hub — Craft Stack",
  description:
    "Trade-exclusive intelligence hub for craft drinks buyers. New product pipeline, MOQ data, seasonal guides.",
};

export default function ForBuyersPage() {
  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen">
        {/* Hero */}
        <div className="relative py-24 md:py-32 overflow-hidden section-slate">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1574027542338-98e75acfd385?w=2400&h=1200&fit=crop"
              alt="Trade buyer browsing craft beers"
              fill
              className="object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate/60 to-slate" />
          </div>
          <div className="relative section-container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <Lock size={14} className="text-gold" />
                <span className="text-gold text-xs tracking-[0.3em] uppercase">
                  Trade Verified · Buyer Exclusive
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-cream mb-6 leading-tight">
                Find Brilliant
                <br />
                <span className="italic text-gold">Independents.</span>
                <br />
                Faster.
              </h1>
              <p className="text-cream/65 text-lg leading-relaxed mb-10 max-w-2xl">
                Stop scrolling trade shows. The Craft Stack Buyer Intelligence
                Hub gives verified buyers instant access to new product alerts,
                producer trade contacts, MOQ & pricing, and quarterly buyer
                guides — all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/auth/signup?tier=buyer" className="btn-gold">
                  Apply for Buyer Access
                  <ArrowRight size={16} />
                </Link>
                <Link href="#preview" className="btn-ghost">
                  See a Preview
                </Link>
              </div>
              <p className="text-cream/25 text-xs mt-5">
                Verification required. Suitable for retail buyers, on-trade buyers,
                importers, and hospitality procurement.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="section-warm py-20">
          <div className="section-container">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-4xl text-ink mb-4">
                Everything a Buyer Needs
              </h2>
              <p className="text-ink/60 leading-relaxed">
                Built around the real workflow of independent retail, on-trade,
                and hospitality buyers.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-cream-dark border border-slate/10 rounded-sm p-6"
                >
                  <div className="mb-4">{f.icon}</div>
                  <h3 className="font-display text-lg text-ink mb-2">{f.title}</h3>
                  <p className="text-ink/55 text-sm leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gated Preview */}
        <div id="preview" className="section-dark py-20">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                New Product Pipeline — Preview
              </span>
            </div>
            <h2 className="font-display text-3xl text-cream mb-8">
              This Week's New Releases
            </h2>

            {/* Blurred preview */}
            <div className="relative">
              <div className="space-y-4">
                {previewItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`bg-cream/5 border border-cream/8 rounded-sm p-5 ${idx > 0 ? "blur-sm opacity-40" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className={`badge-copper text-[10px] mb-2 inline-flex`}>
                          {item.tag}
                        </span>
                        <h3 className="font-display text-lg text-cream mb-1">
                          {item.title}
                        </h3>
                        <p className="text-cream/40 text-xs mb-3">{item.meta}</p>
                        <p className="text-cream/60 text-sm">{item.note}</p>
                      </div>
                      <div className="flex flex-col gap-2 flex-shrink-0">
                        <button className="text-xs px-3 py-1.5 border border-gold/30 text-gold/70 rounded-sm hover:border-gold/60 transition-colors">
                          Trade Contact
                        </button>
                        <button className="text-xs px-3 py-1.5 border border-cream/10 text-cream/40 rounded-sm">
                          Sample Request
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Lock overlay */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/90 to-transparent flex items-end justify-center pb-12">
                <div className="text-center">
                  <Lock size={32} className="text-gold mx-auto mb-4" />
                  <p className="font-display text-2xl text-cream mb-3">
                    48 more new releases this week
                  </p>
                  <p className="text-cream/50 text-sm mb-6">
                    Apply for buyer verification to access the full pipeline,
                    trade contacts, and MOQ data.
                  </p>
                  <Link href="/auth/signup?tier=buyer" className="btn-gold">
                    Apply for Buyer Access
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="section-warm py-16">
          <div className="section-container max-w-2xl text-center">
            <h2 className="font-display text-3xl text-ink mb-4">
              Buyer Hub Access
            </h2>
            <p className="text-ink/60 mb-10">
              A flat monthly rate, no per-user fees. Unlimited buyer team
              access once verified.
            </p>
            <div className="bg-slate text-cream rounded-sm p-8">
              <div className="font-display text-5xl text-gold mb-2">£99</div>
              <p className="text-cream/40 text-sm mb-8">per month + VAT</p>
              <ul className="space-y-3 mb-8 text-left max-w-sm mx-auto">
                {[
                  "Full producer trade directory",
                  "New product pipeline (weekly)",
                  "MOQ & pricing data",
                  "Trade contact details",
                  "Seasonal buyer guides",
                  "Event calendar & priority invites",
                  "Unlimited team seats",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-cream/80">
                    <CheckCircle size={14} className="text-gold flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/auth/signup?tier=buyer"
                className="btn-gold w-full justify-center"
              >
                Apply for Access
              </Link>
              <p className="text-cream/25 text-xs mt-4">
                14-day free trial for qualifying buyers. Verification required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
