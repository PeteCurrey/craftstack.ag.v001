export interface GlossaryTerm {
  term: string;
  definition: string;
  category: "beer" | "spirits" | "wine" | "cider" | "mead" | "general";
}

export const glossaryTerms: GlossaryTerm[] = [
  { term: "ABV", definition: "Alcohol By Volume — the percentage of alcohol in a drink by volume.", category: "general" },
  { term: "ALE", definition: "Beer brewed using top-fermenting yeast at warm temperatures. Ales include IPAs, stouts, porters, and pale ales.", category: "beer" },
  { term: "BARREL AGING", definition: "The process of storing a drink in wooden barrels (typically oak) to develop complexity, colour, and flavour from the wood.", category: "general" },
  { term: "BRIX", definition: "A measure of the sugar content in a liquid, used by winemakers and cidermakers to track fermentation progress.", category: "wine" },
  { term: "BOTANICALS", definition: "The herbs, spices, fruits, and roots used to flavour gin. Classic examples include juniper, coriander seed, angelica root, and citrus peel.", category: "spirits" },
  { term: "CASK STRENGTH", definition: "Whisky bottled at the strength it comes from the barrel, undiluted. Typically between 55–65% ABV.", category: "spirits" },
  { term: "COLUMN STILL", definition: "A type of distillation apparatus that produces higher-strength, lighter-flavoured spirits in a continuous process. Used for grain whiskies and many vodkas.", category: "spirits" },
  { term: "CONDITIONING", definition: "The process of allowing beer to mature after primary fermentation, during which yeast continues to work and flavours develop.", category: "beer" },
  { term: "DRY HOPPING", definition: "Adding hops to beer after primary fermentation, directly into the fermenter, to add aroma without extra bitterness.", category: "beer" },
  { term: "FERMENTATION", definition: "The metabolic process by which yeast converts sugars into alcohol and carbon dioxide.", category: "general" },
  { term: "FINAL GRAVITY", definition: "The density of a beer after fermentation is complete. A lower FG indicates more complete fermentation and a drier beer.", category: "beer" },
  { term: "GIN", definition: "A distilled spirit with a base of grain alcohol, re-distilled with botanicals, of which juniper must be the predominant flavour.", category: "spirits" },
  { term: "HERITAGE VARIETIES", definition: "Traditional apple or grape varieties that predate modern commercial cultivation, often more complex in flavour but harder to grow.", category: "cider" },
  { term: "IBU", definition: "International Bitterness Units — a scale measuring the bitterness of beer. Most craft beers range from 20 (mild) to 100+ (intensely bitter).", category: "beer" },
  { term: "ISLAY", definition: "A Scottish island famous for its heavily peated single malt whiskies. Home to distilleries including Ardbeg, Laphroaig, and Bowmore.", category: "spirits" },
  { term: "KRAUSEN", definition: "The frothy head of foam that forms on top of fermenting beer or bread dough, indicating active yeast fermentation.", category: "beer" },
  { term: "LAGER", definition: "Beer brewed with bottom-fermenting yeast at cold temperatures (lagering). Clean, crisp, and generally lighter in body than ales.", category: "beer" },
  { term: "MACERATION", definition: "Soaking skins, seeds, or other plant material in liquid to extract flavour, colour, or tannins. Common in wine, gin, and liqueur production.", category: "general" },
  { term: "MEAD", definition: "An alcoholic drink made by fermenting honey with water. One of the oldest fermented beverages in human history.", category: "mead" },
  { term: "MÉTHODE TRADITIONNELLE", definition: "The classic method of making sparkling wine, where secondary fermentation takes place in the bottle. Produces fine bubbles and yeasty complexity.", category: "wine" },
  { term: "NATURAL WINE", definition: "Wine made with minimal intervention — native yeasts, no added sulphites, no fining or heavy filtering. Often described as 'alive'.", category: "wine" },
  { term: "OG", definition: "Original Gravity — the density of wort before fermentation. Used to calculate the potential alcohol content of beer.", category: "beer" },
  { term: "PEAT", definition: "Decomposed organic matter burned to dry malted barley during whisky production. Imparts distinctive smoky, medicinal flavour characteristics.", category: "spirits" },
  { term: "POT STILL", definition: "A batch distillation apparatus shaped like a bulbous pot. Used for Scotch malt whisky, cognac, and many craft spirits. Retains more flavour complexity than column stills.", category: "spirits" },
  { term: "REAL ALE", definition: "Beer brewed from traditional ingredients, fermented with living yeast, and served without extraneous CO2. Defined and championed by CAMRA.", category: "beer" },
  { term: "SINGLE MALT", definition: "Whisky distilled at a single distillery from malted barley. One of the most prestigious whisky categories.", category: "spirits" },
  { term: "SKIN CONTACT", definition: "A winemaking technique where white grapes are fermented on their skins, extracting tannins, colour, and texture. Often called 'orange wine'.", category: "wine" },
  { term: "TANNINS", definition: "Polyphenolic compounds found in grape skins, apple skins, and wood. Contribute to the dry, gripping mouthfeel in wine, cider, and barrel-aged spirits.", category: "general" },
  { term: "TERROIR", definition: "The complete natural environment — climate, soil, topography — in which a wine or cider is produced. Often described as 'a sense of place'.", category: "wine" },
  { term: "WORT", definition: "The sweet liquid extracted from malted grain during the mashing process in beer production. Before it's fermented, wort is essentially liquid bread.", category: "beer" },
  { term: "YEAST", definition: "Single-celled fungi responsible for fermentation. Different strains produce dramatically different flavour compounds in beer, wine, cider, and spirits.", category: "general" },
  { term: "ZYMURGY", definition: "The science and study of fermentation, particularly as applied to brewing and distilling.", category: "general" },
];
