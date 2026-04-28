import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Zap, BarChart2, Globe, Users } from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "For Producers — List Your Brewery, Distillery or Winery | Craft Stack",
  description:
    "Get your craft brand in front of thousands of trade buyers and passionate consumers. List your brewery, distillery, or winery on Craft Stack. Free 30-day trial.",
};

const benefits = [
  {
    icon: <Users size={22} className="text-gold" />,
    title: "Trade Buyer Discovery",
    description:
      "Your brand, products, and trade contact details surfaced to verified UK and international buyers actively seeking independent producers.",
  },
  {
    icon: <Globe size={22} className="text-gold" />,
    title: "Regional SEO Presence",
    description:
      "Your profile appears in our programmatic regional hubs — craft beer Leeds, craft gin Scotland, Somerset cider — pages ranking for high-intent searches.",
  },
  {
    icon: <BarChart2 size={22} className="text-gold" />,
    title: "Producer Intelligence",
    description:
      "See who's viewing your profile, which buyers are interested, and how your products perform against category benchmarks.",
  },
  {
    icon: <Zap size={22} className="text-gold" />,
    title: "Editorial Exposure",
    description:
      "Opportunity for features in The Stack, award nominations, and inclusion in the Buyer Weekly Edit newsletter.",
  },
];

const tiers = [
  {
    name: "Essential",
    price: "Free",
    priceNote: "Always free",
    features: [
      "Producer profile page",
      "Up to 3 product listings",
      "Basic discovery (search & filters)",
      "Consumer-facing brand story",
    ],
    cta: "Get Started Free",
    href: "/auth/signup?tier=essential",
    highlight: false,
  },
  {
    name: "Pro",
    price: "£49",
    priceNote: "per month + VAT",
    features: [
      "Everything in Essential",
      "Unlimited product listings",
      "Trade buyer visibility & contact details",
      "MOQ / pricing information",
      "Trade sample request integration",
      "Priority regional hub placement",
      "Analytics dashboard",
      "Editorial award nominations",
      "Newsletter inclusion",
    ],
    cta: "Start Free Trial",
    href: "/auth/signup?tier=pro",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceNote: "Talk to us",
    features: [
      "Everything in Pro",
      "Multi-brand management",
      "Dedicated account manager",
      "Custom trade buyer campaigns",
      "Export market introductions",
      "Co-branded editorial features",
    ],
    cta: "Contact Sales",
    href: "/contact?subject=enterprise",
    highlight: false,
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "For Producers — Craft Stack",
  description:
    "List your craft drinks brand on Craft Stack. Connect with trade buyers, reach consumers, and grow distribution.",
  mainEntity: {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I get my brewery listed on Craft Stack?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sign up for a free Essential account and complete your producer profile. We verify all producers to maintain quality standards. Approval typically takes 24–48 hours.",
        },
      },
      {
        "@type": "Question",
        name: "What information do I need to list my craft spirits brand?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You'll need your brand story, logo, hero image, production ethos, certifications (if any), product details (ABV, style, format, RRP), and trade contact information. Full onboarding takes around 20 minutes.",
        },
      },
    ],
  },
};

