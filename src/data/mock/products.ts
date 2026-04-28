export interface Product {
  id: string;
  name: string;
  slug: string;
  producerId: string;
  producerName: string;
  producerSlug: string;
  region: string;
  type: "beer" | "spirits" | "wine" | "cider" | "mead";
  abv: number;
  style: string;
  format: string;
  editorialRating: number;
  communityRating: number;
  reviewCount: number;
  flavourProfile: {
    label: string;
    value: number; // 0-10
  }[];
  tastingNotes: string;
  pairings: string[];
  servingSuggestion: string;
  image: string;
  award?: string;
  isNewRelease?: boolean;
  priceRRP?: string;
  moq?: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Highland Peak 12yr Single Malt",
    slug: "highland-peak-12yr",
    producerId: "1",
    producerName: "Copper & Grain",
    producerSlug: "copper-grain",
    region: "highlands",
    type: "spirits",
    abv: 46.3,
    style: "Single Malt Whisky",
    format: "70cl Bottle",
    editorialRating: 94,
    communityRating: 4.8,
    reviewCount: 312,
    flavourProfile: [
      { label: "Smoke", value: 4 },
      { label: "Fruit", value: 7 },
      { label: "Oak", value: 8 },
      { label: "Spice", value: 6 },
      { label: "Sweetness", value: 5 },
      { label: "Floral", value: 3 },
    ],
    tastingNotes: "Rich honeyed oak on the nose, followed by dried apricots and a whisper of peat smoke. The palate is creamy with vanilla bean and citrus zest, finishing with a lingering warmth of cracked black pepper.",
    pairings: ["Dark Chocolate", "Blue Cheese", "Smoked Salmon"],
    servingSuggestion: "Best enjoyed neat or with a single drop of still water to open the palate. Serve in a Glencairn glass at room temperature.",
    image: "https://images.unsplash.com/photo-1527281405613-3974d4677e4b?w=600&h=800&fit=crop",
    award: "Craft Stack Gold 2025",
    priceRRP: "£65",
  },
  {
    id: "p2",
    name: "Mist & Shadow Hazy IPA",
    slug: "mist-shadow-ipa",
    producerId: "2",
    producerName: "Cloudy Vale Brewery",
    producerSlug: "cloudy-vale",
    region: "yorkshire",
    type: "beer",
    abv: 6.5,
    style: "New England IPA",
    format: "440ml Can",
    editorialRating: 89,
    communityRating: 4.5,
    reviewCount: 487,
    flavourProfile: [
      { label: "Citrus", value: 9 },
      { label: "Tropical", value: 8 },
      { label: "Bitterness", value: 3 },
      { label: "Malt", value: 4 },
      { label: "Pine", value: 2 },
      { label: "Sweetness", value: 5 },
    ],
    tastingNotes: "A juice bomb of a beer. Opaque gold with an explosive aroma of pink grapefruit, mango, and passionfruit. Soft, pillowy mouthfeel with a low bitterness finish that leaves you wanting more.",
    pairings: ["Spicy Thai Curry", "Grilled Pineapple", "Fish Tacos"],
    servingSuggestion: "Serve cold (4–6°C) in a wide-mouthed pint glass. Do not filter. Pour gently to preserve the haze.",
    image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600&h=800&fit=crop",
    award: "Champion Beer of Yorkshire 2025",
    isNewRelease: false,
    priceRRP: "£3.50",
  },
  {
    id: "p3",
    name: "King Arthur's Reserve",
    slug: "king-arthurs-reserve",
    producerId: "3",
    producerName: "Golden Orchard",
    producerSlug: "golden-orchard",
    region: "somerset",
    type: "cider",
    abv: 7.2,
    style: "Heritage Blend Cider",
    format: "750ml Bottle",
    editorialRating: 91,
    communityRating: 4.7,
    reviewCount: 143,
    flavourProfile: [
      { label: "Apple", value: 9 },
      { label: "Tannin", value: 7 },
      { label: "Acidity", value: 6 },
      { label: "Earthiness", value: 5 },
      { label: "Sweetness", value: 2 },
      { label: "Funk", value: 4 },
    ],
    tastingNotes: "Deep amber in the glass with a complex nose of baked apple, leather, and hedgerow blossom. Bone-dry on the palate with grippy tannins from the Kingston Black and a long, mineral finish reminiscent of a fine white Burgundy.",
    pairings: ["Mature Cheddar", "Pork Belly", "Wild Mushroom Risotto"],
    servingSuggestion: "Serve lightly chilled (8–10°C) in a wine glass. Allow to breathe for 5 minutes after opening.",
    image: "https://images.unsplash.com/photo-1557343467-5421d0337b0c?w=600&h=800&fit=crop",
    award: "CAMRA National Gold 2025",
    isNewRelease: false,
    priceRRP: "£14",
  },
  {
    id: "p4",
    name: "Blanc de Blancs 2019",
    slug: "blanc-de-blancs-2019",
    producerId: "4",
    producerName: "Vantage Point Wines",
    producerSlug: "vantage-point",
    region: "sussex",
    type: "wine",
    abv: 11.5,
    style: "English Sparkling Wine",
    format: "75cl Bottle",
    editorialRating: 97,
    communityRating: 4.9,
    reviewCount: 89,
    flavourProfile: [
      { label: "Citrus", value: 8 },
      { label: "Brioche", value: 7 },
      { label: "Mineral", value: 9 },
      { label: "Floral", value: 6 },
      { label: "Creaminess", value: 7 },
      { label: "Acidity", value: 8 },
    ],
    tastingNotes: "Elegant and precise. The palate leads with vivid lemon curd and green apple, underscored by chalk-fresh minerality. A persistent mousse carries toasted brioche notes to a clean, lingering finish that demands a second glass.",
    pairings: ["Oysters", "Crab Linguine", "Goat's Cheese Tart"],
    servingSuggestion: "Serve well chilled at 6–8°C in a tulip-shaped champagne flute. A fine occasion wine: weddings, celebrations, or a Tuesday that deserves to feel special.",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b0ca7df?w=600&h=800&fit=crop",
    award: "Wine GB Trophy 2025",
    isNewRelease: false,
    priceRRP: "£48",
  },
  {
    id: "p5",
    name: "Summer Wildflower Mead",
    slug: "summer-wildflower-mead",
    producerId: "5",
    producerName: "Meadow Song Meadery",
    producerSlug: "meadow-song",
    region: "cotswolds",
    type: "mead",
    abv: 11.0,
    style: "Traditional Still Mead",
    format: "75cl Bottle",
    editorialRating: 88,
    communityRating: 4.6,
    reviewCount: 76,
    flavourProfile: [
      { label: "Floral", value: 9 },
      { label: "Sweetness", value: 6 },
      { label: "Honey", value: 10 },
      { label: "Acidity", value: 4 },
      { label: "Herbal", value: 5 },
      { label: "Fruit", value: 3 },
    ],
    tastingNotes: "The purest expression of a Cotswold summer. Delicate wildflower honey aromas — clover, meadow grass, elderflower — with a gentle sweetness balanced by a clean, refreshing acidity. Drinks more like an aromatic wine than anything in between.",
    pairings: ["Brie", "Fruit Tart", "Roast Chicken"],
    servingSuggestion: "Serve lightly chilled (10–12°C) in a wine glass. Pairs beautifully with an alfresco lunch in warm weather.",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=800&fit=crop",
    isNewRelease: true,
    priceRRP: "£22",
  },
  {
    id: "p6",
    name: "Event Horizon Imperial Stout",
    slug: "event-horizon-imperial-stout",
    producerId: "6",
    producerName: "Dark Matter Brewing Co.",
    producerSlug: "dark-matter",
    region: "scotland",
    type: "beer",
    abv: 11.5,
    style: "Imperial Stout (Islay Cask)",
    format: "330ml Can",
    editorialRating: 95,
    communityRating: 4.9,
    reviewCount: 201,
    flavourProfile: [
      { label: "Roast", value: 10 },
      { label: "Smoke", value: 7 },
      { label: "Chocolate", value: 9 },
      { label: "Oak", value: 8 },
      { label: "Sweetness", value: 6 },
      { label: "Bitterness", value: 5 },
    ],
    tastingNotes: "Dense, viscous, and utterly absorbing. The nose is all dark espresso, bitter cocoa, and a distant whiff of Islay peat from the cask. The palate delivers wave after wave of roasted grain, dark chocolate mousse, and a warming, whisky-laced finish that persists for minutes.",
    pairings: ["Venison Stew", "Aged Stilton", "Pecan Brownie"],
    servingSuggestion: "Serve at 12°C in a snifter or large wine glass. A meditative sipping beer — take your time.",
    image: "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=600&h=800&fit=crop",
    award: "Scottish Craft Beer Gold 2025",
    isNewRelease: false,
    priceRRP: "£8",
  },
];
