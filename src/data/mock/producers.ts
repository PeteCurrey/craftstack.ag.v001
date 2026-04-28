export interface Producer {
  id: string;
  name: string;
  slug: string;
  type: "beer" | "spirits" | "wine" | "cider" | "mead";
  region: string;
  country: string;
  location: string;
  foundingYear: number;
  ethos: string;
  fullStory: string;
  takingOnStockists: boolean;
  distributionStatus: "local" | "national" | "export";
  logo: string;
  heroImage: string;
  galleryImages: string[];
  size: "nano" | "micro" | "regional";
  certifications: string[];
  standoutProduct: string;
  medals: { name: string; year: number; product: string }[];
  team: { name: string; role: string; avatar: string }[];
  distributionRegions: string[];
  tradeEmail: string;
  website: string;
  coordinates: { lat: number; lng: number };
  signatureStyle: string;
  tradeAvailable: boolean;
  moq: string;
  priceRange: string;
  productCount: number;
}

export const producers: Producer[] = [
  {
    id: "1",
    name: "Copper & Grain",
    slug: "copper-grain",
    type: "spirits",
    region: "highlands",
    country: "Scotland",
    location: "Inverness, Scotland",
    foundingYear: 2014,
    ethos: "Small-batch Highland single malt distilled with traditional methods and locally sourced barley.",
    fullStory:
      "Founded in the shadow of the Cairngorm mountains, Copper & Grain was born from a single obsession: to honour the ancient distilling traditions of the Scottish Highlands while pushing the boundaries of what British spirits can be. Our founder, Malcolm Reid, spent fifteen years mastering his craft at established distilleries before returning to his home county to build something entirely his own. Every bottle of Copper & Grain whisky is a product of the land — the barley from neighbouring farms, the water from highland springs, and the air that drifts through our open-top fermenters during those long summer nights.",
    takingOnStockists: true,
    distributionStatus: "national",
    logo: "https://images.unsplash.com/photo-1591871937573-74dbba515c4c?w=100&h=100&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1527281405613-3974d4677e4b?w=1600&h=900&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1592480585153-b5e0bd96ff52?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=800&h=600&fit=crop",
    ],
    size: "micro",
    certifications: ["Organic", "B-Corp"],
    standoutProduct: "Highland Peak 12yr Single Malt",
    medals: [
      { name: "Double Gold — San Francisco World Spirits Competition", year: 2025, product: "Highland Peak 12yr" },
      { name: "Best Scottish Single Malt — Craft Stack Awards", year: 2025, product: "Highland Peak 12yr" },
      { name: "Silver — International Wine & Spirits Competition", year: 2024, product: "Glen Crest 8yr" },
    ],
    team: [
      { name: "Malcolm Reid", role: "Founder & Master Distiller", avatar: "https://i.pravatar.cc/150?u=malcolm" },
      { name: "Fiona Sinclair", role: "Head of Maturation", avatar: "https://i.pravatar.cc/150?u=fiona" },
      { name: "Tom Ashby", role: "Brand & Trade Director", avatar: "https://i.pravatar.cc/150?u=tom" },
    ],
    distributionRegions: ["Scotland", "England", "Wales", "Germany", "USA"],
    tradeEmail: "trade@copperandgrain.co.uk",
    website: "https://copperandgrain.co.uk",
    coordinates: { lat: 57.4778, lng: -4.2247 },
    signatureStyle: "Rich, sherried Highland single malt with heather-honey sweetness",
    tradeAvailable: true,
    moq: "6 cases",
    priceRange: "£45–£120 RRP",
    productCount: 4,
  },
  {
    id: "2",
    name: "Cloudy Vale Brewery",
    slug: "cloudy-vale",
    type: "beer",
    region: "yorkshire",
    country: "England",
    location: "Leeds, UK",
    foundingYear: 2018,
    ethos: "Unfiltered, hop-forward ales inspired by the rolling mists of the Yorkshire Dales.",
    fullStory:
      "Cloudy Vale began as a passion project on a kitchen homebrew kit and grew into one of the most exciting craft breweries in the north. Founders Dan Cooper and Priya Shah met at a beer festival in Leeds, bonded over a shared love of hazy New England IPAs, and spent two years perfecting their signature process: a triple dry-hop schedule with next-generation hop varieties and an oat-heavy grain bill that delivers that iconic cloudy, pillowy texture. Today, Cloudy Vale is a regional name recognised from Sheffield to Newcastle, stocked in bottle shops, pubs, and restaurants that care about flavour above all else.",
    takingOnStockists: true,
    distributionStatus: "national",
    logo: "https://images.unsplash.com/photo-1584225064785-c62a8b43d148?w=100&h=100&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=1600&h=900&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1574027542338-98e75acfd385?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&h=600&fit=crop",
    ],
    size: "regional",
    certifications: ["Vegan"],
    standoutProduct: "Mist & Shadow Hazy IPA",
    medals: [
      { name: "Champion Beer of Yorkshire — SIBA North East", year: 2025, product: "Mist & Shadow Hazy IPA" },
      { name: "Bronze — World Beer Awards", year: 2024, product: "Dales Porter" },
    ],
    team: [
      { name: "Dan Cooper", role: "Co-Founder & Head Brewer", avatar: "https://i.pravatar.cc/150?u=dan" },
      { name: "Priya Shah", role: "Co-Founder & Operations", avatar: "https://i.pravatar.cc/150?u=priya" },
    ],
    distributionRegions: ["Yorkshire", "Lancashire", "Tyne & Wear", "Derbyshire"],
    tradeEmail: "trade@cloudyvale.co.uk",
    website: "https://cloudyvale.co.uk",
    coordinates: { lat: 53.8008, lng: -1.5491 },
    signatureStyle: "Hazy, hop-forward New England IPAs with tropical fruit character",
    tradeAvailable: true,
    moq: "1 case (24 cans)",
    priceRange: "£2.80–£4.50 per unit",
    productCount: 6,
  },
  {
    id: "3",
    name: "Golden Orchard",
    slug: "golden-orchard",
    type: "cider",
    region: "somerset",
    country: "England",
    location: "Glastonbury, UK",
    foundingYear: 2010,
    ethos: "Traditional Somerset cider pressed from heritage apple varieties in the heart of Avalon.",
    fullStory:
      "The Golden Orchard sits on thirty acres of Somerset land that has grown apples for cider since the 1700s. Fourth-generation cidermaker Harriet Webb inherited both the orchard and the ancient wisdom that governs it — slow fermentation in old oak vats, no added sugar, no artificial flavours, just apples and time. The result is a range of ciders so honest and complex they've drawn comparison to fine wine. Harriet has replanted nearly one hundred heritage varieties — Kingston Black, Yarlington Mill, Foxwhelp — believing that the future of quality cider lies in protecting varieties that are disappearing from orchards across England.",
    takingOnStockists: false,
    distributionStatus: "local",
    logo: "https://images.unsplash.com/photo-1594488311311-6677f549a17e?w=100&h=100&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1557343467-5421d0337b0c?w=1600&h=900&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1569419397695-bdbf0ae0c60f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1490423913980-571c3c654fe4?w=800&h=600&fit=crop",
    ],
    size: "micro",
    certifications: ["Organic"],
    standoutProduct: "King Arthur's Reserve",
    medals: [
      { name: "Gold — CAMRA National Cider Awards", year: 2025, product: "King Arthur's Reserve" },
      { name: "Best in Class — Bath & West Show", year: 2024, product: "Kingston Black Vintage" },
    ],
    team: [
      { name: "Harriet Webb", role: "Owner & Cidermaker", avatar: "https://i.pravatar.cc/150?u=harriet" },
      { name: "George Webb", role: "Orchard Manager", avatar: "https://i.pravatar.cc/150?u=george" },
    ],
    distributionRegions: ["Somerset", "Devon", "Dorset"],
    tradeEmail: "harriet@goldenorchard.co.uk",
    website: "https://goldenorchard.co.uk",
    coordinates: { lat: 51.1471, lng: -2.7148 },
    signatureStyle: "Heritage single-variety and blended Somerset ciders, bone-dry to off-dry",
    tradeAvailable: false,
    moq: "6 bottles",
    priceRange: "£6–£18 per bottle",
    productCount: 5,
  },
  {
    id: "4",
    name: "Vantage Point Wines",
    slug: "vantage-point",
    type: "wine",
    region: "sussex",
    country: "England",
    location: "South Downs, UK",
    foundingYear: 2016,
    ethos: "Terroir-driven English sparkling wines produced on the chalky slopes of the South Downs.",
    fullStory:
      "When retired architect David Chen purchased a plot of south-facing chalky downland near Lewes, wine wasn't the plan — but the soil told a different story. After consulting with viticulture experts who compared the terroir to the greatest Champagne vineyards of Épernay, David planted Chardonnay, Pinot Noir, and Pinot Meunier on a 22-acre estate that now produces some of England's most critically acclaimed sparkling wines. Every bottle of Vantage Point is made using the méthode traditionnelle — a time-consuming, labour-intensive process that creates the fine, persistent mousse and biscuity complexity that has become the winery's signature.",
    takingOnStockists: true,
    distributionStatus: "export",
    logo: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=100&h=100&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1506377247377-2a5b3b0ca7df?w=1600&h=900&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1543153015-f39f52ab4d3e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1482012792084-a0c3725f289f?w=800&h=600&fit=crop",
    ],
    size: "regional",
    certifications: ["B-Corp"],
    standoutProduct: "Blanc de Blancs 2019",
    medals: [
      { name: "Trophy — Wine GB Awards", year: 2025, product: "Blanc de Blancs 2019" },
      { name: "Gold — Decanter World Wine Awards", year: 2024, product: "Rosé 2020" },
    ],
    team: [
      { name: "David Chen", role: "Founder & Viticulturist", avatar: "https://i.pravatar.cc/150?u=david" },
      { name: "Isabelle Marchand", role: "Head Winemaker", avatar: "https://i.pravatar.cc/150?u=isabelle" },
    ],
    distributionRegions: ["UK", "France", "USA", "Hong Kong", "Japan"],
    tradeEmail: "trade@vantagepointwines.co.uk",
    website: "https://vantagepointwines.co.uk",
    coordinates: { lat: 50.8858, lng: -0.0057 },
    signatureStyle: "Classic méthode traditionnelle English sparkling wine with chalky minerality",
    tradeAvailable: true,
    moq: "12 bottles",
    priceRange: "£28–£65 RRP",
    productCount: 3,
  },
  {
    id: "5",
    name: "Meadow Song Meadery",
    slug: "meadow-song",
    type: "mead",
    region: "cotswolds",
    country: "England",
    location: "Chipping Norton, UK",
    foundingYear: 2019,
    ethos: "Ancient craft, modern expression — single-source wildflower meads from Cotswold beekeeper families.",
    fullStory:
      "Meadow Song was founded by beekeeper Emma Briggs and her partner Luca Ferraro, a winemaker from Lombardy, after they realised that the incredible wildflower honeys produced from their 40 hives deserved a more elevated expression than toast. Their meads are categorised by flowering season — Spring Blossom, Summer Wildflower, Autumn Heather — each one reflecting the landscape of the surrounding Cotswold countryside in liquid form. Fermented slowly and cold-stabilised, their meads range from off-dry and floral to rich, complex aged expressions that can match any fine dessert wine.",
    takingOnStockists: true,
    distributionStatus: "national",
    logo: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=100&h=100&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600&h=900&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504387432042-8aca549e4729?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559181567-c3190ead9bf6?w=800&h=600&fit=crop",
    ],
    size: "nano",
    certifications: ["Organic", "Vegan"],
    standoutProduct: "Summer Wildflower Traditional Mead",
    medals: [
      { name: "Best Mead — British Craft Beer Festival", year: 2025, product: "Summer Wildflower" },
    ],
    team: [
      { name: "Emma Briggs", role: "Co-Founder & Beekeeper", avatar: "https://i.pravatar.cc/150?u=emma" },
      { name: "Luca Ferraro", role: "Co-Founder & Meadmaker", avatar: "https://i.pravatar.cc/150?u=luca" },
    ],
    distributionRegions: ["Cotswolds", "London", "Bristol", "Birmingham"],
    tradeEmail: "hello@meadowsong.co.uk",
    website: "https://meadowsong.co.uk",
    coordinates: { lat: 51.9408, lng: -1.5562 },
    signatureStyle: "Delicate, floral wildflower meads with seasonal variation",
    tradeAvailable: true,
    moq: "1 case (6 bottles)",
    priceRange: "£16–£38 per bottle",
    productCount: 5,
  },
  {
    id: "6",
    name: "Dark Matter Brewing Co.",
    slug: "dark-matter",
    type: "beer",
    region: "scotland",
    country: "Scotland",
    location: "Edinburgh, Scotland",
    foundingYear: 2021,
    ethos: "Experimental dark ales and sours brewed with scientific precision and boundless creativity.",
    fullStory:
      "Dark Matter emerged from Edinburgh's thriving craft beer scene in 2021, founded by former aerospace engineer Jack Novak with a mission to treat the brewing process like a physics experiment. Every recipe is documented, peer-reviewed, and iterated. Their output ranges from pitch-black imperial stouts aged in Islay whisky casks to fluorescent sour beers fermented with locally foraged fruit. Dark Matter has quickly built a cult following among beer nerds who appreciate both the methodical process and the wild results.",
    takingOnStockists: true,
    distributionStatus: "national",
    logo: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a318?w=100&h=100&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=1600&h=900&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1574027542338-98e75acfd385?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1475948164990-c3f9a6b8a657?w=800&h=600&fit=crop",
    ],
    size: "micro",
    certifications: [],
    standoutProduct: "Event Horizon Imperial Stout",
    medals: [
      { name: "Gold — Scottish Craft Beer Awards", year: 2025, product: "Event Horizon Imperial Stout" },
    ],
    team: [
      { name: "Jack Novak", role: "Founder & Head Brewer", avatar: "https://i.pravatar.cc/150?u=jack" },
    ],
    distributionRegions: ["Scotland", "North East England", "London"],
    tradeEmail: "trade@darkmatterbrewing.co.uk",
    website: "https://darkmatterbrewing.co.uk",
    coordinates: { lat: 55.9533, lng: -3.1883 },
    signatureStyle: "Dark, experimental ales: imperial stouts, sours, and barrel-aged rarities",
    tradeAvailable: true,
    moq: "Mixed case (12 cans)",
    priceRange: "£3.50–£12 per unit",
    productCount: 8,
  },
];
