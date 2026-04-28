export interface Event {
  id: string;
  name: string;
  slug: string;
  type: "awards" | "trade-show" | "tasting" | "open-day" | "festival";
  date: string;
  endDate?: string;
  location: string;
  venue: string;
  description: string;
  image: string;
  ticketUrl?: string;
  price?: string;
  isFeatured?: boolean;
  tags: string[];
}

export const events: Event[] = [
  {
    id: "e1",
    name: "Craft Stack Awards 2026",
    slug: "craft-stack-awards-2026",
    type: "awards",
    date: "2026-09-15",
    location: "London, UK",
    venue: "Tobacco Dock, Wapping",
    description:
      "The premier independent drinks awards of the year. Celebrating excellence across craft beer, spirits, wine, cider, and mead. Gala dinner, live judging panels, and the crowning of the Craft Stack Producer of the Year.",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200&h=600&fit=crop",
    ticketUrl: "/events/craft-stack-awards-2026",
    price: "£95 per ticket / £750 table of 8",
    isFeatured: true,
    tags: ["Awards", "Gala", "London", "Annual"],
  },
  {
    id: "e2",
    name: "Northern Craft Beer Summit",
    slug: "northern-craft-beer-summit",
    type: "trade-show",
    date: "2026-06-22",
    endDate: "2026-06-23",
    location: "Leeds, UK",
    venue: "Royal Armouries Museum",
    description:
      "Two days of trade sessions, brewery showcases, and panel discussions focused on independent brewing in the North of England. Over 60 breweries, buyers from major retailers, and the UK's leading beer journalists.",
    image:
      "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=1200&h=600&fit=crop",
    ticketUrl: "/events/northern-craft-beer-summit",
    price: "£45 trade / £25 consumer",
    isFeatured: true,
    tags: ["Beer", "Trade", "Leeds", "Northern"],
  },
  {
    id: "e3",
    name: "Scottish Spirits Exploration",
    slug: "scottish-spirits-exploration",
    type: "tasting",
    date: "2026-05-10",
    location: "Edinburgh, Scotland",
    venue: "The Dovecot Studios",
    description:
      "A guided evening tasting event through 20 of Scotland's finest independent distilleries. From Hebridean gin to Speyside single malts, explore the full range of Scottish craft spirits with expert commentary from the Craft Stack tasting panel.",
    image:
      "https://images.unsplash.com/photo-1527281405613-3974d4677e4b?w=1200&h=600&fit=crop",
    ticketUrl: "/events/scottish-spirits-exploration",
    price: "£65 per person",
    isFeatured: false,
    tags: ["Spirits", "Whisky", "Edinburgh", "Tasting"],
  },
  {
    id: "e4",
    name: "Somerset Cider & Harvest Festival",
    slug: "somerset-cider-harvest",
    type: "festival",
    date: "2026-10-03",
    endDate: "2026-10-05",
    location: "Somerset, UK",
    venue: "Golden Orchard Estate, Glastonbury",
    description:
      "Three days of pressing, tasting, and celebrating the apple harvest at one of Somerset's most beloved orchards. Heritage varieties, orchard walks, food pairing masterclasses, and live music.",
    image:
      "https://images.unsplash.com/photo-1557343467-5421d0337b0c?w=1200&h=600&fit=crop",
    ticketUrl: "/events/somerset-cider-harvest",
    price: "£30 per day / £75 weekend pass",
    isFeatured: false,
    tags: ["Cider", "Festival", "Somerset", "Harvest"],
  },
];
