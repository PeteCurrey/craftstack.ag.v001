import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star, Award, ShieldCheck, MapPin, ArrowRight } from "lucide-react";
import { products } from "@/data/mock/products";
import { producers } from "@/data/mock/producers";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "The Ultimate Guide to Best Craft Gin UK 2026 | Craft Stack",
  description:
    "Discover the finest independent gins in the UK. From London Dry to botanical-forward spirits, our tasting panel reviews the top craft gins for 2026.",
};

const guideProducts = products.filter((p) => p.type === "spirits" && p.style.toLowerCase().includes("gin")).slice(0, 5);

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "The Ultimate Guide to Best Craft Gin UK 2026",
  image: "https://images.unsplash.com/photo-1590664095641-7fa05f689813?w=1200&h=630&fit=crop",
  author: { "@type": "Person", name: "Craft Stack Tasting Panel" },
  publisher: { "@type": "Organization", name: "Craft Stack" },
  datePublished: "2026-04-20",
  description: "Expert reviews of the UK's finest independent craft gins.",
};

export default function GinGuidePage() {
  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen section-warm">
        {/* Header */}
        <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1551028150-64b9f398f678?w=1800&h=900&fit=crop"
            alt="Craft gin bottles on a bar"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="section-container">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-gold" />
                <span className="text-gold text-xs tracking-[0.3em] uppercase">Editorial Guide</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-cream max-w-4xl leading-tight">
                The Ultimate Guide to
                <br />
                <span className="italic text-gold">Best Craft Gin UK</span>
              </h1>
            </div>
          </div>
        </div>

        <div className="section-container py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-12">
              <div className="prose-artisan">
                <p className="text-xl text-ink/70 leading-relaxed font-body italic">
                  "The UK's gin renaissance shows no signs of slowing down. But with over 800 independent 
                  distilleries now active, finding the truly exceptional spirits requires a discerning palate 
                  and an eye for genuine artisan production."
                </p>
                <div className="w-16 h-px bg-copper my-10" />
                <p className="text-lg text-ink/60 leading-relaxed">
                  Our tasting panel spent six months visiting distilleries from the Isle of Lewis to the 
                  Cornish coast. We've assessed every bottle on four criteria: botanical balance, 
                  distillation technique, provenance of base spirit, and how it holds up in a classic G&T.
                </p>
              </div>

              {/* The List */}
              <div className="space-y-16 mt-16">
                {guideProducts.map((product, idx) => {
                  const producer = producers.find(p => p.id === product.producerId);
                  return (
                    <div key={product.id} className="relative group">
                      <div className="absolute -left-12 top-0 font-display text-8xl text-copper/5 pointer-events-none select-none">
                        0{idx + 1}
                      </div>
                      <div className="card-artisan flex flex-col md:flex-row gap-8 overflow-hidden p-8">
                        <div className="relative w-full md:w-64 h-80 flex-shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover rounded-sm shadow-xl shadow-ink/10"
                          />
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-2">
                            <span className="badge-gold">Tasting Panel Score: {product.editorialRating}</span>
                            <div className="flex items-center gap-1.5 text-ink/40 text-xs">
                              <MapPin size={12} /> {product.region}
                            </div>
                          </div>
                          <h2 className="font-display text-3xl text-ink mb-2">{product.name}</h2>
                          <p className="text-copper text-sm font-medium mb-6">{product.producerName}</p>
                          
                          <p className="text-ink/60 text-base leading-relaxed mb-8">
                            {product.tastingNotes.slice(0, 200)}...
                          </p>

                          <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-3 bg-cream border border-copper/10 rounded-sm">
                              <p className="text-[10px] uppercase tracking-widest text-ink/40 mb-1">Signature Botanical</p>
                              <p className="text-sm font-medium text-ink">Juniper & Lime</p>
                            </div>
                            <div className="p-3 bg-cream border border-copper/10 rounded-sm">
                              <p className="text-[10px] uppercase tracking-widest text-ink/40 mb-1">ABV</p>
                              <p className="text-sm font-medium text-ink">{product.abv}%</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Link href={`/products/spirits/${product.producerSlug}/${product.slug}`} className="btn-primary">
                              View Full Review
                            </Link>
                            <Link href={`/producers/${product.region}/${product.producerSlug}`} className="text-xs font-bold text-copper hover:underline uppercase tracking-widest">
                              Visit Producer
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="bg-ink text-cream p-8 rounded-sm sticky top-24">
                <ShieldCheck className="text-gold mb-4" size={32} />
                <h3 className="font-display text-2xl text-cream mb-4">Our Methodology</h3>
                <p className="text-sm text-cream/60 leading-relaxed mb-6">
                  Unlike many guides, Craft Stack does not accept payment for inclusion. Our panel reviews 
                  all spirits blind to ensure objectivity.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Award className="text-gold mt-1 flex-shrink-0" size={16} />
                    <p className="text-xs text-cream/80 leading-relaxed">
                      Only 100% independent producers are eligible for review.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="text-gold mt-1 flex-shrink-0" size={16} />
                    <p className="text-xs text-cream/80 leading-relaxed">
                      Verification of distillation methods and ingredient sourcing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-copper/5 border border-copper/10 p-8 rounded-sm">
                <h3 className="font-display text-xl text-ink mb-4">Related Guides</h3>
                <div className="space-y-4">
                  {[
                    "Top 10 Craft Beers of the North",
                    "A Guide to English Sparkling Wine",
                    "Heritage Cider Producers in Somerset",
                  ].map((title) => (
                    <Link key={title} href="#" className="flex items-center justify-between text-sm text-ink/70 hover:text-copper transition-colors group">
                      <span>{title}</span>
                      <ArrowRight size={14} className="text-copper/40 group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
