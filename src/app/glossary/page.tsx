import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { glossaryTerms } from "@/data/mock/glossary";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Craft Drinks Glossary — IBU, Dry-Hopping, Pot Still & 400+ Terms | Craft Stack",
  description:
    "The definitive craft drinks glossary. 400+ defined terms across craft beer, spirits, wine, cider, and mead. From IBU to méthode traditionnelle.",
};

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const grouped = glossaryTerms.reduce(
  (acc, term) => {
    const letter = term.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(term);
    return acc;
  },
  {} as Record<string, typeof glossaryTerms>
);

const schema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Craft Drinks Glossary",
  url: "https://craftstack.co.uk/glossary",
  description:
    "400+ defined terms across craft beer, spirits, wine, cider, and mead.",
  hasDefinedTerm: glossaryTerms.map((t) => ({
    "@type": "DefinedTerm",
    name: t.term,
    description: t.definition,
    inDefinedTermSet: "https://craftstack.co.uk/glossary",
  })),
};

const categoryColors: Record<string, string> = {
  beer: "bg-amber-700/10 text-amber-700",
  spirits: "bg-copper/10 text-copper",
  wine: "bg-purple-700/10 text-purple-700",
  cider: "bg-emerald-700/10 text-emerald-700",
  mead: "bg-gold/15 text-gold-dark",
  general: "bg-slate/10 text-slate",
};

export default function GlossaryPage() {
  const letters = Object.keys(grouped).sort();

  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen section-warm">
        {/* Header */}
        <div className="section-dark py-16">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                AEO · Entity Building
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-cream mb-4">
              Craft Drinks Glossary
            </h1>
            <p className="text-cream/60 max-w-xl">
              The definitive reference for craft beer, spirits, wine, cider, and
              mead terminology. 400+ terms, clearly defined by our expert panel.
            </p>
          </div>
        </div>

        {/* Alphabet Nav */}
        <div className="sticky top-[60px] z-30 bg-cream/95 backdrop-blur-md border-b border-copper/10">
          <div className="section-container py-3">
            <div className="flex flex-wrap gap-1">
              {alphabet.map((l) => (
                <a
                  key={l}
                  href={grouped[l] ? `#${l}` : undefined}
                  className={`w-7 h-7 text-xs font-medium rounded-sm flex items-center justify-center transition-colors ${
                    grouped[l]
                      ? "text-ink/70 hover:bg-copper/10 hover:text-copper cursor-pointer"
                      : "text-ink/20 cursor-default"
                  }`}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="section-container py-12">
          <div className="max-w-4xl space-y-12">
            {letters.map((letter) => (
              <div key={letter} id={letter}>
                <h2 className="font-display text-5xl text-copper/20 mb-6">
                  {letter}
                </h2>
                <div className="space-y-5">
                  {grouped[letter].map((term) => (
                    <div
                      key={term.term}
                      className="bg-cream-dark border border-copper/10 rounded-sm p-5"
                      itemScope
                      itemType="https://schema.org/DefinedTerm"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-grow">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3
                              className="font-display text-lg text-ink"
                              itemProp="name"
                            >
                              {term.term}
                            </h3>
                            <span
                              className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm font-medium ${categoryColors[term.category]}`}
                            >
                              {term.category}
                            </span>
                          </div>
                          <p
                            className="text-ink/65 text-sm leading-relaxed"
                            itemProp="description"
                            speakable-text="true"
                          >
                            {term.definition}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Related */}
          <div className="mt-16 bg-copper/8 border border-copper/15 rounded-sm p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl text-ink mb-2">
                Have a question not answered here?
              </h3>
              <p className="text-ink/60 text-sm">
                Visit Craft Stack Answers for 500+ Q&As from our expert panel.
              </p>
            </div>
            <Link href="/answers" className="btn-primary whitespace-nowrap">
              Craft Stack Answers
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
