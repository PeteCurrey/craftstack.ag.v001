import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ExternalLink, Mail, Award, Users, CheckCircle } from "lucide-react";
import { producers } from "@/data/mock/producers";
import { products } from "@/data/mock/products";
import SchemaOrg from "@/components/seo/SchemaOrg";

interface Props {
  params: Promise<{ region: string; "producer-slug": string }>;
}

export async function generateStaticParams() {
  return producers.map((p) => ({
    region: p.region,
    "producer-slug": p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "producer-slug": slug } = await params;
  const producer = producers.find((p) => p.slug === slug);
  if (!producer) return {};
  return {
    title: `${producer.name} — Craft Stack`,
    description: producer.ethos,
    openGraph: {
      title: producer.name,
      description: producer.ethos,
      images: [{ url: producer.heroImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ProducerProfilePage({ params }: Props) {
  const { "producer-slug": slug } = await params;
  const producer = producers.find((p) => p.slug === slug);
  if (!producer) notFound();

  const producerProducts = products.filter((p) => p.producerId === producer.id);

  const typeIcons: Record<string, string> = {
    beer: "🍺", spirits: "🥃", wine: "🍷", cider: "🍎", mead: "🍯",
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: producer.name,
    description: producer.ethos,
    address: { "@type": "PostalAddress", addressLocality: producer.location },
    url: producer.website,
    image: producer.heroImage,
    foundingDate: producer.foundingYear.toString(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${producer.name} Products`,
      numberOfItems: producer.productCount,
    },
  };

  return (
    <>
      <SchemaOrg schema={schema} />

      {/* Cinematic Hero */}
      <div className="relative h-[65vh] min-h-[400px] overflow-hidden">
        <Image
          src={producer.heroImage}
          alt={producer.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />

        {/* Breadcrumb */}
        <div className="absolute top-8 left-0 right-0 section-container">
          <nav className="flex items-center gap-2 text-cream/50 text-xs tracking-wide">
            <Link href="/" className="hover:text-cream transition-colors">Home</Link>
            <span>/</span>
            <Link href="/producers" className="hover:text-cream transition-colors">Producers</Link>
            <span>/</span>
            <Link href={`/producers?region=${producer.region}`} className="hover:text-cream capitalize transition-colors">{producer.region}</Link>
            <span>/</span>
            <span className="text-cream/80">{producer.name}</span>
          </nav>
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="section-container pb-10 w-full">
            <div className="flex items-end gap-6">
              <div className="w-20 h-20 rounded-full bg-cream overflow-hidden border-4 border-cream shadow-xl flex-shrink-0">
                <Image src={producer.logo} alt={producer.name} width={80} height={80} className="object-cover" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="badge-copper">
                    {typeIcons[producer.type]} {producer.type}
                  </span>
                  <span className="badge-slate capitalize">{producer.size} producer</span>
                  {producer.takingOnStockists && (
                    <span className="badge-gold flex items-center gap-1">
                      <CheckCircle size={10} /> Taking Stockists
                    </span>
                  )}
                </div>
                <h1 className="font-display text-4xl md:text-6xl text-cream leading-tight">
                  {producer.name}
                </h1>
                <div className="flex items-center gap-4 mt-2 text-cream/60 text-sm">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} /> {producer.location}
                  </span>
                  <span>Est. {producer.foundingYear}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="section-warm">
        <div className="section-container py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Ethos */}
              <div>
                <p className="font-display text-xl text-copper mb-2 italic">
                  "{producer.ethos}"
                </p>
                <div className="w-16 h-px bg-copper/30 my-6" />
                <div className="font-body text-ink/70 leading-relaxed text-[15px] space-y-4">
                  {producer.fullStory.split(". ").reduce((acc: string[], s, i) => {
                    const chunk = Math.floor(i / 3);
                    if (!acc[chunk]) acc[chunk] = "";
                    acc[chunk] += (i % 3 === 0 && i !== 0 ? " " : "") + s + (i === producer.fullStory.split(". ").length - 1 ? "" : ". ");
                    return acc;
                  }, []).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="font-display text-2xl text-ink mb-6">The Facility</h2>
                <div className="grid grid-cols-3 gap-3">
                  {producer.galleryImages.map((img, i) => (
                    <div key={i} className="relative h-40 rounded-sm overflow-hidden group">
                      <Image
                        src={img}
                        alt={`${producer.name} facility ${i + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Team */}
              <div>
                <h2 className="font-display text-2xl text-ink mb-6 flex items-center gap-2">
                  <Users size={20} className="text-copper" /> The Team
                </h2>
                <div className="flex flex-wrap gap-6">
                  {producer.team.map((member) => (
                    <div key={member.name} className="flex items-center gap-3">
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        width={48}
                        height={48}
                        className="rounded-full border-2 border-copper/20"
                      />
                      <div>
                        <p className="font-medium text-ink text-sm">{member.name}</p>
                        <p className="text-ink/50 text-xs">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Awards */}
              {producer.medals.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl text-ink mb-6 flex items-center gap-2">
                    <Award size={20} className="text-gold" /> Awards & Recognition
                  </h2>
                  <div className="space-y-3">
                    {producer.medals.map((medal, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 bg-gold/5 border border-gold/15 rounded-sm"
                      >
                        <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                          <Award size={18} className="text-gold-dark" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-ink">{medal.name}</p>
                          <p className="text-xs text-ink/40 mt-0.5">
                            {medal.product} · {medal.year}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Products */}
              {producerProducts.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl text-ink mb-6">Product Portfolio</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {producerProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.type}/${producer.slug}/${product.slug}`}
                        className="flex gap-4 bg-cream-dark border border-copper/10 rounded-sm overflow-hidden group hover:border-copper/25 transition-colors"
                      >
                        <div className="relative w-24 flex-shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="py-4 pr-4">
                          <p className="font-display text-base text-ink leading-snug mb-1">
                            {product.name}
                          </p>
                          <p className="text-xs text-ink/40 mb-2">
                            {product.style} · {product.abv}% ABV
                          </p>
                          <div className="flex items-center gap-1">
                            <div className="score-circle w-8 h-8">
                              <span className="font-display text-xs text-gold">{product.editorialRating}</span>
                            </div>
                            <span className="text-xs text-ink/40 ml-1">Editorial Score</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Craft Stack Quick Take */}
              <div className="bg-ink text-cream rounded-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-gold text-xs tracking-[0.25em] uppercase">Craft Stack Quick Take</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Drink Type", value: producer.type.charAt(0).toUpperCase() + producer.type.slice(1) },
                    { label: "Region", value: producer.location },
                    { label: "Signature Style", value: producer.signatureStyle },
                    { label: "Standout Product", value: producer.standoutProduct },
                    { label: "Trade Available", value: producer.tradeAvailable ? "✓ Yes" : "✗ No" },
                    { label: "Distribution", value: producer.distributionStatus.charAt(0).toUpperCase() + producer.distributionStatus.slice(1) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-0.5">
                      <span className="text-cream/40 text-[10px] uppercase tracking-widest">{label}</span>
                      <span className="text-cream/85 text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trade CTA */}
              {producer.tradeAvailable && (
                <div className="bg-copper/10 border border-copper/20 rounded-sm p-6">
                  <h3 className="font-display text-xl text-copper mb-3">Request a Trade Sample</h3>
                  <div className="space-y-2 mb-5 text-sm text-ink/70">
                    <div className="flex justify-between">
                      <span className="text-ink/40">MOQ</span>
                      <span className="font-medium">{producer.moq}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink/40">Price Range</span>
                      <span className="font-medium">{producer.priceRange}</span>
                    </div>
                  </div>
                  <a
                    href={`mailto:${producer.tradeEmail}?subject=Trade Sample Request from Craft Stack`}
                    className="btn-primary w-full justify-center"
                  >
                    <Mail size={14} />
                    Contact Trade Team
                  </a>
                  <p className="text-xs text-ink/40 mt-3 text-center">
                    For verified trade buyers only
                  </p>
                </div>
              )}

              {/* Distribution Reach */}
              <div className="bg-cream-dark border border-copper/10 rounded-sm p-6">
                <h3 className="font-display text-lg text-ink mb-4">Distribution</h3>
                <div className="flex flex-wrap gap-1.5">
                  {producer.distributionRegions.map((r) => (
                    <span key={r} className="px-2 py-1 bg-cream border border-copper/15 text-ink/70 text-xs rounded-sm">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Website Link */}
              <a
                href={producer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-slate/10 border border-slate/20 rounded-sm hover:bg-slate/15 transition-colors group"
              >
                <span className="text-sm text-slate font-medium">Visit Producer Website</span>
                <ExternalLink size={14} className="text-slate/60 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
