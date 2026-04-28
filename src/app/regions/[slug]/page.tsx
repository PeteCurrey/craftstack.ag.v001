import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Award } from "lucide-react";
import { producers } from "@/data/mock/producers";
import SchemaOrg from "@/components/seo/SchemaOrg";

interface RegionalHub {
  slug: string;
  title: string;
  region: string;
  type: string;
  description: string;
  keywords: string[];
  heroImage: string;
  producerRegion: string;
  producerType?: "beer" | "spirits" | "wine" | "cider" | "mead";
}

const hubs: RegionalHub[] = [
  {
    slug: "craft-beer-leeds",
    title: "Craft Beer Leeds",
    region: "Yorkshire",
    type: "beer",
    description:
      "Leeds is the beating heart of Northern craft beer. From hazy New England IPAs to barrel-aged stouts, discover the independent breweries defining the Yorkshire craft scene.",
    keywords: ["craft beer Leeds", "Leeds breweries", "Yorkshire craft beer", "independent brewery Leeds"],
    heroImage: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=1600&h=900&fit=crop",
    producerRegion: "yorkshire",
    producerType: "beer",
  },
  {
    slug: "craft-gin-scotland",
    title: "Craft Gin Scotland",
    region: "Scotland",
    type: "spirits",
    description:
      "Scotland's craft gin revolution has produced some of the world's most inventive distillers. Explore the independent distilleries using locally-foraged botanicals to create distinctive Scottish gins.",
    keywords: ["craft gin Scotland", "Scottish gin distilleries", "independent gin Scotland", "artisan gin"],
    heroImage: "https://images.unsplash.com/photo-1590664095641-7fa05f689813?w=1600&h=900&fit=crop",
    producerRegion: "highlands",
    producerType: "spirits",
  },
  {
    slug: "somerset-cider-producers",
    title: "Somerset Cider Producers",
    region: "Somerset",
    type: "cider",
    description:
      "Somerset is the spiritual home of English cider. Traditional orchards, heritage apple varieties, and cidermakers who have been pressing for generations. This is cider in its purest form.",
    keywords: ["Somerset cider", "cider producers Somerset", "English cider", "heritage cider Somerset"],
    heroImage: "https://images.unsplash.com/photo-1557343467-5421d0337b0c?w=1600&h=900&fit=crop",
    producerRegion: "somerset",
    producerType: "cider",
  },
];

export async function generateStaticParams() {
  return hubs.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hub = hubs.find((h) => h.slug === slug);
  if (!hub) return {};
  return {
    title: `${hub.title} — Independent Craft Drinks | Craft Stack`,
    description: hub.description,
    openGraph: {
      title: hub.title,
      description: hub.description,
      images: [{ url: hub.heroImage, width: 1200, height: 630 }],
    },
    keywords: hub.keywords,
  };
}