export default function ForProducersPage() {
  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen">
        {/* Hero */}
        <div className="relative py-24 md:py-32 overflow-hidden bg-ink">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1592480585153-b5e0bd96ff52?w=2400&h=1200&fit=crop"
              alt="Craft distillery copper stills"
              fill
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink" />
          </div>
          <div className="relative section-container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-px bg-gold" />
                <span className="text-gold text-xs tracking-[0.3em] uppercase">
                  For Brewers, Distillers & Makers
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-cream mb-6 leading-tight">
                Your Brand.
                <br />
                <span className="italic text-gold">Their Audience.</span>
              </h1>
              <p className="text-cream/65 text-lg leading-relaxed mb-10 max-w-2xl">
                Distribution and discovery are the two hardest problems in craft
                drinks. Craft Stack solves both. Connect your brand with
                thousands of verified trade buyers and passionate consumers who
                are actively seeking what you make.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/auth/signup?tier=pro" className="btn-gold">
                  Start Free 30-Day Trial
                  <ArrowRight size={16} />
                </Link>
                <Link href="/producers" className="btn-ghost">
                  View the Directory
                </Link>
              </div>
              <p className="text-cream/25 text-xs mt-5">
                No credit card required for trial. Cancel anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Pain/Solution */}
        <div className="section-warm py-20">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl text-ink mb-6 leading-tight">
                  The distribution problem
                  <br />
                  <span className="italic text-copper">finally solved</span>
                </h2>
                <p className="text-ink/65 leading-relaxed mb-6">
                  You make an exceptional product. But getting it in front of
                  the right buyers — buyers who value quality over price,
                  provenance over volume — is one of the hardest and most
                  time-consuming parts of running an independent craft business.
                </p>
                <p className="text-ink/65 leading-relaxed">
                  Craft Stack is built specifically to fix this. Every trade
                  buyer on the platform is verified, every consumer actively
                  engaged. When a buyer views your profile, they're already
                  interested in what you do.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((b) => (
                  <div
                    key={b.title}
                    className="bg-cream-dark border border-copper/10 rounded-sm p-5"
                  >
                    <div className="mb-3">{b.icon}</div>
                    <h3 className="font-display text-base text-ink mb-2">{b.title}</h3>
                    <p className="text-ink/55 text-xs leading-relaxed">{b.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="section-dark py-20" id="pricing">
          <div className="section-container">
            <div className="text-center mb-14">
              <div className="flex items-center gap-3 justify-center mb-4">
                <div className="w-8 h-px bg-gold" />
                <span className="text-gold text-xs tracking-[0.3em] uppercase">Pricing</span>
                <div className="w-8 h-px bg-gold" />
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-cream">
                Producer Tiers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`rounded-sm p-7 flex flex-col ${
                    tier.highlight
                      ? "bg-copper/15 border-2 border-copper/50 relative"
                      : "bg-cream/5 border border-cream/10"
                  }`}
                >
                  {tier.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-gold text-ink text-xs font-bold px-4 py-1 rounded-sm uppercase tracking-wide">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="font-display text-2xl text-cream mb-1">{tier.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-4xl text-gold">{tier.price}</span>
                      {tier.priceNote && (
                        <span className="text-cream/30 text-xs">{tier.priceNote}</span>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-cream/70">
                        <CheckCircle size={14} className="text-gold mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={tier.href}
                    className={tier.highlight ? "btn-gold justify-center" : "btn-ghost justify-center"}
                  >
                    {tier.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="section-warm py-16">
          <div className="section-container max-w-3xl">
            <h2 className="font-display text-3xl text-ink mb-8">
              Common Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "How do I get my brewery listed on Craft Stack?",
                  a: "Sign up for a free Essential account and complete your producer profile. We verify all producers to maintain quality standards. Approval typically takes 24–48 hours.",
                },
                {
                  q: "What size producers do you accept?",
                  a: "All sizes — from nano breweries producing 500 litres per batch to regional producers scaling across the UK. Independence is the only requirement.",
                },
                {
                  q: "Can I list multiple brands under one account?",
                  a: "Enterprise accounts support multi-brand management. For Pro accounts, each brand requires its own subscription.",
                },
                {
                  q: "How do trade sample requests work?",
                  a: "Pro accounts can enable trade sample scheduling directly from their profile page. Verified buyers request a sample via your preferred contact method. We also integrate with Cal.com for scheduling.",
                },
              ].map(({ q, a }) => (
                <details
                  key={q}
                  className="group bg-cream-dark border border-copper/10 rounded-sm"
                >
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <span className="font-medium text-ink text-sm">{q}</span>
                    <ArrowRight
                      size={16}
                      className="text-copper flex-shrink-0 group-open:rotate-90 transition-transform"
                    />
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-ink/60 text-sm leading-relaxed">{a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
