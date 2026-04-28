export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category:
    | "Brewery Profiles"
    | "Distillery Stories"
    | "Ingredient Deep Dives"
    | "Technique Guides"
    | "Regional Spotlights"
    | "Award Winners";
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishDate: string;
  image: string;
  readTime: number;
  featured?: boolean;
  content?: string;
}

export const articles: Article[] = [
  {
    id: "a1",
    title: "The Copper Revolution: Why Small-Batch Distilling is Thriving",
    slug: "copper-revolution",
    excerpt:
      "Across the UK, a new generation of distillers is returning to the copper pot still to redefine what British spirits can be.",
    category: "Distillery Stories",
    author: {
      name: "Julian Vane",
      role: "Senior Spirits Editor",
      avatar: "https://i.pravatar.cc/150?u=julian",
    },
    publishDate: "2026-04-20",
    image:
      "https://images.unsplash.com/photo-1590664095641-7fa05f689813?w=1200&h=600&fit=crop",
    readTime: 8,
    featured: true,
  },
  {
    id: "a2",
    title: "Hop Hunter: The Quest for the Perfect Yorkshire Pale",
    slug: "hop-hunter-yorkshire",
    excerpt:
      "We spend a week with the brewers of Leeds as they harvest local hops and experiment with experimental varieties from across the globe.",
    category: "Brewery Profiles",
    author: {
      name: "Sarah Barley",
      role: "Craft Beer Specialist",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    publishDate: "2026-04-15",
    image:
      "https://images.unsplash.com/photo-1584225064785-c62a8b43d148?w=1200&h=600&fit=crop",
    readTime: 6,
    featured: false,
  },
  {
    id: "a3",
    title: "Somerset Cider Country: A Field Guide to England's Apple Belt",
    slug: "somerset-cider-country",
    excerpt:
      "From Glastonbury to Taunton, we map the cider orchards, farmhouses, and fermentation cellars that make Somerset the spiritual home of English cider.",
    category: "Regional Spotlights",
    author: {
      name: "Grace Allwood",
      role: "Food & Drink Writer",
      avatar: "https://i.pravatar.cc/150?u=grace",
    },
    publishDate: "2026-04-10",
    image:
      "https://images.unsplash.com/photo-1557343467-5421d0337b0c?w=1200&h=600&fit=crop",
    readTime: 10,
    featured: true,
  },
  {
    id: "a4",
    title: "What is Dry-Hopping? A Complete Guide to the Modern IPA Technique",
    slug: "dry-hopping-guide",
    excerpt:
      "Dry-hopping has transformed craft beer. We explain the science, the techniques, and why the temperature of your dry hop matters more than you think.",
    category: "Technique Guides",
    author: {
      name: "Sarah Barley",
      role: "Craft Beer Specialist",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    publishDate: "2026-04-05",
    image:
      "https://images.unsplash.com/photo-1559526324-593bc073d938?w=1200&h=600&fit=crop",
    readTime: 7,
    featured: false,
  },
  {
    id: "a5",
    title: "English Sparkling Wine: The Quiet Revolution on Chalk Slopes",
    slug: "english-sparkling-wine-revolution",
    excerpt:
      "Champagne houses are buying land in Sussex. The world is taking notice. We visit the estates rewriting what it means to be an English winemaker.",
    category: "Regional Spotlights",
    author: {
      name: "Isabelle Marchand",
      role: "Wine Correspondent",
      avatar: "https://i.pravatar.cc/150?u=isabelle",
    },
    publishDate: "2026-03-28",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b0ca7df?w=1200&h=600&fit=crop",
    readTime: 9,
    featured: false,
  },
  {
    id: "a6",
    title: "Craft Stack Awards 2025: The Winners, The Upsets, and What They Mean",
    slug: "craft-stack-awards-2025",
    excerpt:
      "Our annual awards celebrated the finest independent producers across beer, spirits, wine, cider, and mead. Here's who stood out and why.",
    category: "Award Winners",
    author: {
      name: "Julian Vane",
      role: "Senior Spirits Editor",
      avatar: "https://i.pravatar.cc/150?u=julian",
    },
    publishDate: "2026-03-15",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200&h=600&fit=crop",
    readTime: 12,
    featured: true,
  },
];