export default async function RegionalHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hub = hubs.find((h) => h.slug === slug);
  if (!hub) {
    return (
      <div className="section-warm min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-ink mb-4">Region not found</h1>
          <Link href="/producers" className="btn-primary">Back to Directory</Link>
        </div>
      </div>
    );
  }

  const regionalProducers = producers.filter(
    (p) =>
      p.region === hub.producerRegion &&
      (!hub.producerType || p.type === hub.producerType)
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: hub.title,
    description: hub.description,
    url: `https://craftstack.co.uk/regions/${hub.slug}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://craftstack.co.uk" },
        { "@type": "ListItem", position: 2, name: "Producers", item: "https://craftstack.co.uk/producers" },
        { "@type": "ListItem", position: 3, name: hub.title, item: `https://craftstack.co.uk/regions/${hub.slug}` },
      ],
    },
    mainEntity: {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `Where can I find ${hub.type} producers in ${hub.region}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Craft Stack lists ${regionalProducers.length} independent ${hub.type} producers in ${hub.region}. Browse profiles, tasting notes, and trade contact details on this page.`,
          },
        },
      ],
    },
  };

  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen section-warm">
        {/* Hero */}
        <div className="relative h-72 overflow-hidden">
          <Image
            src={hub.heroImage}
            alt={hub.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 to-ink/40" />
          <div className="absolute inset-0 flex items-center">
            <div className="section-container">
              <nav className="flex items-center gap-2 text-cream/40 text-xs mb-4">
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/producers">Producers</Link>
                <span>/</span>
                <span className="text-cream/70">{hub.title}</span>
              </nav>
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={14} className="text-gold" />
                <span className="text-gold text-xs tracking-widest uppercase">{hub.region}</span>
              </div>
              <h1 className="font-display text-4xl md:text-6xl text-cream mb-3">
                {hub.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="section-container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2">
              <p className="font-body text-ink/70 leading-relaxed text-lg mb-8">
                {hub.description}
              </p>

              <h2 className="font-display text-3xl text-ink mb-6">
                Independent {hub.type.charAt(0).toUpperCase() + hub.type.slice(1)} Producers in {hub.region}
              </h2>

              <div className="space-y-4">
                {regionalProducers.length > 0 ? (
                  regionalProducers.map((p) => (
                    <Link
                      key={p.id}
                      href={`/producers/${p.region}/${p.slug}`}
                      className="card-artisan flex gap-4 overflow-hidden group"
                    >
                      <div className="relative w-32 flex-shrink-0 overflow-hidden">
                        <Image
                          src={p.heroImage}
                          alt={p.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="py-5 pr-5">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-display text-xl text-ink group-hover:text-copper transition-colors">
                            {p.name}
                          </h3>
                          {p.takingOnStockists && (
                            <span className="badge-gold text-[10px]">Taking Stockists</span>
                          )}
                        </div>
                        <p className="text-ink/40 text-xs mb-2 flex items-center gap-1">
                          <MapPin size={10} />
                          {p.location} · Est. {p.foundingYear}
                        </p>
                        <p className="text-ink/60 text-sm leading-relaxed line-clamp-2">
                          {p.ethos}
                        </p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-ink/40 mb-4">
                      No producers listed for this region yet.
                    </p>
                    <Link href="/producers" className="btn-secondary">
                      Browse All Producers
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              {/* Quick Facts */}
              <div className="bg-ink text-cream rounded-sm p-5">
                <h3 className="font-display text-xl text-gold mb-4">
                  {hub.region} Quick Facts
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-cream/40 text-[10px] uppercase tracking-widest block mb-0.5">
                      Listed Producers
                    </span>
                    <span className="text-cream">{regionalProducers.length}</span>
                  </div>
                  <div>
                    <span className="text-cream/40 text-[10px] uppercase tracking-widest block mb-0.5">
                      Primary Type
                    </span>
                    <span className="text-cream capitalize">{hub.type}</span>
                  </div>
                  <div>
                    <span className="text-cream/40 text-[10px] uppercase tracking-widest block mb-0.5">
                      Region
                    </span>
                    <span className="text-cream">{hub.region}, UK</span>
                  </div>
                </div>
              </div>

              {/* Other Regions */}
              <div className="bg-cream-dark border border-copper/10 rounded-sm p-5">
                <h3 className="font-display text-lg text-ink mb-4">
                  Explore Other Regions
                </h3>
                <div className="space-y-2">
                  {hubs
                    .filter((h) => h.slug !== hub.slug)
                    .map((h) => (
                      <Link
                        key={h.slug}
                        href={`/regions/${h.slug}`}
                        className="flex items-center justify-between py-2 text-sm text-ink/70 hover:text-copper transition-colors group"
                      >
                        <span>{h.title}</span>
                        <ArrowRight size={14} className="text-copper/30 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-copper/10 border border-copper/20 rounded-sm p-5">
                <Award size={20} className="text-copper mb-3" />
                <h3 className="font-display text-lg text-ink mb-2">
                  Are you a {hub.region} producer?
                </h3>
                <p className="text-ink/60 text-sm mb-4">
                  List your brand and connect with buyers who are specifically
                  searching for producers in your region.
                </p>
                <Link href="/for-producers" className="btn-primary text-xs">
                  Get Listed
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
