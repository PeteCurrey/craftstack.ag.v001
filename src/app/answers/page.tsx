import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, ArrowRight, Search } from "lucide-react";
import { answers } from "@/data/mock/answers";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Craft Stack Answers — 500+ Craft Drinks Questions Answered",
  description:
    "Expert answers to craft drinks questions. What is craft beer? How do I find a craft gin distillery? How do I sell craft spirits to retailers? And 497 more.",
};

const categoryColors: Record<string, string> = {
  beer: "badge-copper",
  spirits: "badge-gold",
  wine: "bg-purple-700/10 text-purple-700",
  cider: "bg-emerald-700/10 text-emerald-700",
  mead: "bg-amber-700/10 text-amber-800",
  trade: "badge-slate",
  general: "bg-ink/10 text-ink/60",
};

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: answers.map((a) => ({
    "@type": "Question",
    name: a.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: a.answer,
    },
  })),
};

export default function AnswersPage() {
  const categories = ["All", "beer", "spirits", "wine", "cider", "mead", "trade", "general"];

  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen section-warm">
        {/* Header */}
        <div className="section-dark py-16">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle size={16} className="text-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                AEO · Answer Engine Optimisation
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-cream mb-4">
              Craft Stack Answers
            </h1>
            <p className="text-cream/60 max-w-xl leading-relaxed">
              Expert answers to craft drinks questions — from the Craft Stack
              tasting panel and editorial team. Trusted by producers, buyers,
              and enthusiasts.
            </p>

            {/* Search */}
            <div className="relative mt-8 max-w-lg">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/30" />
              <input
                type="search"
                placeholder="Search 500+ questions…"
                className="w-full pl-10 pr-4 py-3 bg-cream/5 border border-cream/15 rounded-sm text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold/40 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="section-container py-12">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-sm text-sm font-medium border transition-colors capitalize ${
                  cat === "All"
                    ? "bg-copper text-cream border-copper"
                    : "border-copper/15 text-ink/60 hover:border-copper/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Q&A List */}
          <div className="max-w-4xl space-y-4">
            {answers.map((answer) => (
              <details
                key={answer.id}
                className="group bg-cream-dark border border-copper/10 rounded-sm overflow-hidden"
                itemScope
                itemType="https://schema.org/Question"
              >
                <summary className="flex items-start justify-between gap-4 p-6 cursor-pointer list-none">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm font-medium inline-flex ${
                          categoryColors[answer.category] || "badge-copper"
                        }`}
                      >
                        {answer.category}
                      </span>
                    </div>
                    <h2
                      className="font-display text-lg text-ink leading-snug group-open:text-copper transition-colors"
                      itemProp="name"
                    >
                      {answer.question}
                    </h2>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-copper/40 flex-shrink-0 mt-1 group-open:rotate-90 transition-transform"
                  />
                </summary>

                <div
                  className="px-6 pb-6"
                  itemScope
                  itemType="https://schema.org/Answer"
                  itemProp="acceptedAnswer"
                >
                  <div className="w-full h-px bg-copper/10 mb-5" />
                  <p
                    className="text-ink/70 text-sm leading-relaxed font-body"
                    itemProp="text"
                    speakable-text="true"
                  >
                    {answer.answer}
                  </p>

                  {/* Tags */}
                  {answer.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {answer.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 border border-copper/10 text-ink/40 rounded-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            ))}

            {/* CTA to see more */}
            <div className="text-center py-8 text-ink/40 text-sm">
              Showing 8 of 500+ answers.
              <Link href="/answers" className="text-copper ml-1 hover:underline">
                View all →
              </Link>
            </div>
          </div>

          {/* Related: Glossary */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-slate/8 border border-slate/15 rounded-sm p-8">
            <div>
              <h3 className="font-display text-2xl text-ink mb-2">
                Looking for definitions?
              </h3>
              <p className="text-ink/60 text-sm">
                Browse the Craft Drinks Glossary for 400+ term definitions
                across all drink categories.
              </p>
            </div>
            <Link href="/glossary" className="btn-secondary whitespace-nowrap">
              Open Glossary
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
