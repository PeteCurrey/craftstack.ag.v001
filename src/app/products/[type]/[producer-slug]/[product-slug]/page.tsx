import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star, Award, Utensils, Wine, ChevronRight } from "lucide-react";
import { products } from "@/data/mock/products";
import { producers } from "@/data/mock/producers";
import FlavorWheel from "@/components/products/FlavorWheel";
import SchemaOrg from "@/components/seo/SchemaOrg";

interface Props {
  params: Promise<{ type: string; "producer-slug": string; "product-slug": string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({
    type: p.type,
    "producer-slug": p.producerSlug,
    "product-slug": p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "product-slug": slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.producerName} | Craft Stack`,
    description: product.tastingNotes.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.tastingNotes.slice(0, 160),
      images: [{ url: product.image, width: 1200, height: 630 }],
    },
  };
}

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={
            i <= Math.round(value)
              ? "text-gold fill-gold"
              : "text-ink/15"
          }
        />
      ))}
    </div>
  );
}

export default async function ProductPage({ params }: Props) {
  const { "product-slug": slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const producer = producers.find((p) => p.id === product.producerId);
  const relatedProducts = products.filter(
    (p) => p.type === product.type && p.id !== product.id
  ).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tastingNotes,
    image: product.image,
    brand: { "@type": "Brand", name: product.producerName },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.communityRating,
      reviewCount: product.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "GBP",
      price: product.priceRRP?.replace("£", "") ?? "0",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <SchemaOrg schema={schema} />

      <div className="section-warm min-h-screen">
        {/* Hero Banner */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="section-container">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-1.5 text-cream/50 text-xs mb-4">
                <Link href="/" className="hover:text-cream transition-colors">Home</Link>
                <ChevronRight size={12} />
                <Link href="/producers" className="hover:text-cream transition-colors">Producers</Link>
                <ChevronRight size={12} />
                <Link href={`/producers/${product.region}/${product.producerSlug}`} className="hover:text-cream transition-colors">{product.producerName}</Link>
                <ChevronRight size={12} />
                <span className="text-cream/80">{product.name}</span>
              </nav>

              {product.award && (
                <div className="flex items-center gap-1.5 text-gold text-xs mb-3">
                  <Award size={12} />
                  <span>{product.award}</span>
                </div>
              )}
              <h1 className="font-display text-3xl md:text-5xl text-cream">{product.name}</h1>
              <p className="text-cream/60 text-sm mt-2">
                {product.producerName} · {product.style} · {product.abv}% ABV · {product.format}
              </p>
            </div>
          </div>
        </div>

        <div className="section-container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-10">
              {/* Ratings */}
              <div className="grid grid-cols-2 gap-4">
                {/* Editorial */}
                <div className="bg-ink text-cream rounded-sm p-6 flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-2xl text-gold">{product.editorialRating}</span>
                  </div>
                  <div>
                    <p className="text-gold text-xs tracking-widest uppercase mb-1">Editorial Score</p>
                    <p className="text-cream/80 font-display text-lg">
                      {product.editorialRating >= 95 ? "Exceptional" :
                       product.editorialRating >= 90 ? "Outstanding" :
                       product.editorialRating >= 85 ? "Excellent" : "Very Good"}
                    </p>
                    <p className="text-cream/30 text-xs mt-1">Craft Stack Tasting Panel</p>
                  </div>
                </div>

                {/* Community */}
                <div className="bg-cream-dark border border-copper/10 rounded-sm p-6">
                  <p className="text-copper text-xs tracking-widest uppercase mb-3">Community Rating</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-display text-4xl text-ink">{product.communityRating}</span>
                    <span className="text-ink/30 text-sm">/ 5</span>
                  </div>
                  <StarRating value={product.communityRating} />
                  <p className="text-ink/40 text-xs mt-2">{product.reviewCount} reviews</p>
                </div>
              </div>

              {/* Tasting Notes */}
              <div>
                <h2 className="font-display text-2xl text-ink mb-4">Tasting Notes</h2>
                <div className="w-12 h-px bg-copper mb-5" />
                <p className="font-body text-ink/75 leading-relaxed text-[15px]">
                  {product.tastingNotes}
                </p>
              </div>

              {/* Flavour Wheel */}
              <div>
                <h2 className="font-display text-2xl text-ink mb-4">Flavour Profile</h2>
                <div className="w-12 h-px bg-copper mb-8" />
                <div className="flex justify-center">
                  <FlavorWheel segments={product.flavourProfile} size={280} />
                </div>
              </div>

              {/* Food Pairings */}
              <div>
                <h2 className="font-display text-2xl text-ink mb-4 flex items-center gap-2">
                  <Utensils size={18} className="text-copper" />
                  Food Pairings
                </h2>
                <div className="flex flex-wrap gap-3">
                  {product.pairings.map((pairing) => (
                    <span
                      key={pairing}
                      className="px-4 py-2 bg-cream-dark border border-copper/15 text-ink/70 text-sm rounded-sm"
                    >
                      {pairing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Serving */}
              <div>
                <h2 className="font-display text-2xl text-ink mb-4 flex items-center gap-2">
                  <Wine size={18} className="text-copper" />
                  Serving Suggestion
                </h2>
                <p className="font-body text-ink/70 leading-relaxed text-[15px]">
                  {product.servingSuggestion}
                </p>
              </div>

              {/* Related */}
              {relatedProducts.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl text-ink mb-6">More Like This</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedProducts.map((rp) => (
                      <Link
                        key={rp.id}
                        href={`/products/${rp.type}/${rp.producerSlug}/${rp.slug}`}
                        className="card-artisan group overflow-hidden"
                      >
                        <div className="relative h-32">
                          <Image
                            src={rp.image}
                            alt={rp.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-ink/30" />
                          <div className="absolute top-2 right-2 w-8 h-8 rounded-full border border-gold bg-ink/50 flex items-center justify-center">
                            <span className="font-display text-gold text-xs">{rp.editorialRating}</span>
                          </div>
                        </div>
                        <div className="p-4">
                          <p className="font-display text-sm text-ink leading-snug">{rp.name}</p>
                          <p className="text-xs text-ink/40 mt-1">{rp.producerName}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              {/* Product Image */}
              <div className="relative h-72 rounded-sm overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Quick Info */}
              <div className="bg-cream-dark border border-copper/10 rounded-sm p-5 space-y-3">
                {[
                  { label: "Style", value: product.style },
                  { label: "ABV", value: `${product.abv}%` },
                  { label: "Format", value: product.format },
                  { label: "RRP", value: product.priceRRP ?? "—" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-ink/40 uppercase text-[10px] tracking-widest">{label}</span>
                    <span className="text-ink/80 font-medium">{value}</span>
                  </div>
                ))}
              </div>

              {/* Producer Link */}
              {producer && (
                <Link
                  href={`/producers/${producer.region}/${producer.slug}`}
                  className="flex items-center gap-3 p-5 bg-copper/8 border border-copper/15 rounded-sm hover:bg-copper/12 transition-colors group"
                >
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-copper/20 flex-shrink-0">
                    <Image
                      src={producer.logo}
                      alt={producer.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs text-ink/40 uppercase tracking-wide mb-0.5">Producer</p>
                    <p className="font-display text-base text-ink group-hover:text-copper transition-colors">
                      {producer.name}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-copper/40 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}

              {/* Submit Review */}
              <div className="bg-slate/8 border border-slate/15 rounded-sm p-5">
                <h3 className="font-display text-lg text-ink mb-2">Write a Review</h3>
                <p className="text-xs text-ink/50 mb-4 leading-relaxed">
                  Share your tasting experience. Registered members can submit community reviews.
                </p>
                <Link
                  href="/auth/login?redirect=review"
                  className="btn-secondary w-full justify-center text-xs"
                >
                  Login to Review
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
