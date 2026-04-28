import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Ticket, ArrowRight, Award } from "lucide-react";
import { events } from "@/data/mock/events";
import { format } from "date-fns";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Events — Craft Stack Awards, Tastings & Trade Shows",
  description:
    "Craft Stack Awards, trade tastings, brewery open days, and craft drinks festivals. The independent drinks industry calendar.",
};

const typeIcons: Record<string, string> = {
  awards: "🏆",
  "trade-show": "🤝",
  tasting: "🥃",
  "open-day": "🚪",
  festival: "🎪",
};

const typeLabels: Record<string, string> = {
  awards: "Awards Ceremony",
  "trade-show": "Trade Show",
  tasting: "Guided Tasting",
  "open-day": "Open Day",
  festival: "Festival",
};

export default function EventsPage() {
  const featured = events.filter((e) => e.isFeatured);
  const rest = events.filter((e) => !e.isFeatured);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Craft Stack Events",
    url: "https://craftstack.co.uk/events",
    itemListElement: events.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Event",
        name: e.name,
        description: e.description,
        startDate: e.date,
        location: {
          "@type": "Place",
          name: e.venue,
          address: { "@type": "PostalAddress", addressLocality: e.location },
        },
        image: e.image,
        url: `https://craftstack.co.uk/events/${e.slug}`,
      },
    })),
  };

  return (
    <>
      <SchemaOrg schema={schema} />
      <div className="min-h-screen section-warm">
        {/* Header */}
        <div className="section-dark py-16">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <Award size={16} className="text-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                The Craft Drinks Calendar
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-cream mb-4">
              Events Hub
            </h1>
            <p className="text-cream/60 max-w-xl">
              From the Craft Stack Awards gala to intimate distillery tastings.
              Everything the independent drinks world has to offer.
            </p>
          </div>
        </div>

        <div className="section-container py-12">
          {/* Featured Events */}
          {featured.length > 0 && (
            <div className="mb-12">
              <h2 className="font-display text-3xl text-ink mb-8 flex items-center gap-2">
                <span className="text-copper">⭐</span> Featured Events
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((event) => (
                  <EventCardFeatured key={event.id} event={event} />
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="w-full h-px bg-copper/10 my-8" />

          {/* All Events */}
          <div>
            <h2 className="font-display text-3xl text-ink mb-8">All Events</h2>
            <div className="space-y-5">
              {rest.map((event) => (
                <EventListItem key={event.id} event={event} />
              ))}
            </div>
          </div>

          {/* Submit CTA */}
          <div className="mt-12 bg-copper/10 border border-copper/20 rounded-sm p-8 text-center">
            <h3 className="font-display text-2xl text-ink mb-3">
              Hosting a Craft Drinks Event?
            </h3>
            <p className="text-ink/60 mb-6 max-w-md mx-auto">
              List your tasting event, open day, or trade show on Craft Stack and
              reach thousands of engaged craft drinks enthusiasts and trade buyers.
            </p>
            <Link href="/for-producers" className="btn-primary">
              Submit Your Event
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function EventCardFeatured({ event }: { event: (typeof events)[0] }) {
  return (
    <div className="card-artisan group overflow-hidden">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={event.image}
          alt={event.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className="badge-copper">
            {typeIcons[event.type]} {typeLabels[event.type]}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl text-ink mb-3 leading-snug">
          {event.name}
        </h3>
        <div className="space-y-2 mb-4 text-sm text-ink/60">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-copper" />
            {format(new Date(event.date), "d MMMM yyyy")}
            {event.endDate && ` – ${format(new Date(event.endDate), "d MMMM yyyy")}`}
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-copper" />
            {event.venue}, {event.location}
          </div>
          {event.price && (
            <div className="flex items-center gap-2">
              <Ticket size={14} className="text-copper" />
              {event.price}
            </div>
          )}
        </div>
        <p className="text-ink/55 text-sm leading-relaxed mb-5 line-clamp-3">
          {event.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {event.tags.map((tag) => (
            <span key={tag} className="cert-tag">{tag}</span>
          ))}
        </div>
        <Link href={event.ticketUrl || "#"} className="btn-primary w-fit">
          <Ticket size={14} />
          Get Tickets
        </Link>
      </div>
    </div>
  );
}

function EventListItem({ event }: { event: (typeof events)[0] }) {
  return (
    <div className="card-artisan group flex flex-col md:flex-row overflow-hidden">
      <div className="relative w-full md:w-48 h-40 md:h-auto flex-shrink-0 overflow-hidden">
        <Image
          src={event.image}
          alt={event.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2">
          <span className="badge-copper text-[10px]">
            {typeIcons[event.type]} {typeLabels[event.type]}
          </span>
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 flex-grow">
        <h3 className="font-display text-xl text-ink mb-2 group-hover:text-copper transition-colors">
          {event.name}
        </h3>
        <div className="flex flex-wrap gap-4 text-xs text-ink/50 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {format(new Date(event.date), "d MMM yyyy")}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={11} />
            {event.location}
          </span>
          {event.price && (
            <span className="flex items-center gap-1">
              <Ticket size={11} />
              {event.price}
            </span>
          )}
        </div>
        <p className="text-ink/55 text-sm leading-relaxed line-clamp-2">{event.description}</p>
      </div>
      <div className="flex md:flex-col items-center justify-between md:justify-center p-5 gap-4 border-t md:border-t-0 md:border-l border-copper/10">
        <Link href={event.ticketUrl || "#"} className="btn-primary text-xs whitespace-nowrap">
          <Ticket size={12} /> Tickets
        </Link>
        <ArrowRight size={16} className="text-copper/30 group-hover:text-copper group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
}
