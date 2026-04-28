import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { articles } from "@/data/mock/articles";
import { format } from "date-fns";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "The Stack — Craft Drinks Editorial | Craft Stack",
  description:
    "Long-form craft drinks journalism. Brewery profiles, distillery stories, ingredient deep dives, technique guides, regional spotlights, and award winners.",
  openGraph: {
    title: "The Stack — Craft Drinks Editorial",
    description:
      "Expert craft drinks journalism from the Craft Stack tasting panel and editorial team.",
    type: "website",
  },
};

const categoryColors: Record<string, string> = {
  "Brewery Profiles": "text-amber-700",
  "Distillery Stories": "text-copper",
  "Ingredient Deep Dives": "text-emerald-700",
  "Technique Guides": "text-slate",
  "Regional Spotlights": "text-purple-700",
  "Award Winners": "text-gold-dark",
};

const categories = [
  "All",
  "Brewery Profiles",
  "Distillery Stories",
  "Ingredient Deep Dives",
  "Technique Guides",
  "Regional Spotlights",
  "Award Winners",
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "The Stack — Craft Drinks Editorial",
  url: "https://craftstack.co.uk/editorial",
  description: "Expert craft drinks journalism from the Craft Stack editorial team.",
  publisher: {
    "@type": "Organization",
    name: "Craft Stack",
    url: "https://craftstack.co.uk",
  },
};

export default function EditorialPage() {
  const featured = articles.filter((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen section-warm">
        {/* Header */}
        <div className="section-dark py-16">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">Editorial</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-cream mb-4">
              The Stack
            </h1>
            <p className="text-cream/60 max-w-xl leading-relaxed">
              Long-form craft drinks journalism from our expert editorial team and
              the Craft Stack Tasting Panel. Deep, honest, and beautifully written.
            </p>
          </div>
        </div>

        <div className="section-container py-12">
          {/* Category Filter Row */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-sm text-sm font-medium border transition-colors ${
                  cat === "All"
                    ? "bg-copper text-cream border-copper"
                    : "border-copper/15 text-ink/60 hover:border-copper/30 hover:text-ink/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Articles */}
          {featured.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-8">
                <BookOpen size={18} className="text-copper" />
                <h2 className="font-display text-2xl text-ink">Editor's Picks</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} featured={idx === 0} />
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="w-full h-px bg-copper/10 my-10" />

          {/* All Articles */}
          <div>
            <h2 className="font-display text-2xl text-ink mb-8">Latest Stories</h2>
            <div className="space-y-6">
              {rest.map((article) => (
                <ArticleListItem key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ArticleCard({ article, featured }: { article: (typeof articles)[0]; featured?: boolean }) {
  return (
    <Link
      href={`/editorial/${article.slug}`}
      className={`group card-artisan overflow-hidden ${featured ? "md:col-span-2" : ""}`}
    >
      <div className={`relative overflow-hidden ${featured ? "h-72" : "h-52"}`}>
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <span
          className={`absolute top-3 left-3 text-xs tracking-widest uppercase font-medium ${categoryColors[article.category]}`}
        >
          {article.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-ink leading-snug mb-2 group-hover:text-copper transition-colors">
          {article.title}
        </h3>
        <p className="text-ink/55 text-sm leading-relaxed mb-4 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src={article.author.avatar}
              alt={article.author.name}
              width={24}
              height={24}
              className="rounded-full"
            />
            <span className="text-xs text-ink/50">{article.author.name}</span>
          </div>
          <div className="flex items-center gap-1 text-ink/30 text-xs">
            <Clock size={10} />
            {article.readTime} min
          </div>
        </div>
      </div>
    </Link>
  );
}

function ArticleListItem({ article }: { article: (typeof articles)[0] }) {
  return (
    <Link
      href={`/editorial/${article.slug}`}
      className="group flex gap-5 card-artisan overflow-hidden p-0"
    >
      <div className="relative w-32 md:w-48 flex-shrink-0 overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-col justify-center py-5 pr-5">
        <span
          className={`text-xs tracking-widest uppercase font-medium mb-2 ${categoryColors[article.category]}`}
        >
          {article.category}
        </span>
        <h3 className="font-display text-xl text-ink leading-snug mb-2 group-hover:text-copper transition-colors">
          {article.title}
        </h3>
        <p className="text-ink/55 text-sm leading-relaxed mb-3 line-clamp-2 hidden md:block">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-ink/40">
          <div className="flex items-center gap-1.5">
            <Image
              src={article.author.avatar}
              alt={article.author.name}
              width={20}
              height={20}
              className="rounded-full"
            />
            {article.author.name}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={10} />
            {article.readTime} min
          </div>
          <span>{format(new Date(article.publishDate), "d MMM yyyy")}</span>
        </div>
      </div>
      <div className="hidden md:flex items-center pr-5 ml-auto">
        <ArrowRight size={16} className="text-copper/30 group-hover:text-copper group-hover:translate-x-1 transition-all" />
      </div>
    </Link>
  );
}
