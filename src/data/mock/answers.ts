export interface Answer {
  id: string;
  question: string;
  answer: string;
  category: "beer" | "spirits" | "wine" | "cider" | "mead" | "trade" | "general";
  tags: string[];
}

export const answers: Answer[] = [
  {
    id: "q1",
    question: "What is the difference between craft beer and real ale?",
    answer:
      "Real ale is a specific subset of craft beer defined by CAMRA (Campaign for Real Ale) as beer brewed from traditional ingredients, fermented with living yeast, and served without extraneous CO2 pressure — typically via a handpump or gravity cask. Craft beer is a broader category encompassing any beer produced by an independent, small-scale brewery with an emphasis on flavour and quality. All real ale is craft beer, but not all craft beer is real ale.",
    category: "beer",
    tags: ["real ale", "CAMRA", "craft beer", "definitions"],
  },
  {
    id: "q2",
    question: "What makes a gin a craft gin?",
    answer:
      "There is no legal definition of 'craft gin,' but the term generally refers to gin produced by an independent, small-scale distillery with a strong emphasis on botanicals, provenance, and artisan production methods. Craft gins often feature distinctive local botanicals, small batch sizes, and transparent production stories. Unlike commercial gins, they are typically made in pot stills rather than column stills, retaining more character and complexity.",
    category: "spirits",
    tags: ["gin", "craft gin", "definitions", "botanicals"],
  },
  {
    id: "q3",
    question: "How do I find independent distilleries near me?",
    answer:
      "Use our Producer Directory and filter by drink type (Spirits) and region. You can also use the 'Near You' map feature on the Consumer Discovery page to find craft producers within a set radius of your location. Most independent distilleries in the UK also offer visitor experiences, tastings, and tours — check the individual producer page for details.",
    category: "general",
    tags: ["distilleries", "find", "near me", "visitor"],
  },
  {
    id: "q4",
    question: "How do I sell my craft spirits to retailers?",
    answer:
      "To get your craft spirits into retail, you'll need to: (1) Ensure your label and packaging are compliant with UK regulations (check WSTA guidelines). (2) Have a clear pricing structure with trade margin included (typically 33–50% for independents). (3) Build a distribution strategy — decide whether to self-distribute locally or work with a national distributor like Mangrove, Hi-Spirits, or LWC. (4) List your brand on Craft Stack to connect with buyers actively seeking new independents. (5) Attend trade events like the Northern Craft Beer Summit to meet buyers in person.",
    category: "trade",
    tags: ["distribution", "retail", "trade", "selling", "spirits"],
  },
  {
    id: "q5",
    question: "What is dry-hopping in craft beer?",
    answer:
      "Dry-hopping is the process of adding hops to beer after primary fermentation, directly into the fermenter or conditioning tank. Because the hops are added cold (no boiling), they impart intense aromatic compounds — fruity, floral, resinous — without adding significant bitterness. It's the defining technique behind the New England IPA style and is responsible for the explosive tropical and citrus aromas that characterise modern hazy beers.",
    category: "beer",
    tags: ["dry hopping", "IPA", "hops", "technique", "NEIPA"],
  },
  {
    id: "q6",
    question: "What is English sparkling wine and how does it compare to Champagne?",
    answer:
      "English sparkling wine is produced primarily in the south-east of England, where chalky soils similar to the Champagne region of France support excellent Chardonnay, Pinot Noir, and Pinot Meunier grapes. The best English sparkling wines are made using the méthode traditionnelle — the same labour-intensive process used in Champagne, involving secondary fermentation in the bottle. Many critics now rate top English sparklers equal to or above non-vintage Champagnes in blind tastings. English wines tend to have a brighter acidity and more minerality due to the cooler growing conditions.",
    category: "wine",
    tags: ["English wine", "sparkling", "Champagne", "South Downs", "Sussex"],
  },
  {
    id: "q7",
    question: "How do I set up craft beer distribution in the UK?",
    answer:
      "Setting up craft beer distribution in the UK involves several steps: (1) Register with HMRC as an alcohol producer and understand your duty obligations. (2) Choose your distribution model: self-distribute (best for local/regional), wholesalers (national scale), or online direct-to-consumer. (3) List your beer on platforms like Craft Stack, Beerhawk, or Honest Brew to reach buyers. (4) Build relationships with local independent bottle shops, pubs, and restaurants before approaching national accounts. (5) Join SIBA (Society of Independent Brewers) for access to the BeerX trade event and distribution support services.",
    category: "trade",
    tags: ["distribution", "beer", "UK", "wholesale", "SIBA"],
  },
  {
    id: "q8",
    question: "What is a Somerset cider?",
    answer:
      "Somerset cider is produced in the Somerset region of south-west England, historically the heartland of English cider production. Traditional Somerset cider is made from bittersweet and bittersharp apple varieties — such as Kingston Black, Yarlington Mill, and Dabinett — that are not suitable for eating but produce complex, tannic ciders. It is typically fermented slowly over winter and can range from bone-dry to medium-sweet. The best examples are aged in old oak barrels and have a complexity that rivals fine wine.",
    category: "cider",
    tags: ["cider", "Somerset", "heritage", "apples", "traditional"],
  },
];
