import type { CategoryKnowledge } from '../types/alcohol';

/**
 * 5 ADDITIONAL SPECIALIST ALCOHOL CATEGORIES (Bringing Grand Cellar to 18 Full Monographs):
 * 1. sparkling       — Champagne & World Sparkling Wines
 * 2. cider-fruit     — Craft Cider, Umeshu & Fruit Wines
 * 3. shochu-soju     — Honkaku Shochu, Okinawan Awamori & Korean Spirits
 * 4. bitters-amaro   — Amaro, Aperitivo & Aromatized Vermouth
 * 5. anise-aquavit   — Anise Spirits, Absinthe & Nordic Aquavit
 */
export const CATEGORIES_PART_3: CategoryKnowledge[] = [
  {
    id: 'sparkling',
    familyId: 'fermented',
    name: 'Champagne & Sparkling Wines',
    zhName: '香檳與世界氣泡酒',
    tagline: 'Captured stardust — chalky traditional-method Champagne, alpine Prosecco, Corpinnat Cava, and living Pét-Nat.',
    abvRange: '11% – 13% ABV',
    servingTempRange: '6°C – 11°C',
    accentColor: '#C59B38',
    heroImage: '/images/champagne-brut.jpg',
    overview:
      'Sparkling wine achieves its magic through dissolved natural carbon dioxide (4.5–6 atmospheres of pressure inside Champagne!), creating tactile mousse and razor-bright acidity that lifts aromatics directly to the nose. Production method defines style: Traditional Method (bottle-refermented on dead yeast lees for toasted brioche and hazelnut) versus Charmat Tank Method (preserving crisp floral peach and pear purity).',
    history:
      'English glassmakers invented coal-fired thick bottles and cork stoppers in the 17th century while Benedictine monks like Dom Pérignon perfected blending white wines from red Pinot Noir grapes in Champagne. Madame Clicquot’s 1816 invention of the riddling table (pupitre) turned cloudy fizz into crystal-clear global royalty.',
    rawMaterials:
      'Chardonnay, Pinot Noir, and Pinot Meunier (Champagne, Franciacorta, English Sparkling); Glera (Prosecco); Xarel·lo, Macabeo & Parellada (Cava & Corpinnat); Riesling (German Winzersekt); Chenin Blanc (Crémant de Loire).',
    productionSteps: [
      { step: '01', title: 'Base Wine (Vin Clair)', detail: 'Grapes are harvested early for razor-sharp natural acidity and gently whole-cluster pressed into bone-dry 10–11% base wine.' },
      { step: '02', title: 'Assemblage (Blending)', detail: 'Cellar masters blend dozens of villages and multi-vintage reserve wines to craft the house’s timeless non-vintage signature.' },
      { step: '03', title: 'Secondary Fermentation & Lees Aging', detail: 'In Traditional Method, yeast and sugar ferment inside the sealed bottle; years resting "sur lie" dissolve yeast cells (autolysis) into creamy brioche, biscuit, and toasted hazelnut.' },
      { step: '04', title: 'Riddling, Disgorgement & Dosage', detail: 'Bottles are tilted neck-down to collect sediment, flash-frozen to eject the plug, and topped with a tiny dosage balancing Brut Nature (0g/L) to Demi-Sec (32–50g/L).' },
    ],
    subStyles: [
      { name: 'Champagne (Blanc de Blancs / Brut / Rosé)', origin: 'Champagne, France', profile: 'Chalky tension, toasted brioche, lemon oil, hazelnut, razor-fine persistent pinpoint bubbles.', signature: 'Min. 15–36+ months on lees in chalk cellars' },
      { name: 'Franciacorta & Trento DOC', origin: 'Lombardy & Trentino, Italy', profile: 'Silky Italian traditional-method elegance combining ripe alpine peach, almond biscuit, and bright mountain freshness.', signature: 'Metodo Classico, long lees aging' },
      { name: 'Cava Gran Reserva & Corpinnat', origin: 'Penedès, Catalonia, Spain', profile: 'Mediterranean citrus, wild fennel, toasted brioche, incredible value for 30–80+ month aged traditional fizz.', signature: 'Native Xarel·lo backbone' },
      { name: 'Valdobbiadene Prosecco Superiore DOCG', origin: 'Veneto, Italy', profile: 'Aromatic white peach, pear blossom, honeysuckle, creamy celebratory lightness.', signature: 'Tank (Charmat) method preserving pure fruit' },
      { name: 'English Sparkling & Crémant', origin: 'Sussex/Kent (UK) & Alsace/Loire/Jura', profile: 'Electric chalk acidity (same Kimmeridgian belt as Champagne!) with green apple and pastry finesse.', signature: 'Cool-climate traditional method' },
    ],
    labelDecoding: [
      { term: 'Brut Nature / Zero Dosage', meaning: 'Zero added sugar after disgorgement (0–3 g/L)—ultra-pure, bone-dry, crystalline expression.' },
      { term: 'Blanc de Blancs / Blanc de Noirs', meaning: '100% white grapes (Chardonnay — linear, citrus, mineral) vs 100% red grapes pressed white (Pinot Noir/Meunier — fuller, red berry, rich).' },
      { term: 'NM vs RM (Grower Champagne)', meaning: 'NM = Négociant Manipulant (major Grande Marque houses); RM = Récoltant Manipulant (independent farmer-growers crafting single-terroir wine).' },
      { term: 'Disgorgement Date', meaning: 'When the yeast plug was removed—recent disgorgement tastes fresher and racier; older disgorgement turns toastier and nuttier.' },
    ],
    tastingMethod:
      'Ditch narrow flutes for fine Champagne! Serve vintage Champagne, Franciacorta, or Grower fizz at 9–11°C in a tulip-shaped white wine glass so toasted brioche, white truffle, and orchard aromatics can expand freely without losing carbonation.',
    storageScience:
      'Store horizontally in a dark 11–13°C cellar. Non-vintage Brut is released ready to enjoy within 2–4 years; Prestige Cuvées (Krug, Dom Pérignon, Salon, Cristal) evolve magnificently for 15–40 years! Once opened, clamp immediately with a levered Champagne stopper—fine bubbles survive cleanly for 2–3 days chilled.',
    mythsDebunked: [
      { myth: 'Putting a silver spoon in the bottle neck keeps Champagne fizzy.', reality: 'A famous myth disproven by Stanford physicists! Only cold temperature and an airtight pressure-clamping stopper preserve CO2.' },
      { myth: 'Champagne is only for toasts and aperitifs.', reality: 'High acidity and palate-scrubbing bubbles make dry Champagne the world’s single greatest food wine—unbeatable with fried chicken, sushi, truffle, and aged Parmesan.' },
    ],
    keyRegions: ['Reims, Épernay & Côte des Blancs (France)', 'Franciacorta & Valdobbiadene (Italy)', 'Penedès (Spain)', 'Sussex & Kent (England)', 'Mosel & Pfalz (Germany)'],
  },
  {
    id: 'cider-fruit',
    familyId: 'fermented',
    name: 'Cider, Umeshu & Fruit Wines',
    zhName: '蘋果酒、梅酒與果實酒',
    tagline: 'Orchard terroir beyond grapes — tannic Normandy cidre, tart Asturian sidra, Japanese Nanko-Ume plum wine, and yuzu elixirs.',
    abvRange: '4.5% – 18% ABV',
    servingTempRange: '6°C – 12°C',
    accentColor: '#B36C28',
    heroImage: '/images/normandy-cidre.jpg',
    overview:
      'Long before global vineyards covered every hillside, temperate and mountain orchards crafted extraordinary wines from heirloom apples, perry pears, green Japanese ume plums, yuzu citrus, cherries, and wild berries. True heritage cider uses inedible bittersweet tannic cider apples—creating structured dry orchard wines rivaling fine white Burgundy.',
    history:
      'Roman soldiers documented wild apple wines in Normandy and northern Spain over 2,000 years ago. In Edo-period Japan, households began steeping tart green Nanko-Ume stone fruit with rock sugar and rice spirit to create refreshing summer Umeshu, while Quebec perfected sub-zero Ice Cider in the 1990s.',
    rawMaterials:
      'Bittersweet & bittersharp heirloom apples (Normandy, Asturias, Herefordshire), tannic perry pears (Poire), Wakayama Nanko-Ume green plums, Kochi & Tokushima yuzu citrus, Montmorency sour cherries, Korean maesil plums.',
    productionSteps: [
      { step: '01', title: 'Orchard Selection & Sweating', detail: 'Heirloom cider apples rest ("sweat") after harvest to concentrate sugars and mellow starch before milling and pressing.' },
      { step: '02', title: 'Keeving / Wild Fermentation (Cider)', detail: 'In Normandy, natural pectin gel ("chapeau brun") traps nutrients to slow wild yeast, preserving natural orchard sweetness and rustic sparkle.' },
      { step: '03', title: 'Whole-Fruit Maceration (Umeshu / Fruit Liqueur)', detail: 'Unblemished ripe-green ume plums steep for 6 months to 5+ years in sake, shochu, or neutral spirit with slow-dissolving rock sugar, extracting almond-pit benzaldehyde.' },
      { step: '04', title: 'Cryo-Concentration (Ice Cider)', detail: 'Winter Quebec freezing (-15°C) separates pure ice crystals from ultra-concentrated honeyed apple nectar before slow cold fermentation.' },
    ],
    subStyles: [
      { name: 'Normandy & Brittany Cidre (AOC)', origin: 'France', profile: 'Rustic orchard tannin, baked apple skin, honeycomb, subtle barnyard charm, crisp natural sparkle.', signature: 'Bittersweet cider apples, keeved natural fizz' },
      { name: 'Asturian Sidra Natural & Basque Sagardoa', origin: 'Northern Spain', profile: 'Bone-dry, razor-tart, uncarbonated—poured dramatically from overhead ("escanciar") to aerate crisp volatile freshness.', signature: 'Overhead high-pour aeration ritual' },
      { name: 'Honkaku Aged Umeshu (本格梅酒)', origin: 'Wakayama & Nationwide Japan', profile: 'Sweet-tart apricot marzipan, crisp green plum pit, honeyed velvet—zero artificial acidulants or perfume.', signature: 'Only ume fruit, sugar & authentic alcohol' },
      { name: 'Yuzushu & Aragoshi Fruit Sake', origin: 'Nara, Kochi & Kyoto, Japan', profile: 'Explosive fresh Japanese yuzu citrus peel, juicy crushed white peach or mandarin pulp suspended in crisp sake.', signature: 'Cold-pressed whole juice & fruit pulp' },
      { name: 'Quebec Ice Cider (Cidre de Glace)', origin: 'Quebec, Canada', profile: 'Liquid tarte Tatin—concentrated caramelized apple, cinnamon, and electric laser acidity at 9–12% ABV.', signature: 'Naturally winter-frozen apple must' },
    ],
    labelDecoding: [
      { term: '本格梅酒 (Honkaku Umeshu)', meaning: 'Legal Japanese standard guaranteeing strictly 3 ingredients: real ume plums, sugar, and alcohol (sake/shochu/brandy)—zero flavorings or acidifiers.' },
      { term: 'Brut / Extra-Brut / Doux (Cidre)', meaning: 'Brut = dry structured (<28g/L sugar); Demi-Sec = off-dry orchard balance; Doux = low-ABV (2–3%) sweet dessert cider.' },
      { term: 'Sidra Natural (Spain)', meaning: 'Unfiltered, unsweetened, still cider meant to be poured from head-height in small 50 ml splashes ("culín") and drunk immediately.' },
      { term: 'Poiré (Domfront AOC)', meaning: 'Centuries-old tall orchard pear trees yielding crystalline, Champagne-like delicate dry pear cider.' },
    ],
    tastingMethod:
      'Pour artisanal Normandy Cidre or Quebec Ice Cider at 7–10°C in a white wine glass to enjoy orchard tannin and honeycomb perfume. Serve Japanese Umeshu and Yuzushu chilled neat, over one large crystal ice block ("on the rocks"), or topped 1:1 with crisp sparkling soda.',
    storageScience:
      'Dry bottle-conditioned French ciders and Quebec Ice Ciders age gracefully upright/horizontal at 10–14°C for 3–8 years. Honkaku Umeshu keeps indefinitely unopened (turning deeper amber and nuttier over years) and lasts 6–12 months chilled after opening; pulp-rich Yuzushu/Aragoshi fruit sakes MUST be refrigerated and enjoyed within 2–4 weeks of opening.',
    mythsDebunked: [
      { myth: 'Cider is just sweet, fizzy alcopop.', reality: 'Mass-market sweetened apple concentrate shares nothing with artisanal Normandy Cidre or Asturian Sidra, which boast complex grape-like tannins and gastronomic dryness.' },
      { myth: 'All Umeshu tastes syrupy sweet.', reality: 'Sake-based or aged shochu-based Honkaku Umeshu delivers electric plum-pit acidity and crisp marzipan elegance that pairs effortlessly with spicy or fried dishes.' },
    ],
    keyRegions: ['Normandy & Brittany (France)', 'Asturias & Basque Country (Spain)', 'Wakayama & Nara (Japan)', 'Herefordshire & Somerset (UK)', 'Quebec (Canada)'],
  },
  {
    id: 'shochu-soju',
    familyId: 'terroir-spirits',
    name: 'Shochu, Awamori & Korean Spirits',
    zhName: '日本燒酎、泡盛與韓國燒酒',
    tagline: 'Single-distilled East Asian craft — volcanic Kagoshima sweet potato, centuries-old Okinawan Kusu, and artisanal Korean distilled Soju & living Makgeolli.',
    abvRange: '6% – 45% ABV',
    servingTempRange: '5°C – 45°C (Iced to Oyuwari Hot!)',
    accentColor: '#4E5D73',
    heroImage: '/images/imo-shochu.jpg',
    overview:
      'Often confused abroad with cheap neutral industrial alcohol, authentic Japanese Honkaku Shochu (本格焼酎), Okinawan Awamori (泡盛), and Korean Artisanal Distilled Soju (증류식 소주) are among the world’s purest terroir-driven single-distilled spirits. Distilled ONCE in pot stills to retain full raw-ingredient DNA—roasted sweet potato, toasted barley, mountain buckwheat, chestnut, or fragrant rice—they are astonishingly versatile at the dining table.',
    history:
      'Distillation arrived in the Ryukyu Kingdom (Okinawa) via Siam (Thailand) in the 15th century, giving birth to Awamori using long-grain Indica rice and black Aspergillus luchuensis koji. From Kyushu it spread across Japan as Honkaku Shochu, while 13th-century Mongol-era stills in Korea founded noble Andong Soju alongside ancient creamy Makgeolli farm brews.',
    rawMaterials:
      'Kogane Sengan & Beni Imo sweet potatoes (Imo Shochu), two-row barley (Mugi Shochu), Kumamoto Kuma rice (Kome Shochu), long-grain Thai Indica rice + Black Koji (Awamori), Kokuto brown sugarcane (Amami Islands); Korean glutinous/non-glutinous rice + wild Nuruk fermentation cakes.',
    productionSteps: [
      { step: '01', title: 'Koji / Nuruk Cultivation', detail: 'White, black, or yellow koji mold (or traditional Korean wheat Nuruk cakes) grows on steamed grain/rice to generate natural citric acid and saccharifying enzymes.' },
      { step: '02', title: 'Two-Stage Moromi Fermentation', detail: 'Primary yeast-koji mash (Ichiji-shikomi) receives the main raw material—freshly steamed sweet potatoes, barley, or rice—fermenting vigorously in buried clay pots (Kame).' },
      { step: '03', title: 'Single Pot Distillation (Jōatsu vs Genatsu)', detail: 'Distilled STRICTLY ONCE! Atmospheric pressure (Jōatsu) yields rich, roasted, earthy depth; Vacuum distillation (Genatsu) boils at ~45°C for silky, floral, pear-like elegance.' },
      { step: '04', title: 'Clay-Jar Resting & Shitsugi (Kusu)', detail: 'Rested in earthenware jars (or perpetual solera-like "Shitsugi" blending for Okinawan Kusu aged 3–50+ years) to marry alcohol into round, creamy silk.' },
    ],
    subStyles: [
      { name: 'Imo Shochu (芋焼酎 · Sweet Potato)', origin: 'Kagoshima & Miyazaki, Kyushu', profile: 'Roasted sweet potato, lychee, steamed chestnut, tropical citrus, earthy volcanic warmth.', signature: '3M Legends: Mori Izo, Maou, Murao' },
      { name: 'Mugi & Kome Shochu (麥・米焼酎)', origin: 'Oita, Iki Island & Kumamoto', profile: 'Toasted biscuit, roasted cacao, or ginjo-like crisp white pear and clean silky rice sweetness.', signature: 'GI Iki Shochu & GI Kuma Shochu' },
      { name: 'Okinawa Awamori & Aged Kusu (古酒)', origin: 'Okinawa (Ryukyu Islands)', profile: 'Black-koji roasted vanilla, bitter cacao, salted caramel, tropical incense—ages decades in clay jars.', signature: '100% Indica rice + black koji' },
      { name: 'Korean Distilled Soju (증류식 소주)', origin: 'Andong & Gyeonggi, South Korea', profile: 'Pure 100% rice distillate (25–53% ABV) radiating steamed rice, sweet Asian pear, and fiery clean silk.', signature: 'Zero sweeteners—vastly superior to green-bottle diluted soju' },
      { name: 'Artisanal Makgeolli (생막걸리)', origin: 'Nationwide South Korea', profile: 'Unpasteurized milky rice wine with natural champagne-like fizz, yogurt tang, ripe melon, and nutty nuruk.', signature: 'Living probiotics, zero aspartame' },
    ],
    labelDecoding: [
      { term: '本格焼酎 (Honkaku Shochu)', meaning: 'Authentic single-distilled pot-still shochu with zero additives—never confuse with industrial multi-column Korui Shochu.' },
      { term: '常圧蒸留 vs 減圧蒸留', meaning: 'Atmospheric (rich, bold, roasted terroir) vs Vacuum (light, crisp, fruity, easy-drinking).' },
      { term: '古酒 (Kusu — Awamori)', meaning: 'Legally aged 3+ years; prized 10–30 year clay-jar Kusu rivals rare Cognac or single malt.' },
      { term: '증류식 소주 (Jeungryusik Soju)', meaning: 'Authentic Korean pot-distilled grain soju (like Hwayo or Andong)—NOT industrial ethanol-and-sweetener green-bottle soju (Hiseoksik).' },
    ],
    tastingMethod:
      'Honkaku Shochu shines uniquely with water! Try "Oyuwari" (60% shochu poured INTO 40% 70°C hot water—ALWAYS pour hot water first so convection swirls naturally!) to unlock dazzling sweet-potato aroma, or "Mizuwari" chilled with mineral water over crystal ice. Enjoy Awamori Kusu neat in a small tulip glass, and serve living Makgeolli ice-cold (5°C) after gently swirling the rice sediment.',
    storageScience:
      'Store distilled Shochu, Awamori, and Distilled Soju UPRIGHT away from sunlight; unopened bottles last forever (and clay-aged Awamori continues rounding softly in bottle!). Unpasteurized living Makgeolli MUST stay refrigerated upright (2–5°C) and be consumed fresh within 10–25 days as live yeast keeps fermenting.',
    mythsDebunked: [
      { myth: 'All Korean Soju is cheap 16% green-bottle alcohol.', reality: 'Mass-market green-bottle soju is diluted industrial ethanol with sweeteners—traditional Korean Distilled Soju (like Andong or Hwayo 41%) is a noble 100% rice craft spirit.' },
      { myth: 'Shochu is just low-strength Japanese vodka.', reality: 'Vodka is column-distilled to strip away flavor; Honkaku Shochu is single-pot-distilled specifically to preserve vivid roasted sweet potato, barley, and black-koji aromas.' },
    ],
    keyRegions: ['Kagoshima, Miyazaki, Oita & Kumamoto (Kyushu)', 'Okinawa Islands (Japan)', 'Andong, Ulsan & Gyeonggi (South Korea)'],
  },
  {
    id: 'bitters-amaro',
    familyId: 'fortified-liqueurs',
    name: 'Amaro, Aperitivo & Vermouth',
    zhName: '義式苦酒、開胃酒與香艾酒',
    tagline: 'Italy’s sacred bittersweet architecture — alpine root amari, crimson sunset aperitivi, and fortified Turin & Chambéry vermouths.',
    abvRange: '11% – 40% ABV',
    servingTempRange: '4°C – 14°C',
    accentColor: '#7A2029',
    heroImage: '/images/italian-amaro.jpg',
    overview:
      'Bitterness is the secret fifth dimension of gastronomy—stimulating digestive enzymes, awakening appetite before dinner (Aperitivo), and restoring comfort after a grand feast (Digestivo / Amaro). Spanning aromatized wines fortified with wormwood (Vermouth, Barolo Chinato, Lillet) and spirit macerations of gentian root, rhubarb, cinchona bark, artichoke leaf, and bitter Seville orange peel, this category powers both Italian café life and modern craft mixology.',
    history:
      'Rooted in medieval monastic pharmacies and Renaissance Venetian spice routes, modern Vermouth was born in Turin in 1786 by Antonio Benedetto Carpano. Soon Milan gave the world Gaspare Campari’s crimson bitter (1860) and Bernardino Branca’s fierce Fernet-Branca (1845), cementing Italy’s bittersweet ritual.',
    rawMaterials:
      'Gentian root (earthy alpine bitterness), wormwood (Artemisia absinthium, mandatory in Vermouth), cinchona bark (quinine), Chinese rhubarb root, artichoke leaf (Cynar), bitter chinotto & blood orange peel, saffron, alpine mint, myrrh, cardamom, and Italian/French base wines or grape grappa.',
    productionSteps: [
      { step: '01', title: 'Botanical Apothecary Blending', detail: '20 to 40+ dried roots, barks, alpine herbs, flowers, and citrus peels are weighed to closely guarded family recipes.' },
      { step: '02', title: 'Cold Maceration or Infusion', detail: 'Botanicals steep in neutral spirit, aged grape grappa (Amaro Nonino), or fortified white/red wine (Vermouth) for weeks.' },
      { step: '03', title: 'Sweetening & Caramel Balance', detail: 'Cane sugar, honey, or burnt grape must balances sharp bitter alkaloids into harmonious sweet-bitter equilibrium.' },
      { step: '04', title: 'Cask Resting & Marriage', detail: 'Many noble amari and vermouths rest 6–12+ months in neutral Slavonian oak or chestnut barrels to knit herbal edges into velvet.' },
    ],
    subStyles: [
      { name: 'Vermouth di Torino & Chambéry', origin: 'Piedmont (Italy) & Savoie (France)', profile: 'Rosso (vanilla, blood orange, baking spice, wormwood) vs Dry French (crisp floral chamomile, dry alpine herbs).', signature: 'Wine-based — MUST refrigerate once opened!' },
      { name: 'Red Bitter Aperitivo', origin: 'Milan, Padua & Venice (Italy)', profile: 'Campari (bold grapefruit-rhubarb bite) vs Aperol (light 11% sweet sunset orange for Spritz).', signature: 'Pre-dinner appetite stimulator' },
      { name: 'Medium Sicilian & Northern Amaro', origin: 'Sicily, Bologna & Friuli (Italy)', profile: 'Averna (chocolate-orange cola silk), Montenegro (floral rose-tangerine), Nonino (aged grappa saffron elegance).', signature: 'Post-dinner chilled digestif' },
      { name: 'Fernet & Alpine / Artichoke Amaro', origin: 'Milan, Alps & France', profile: 'Fernet-Branca (bone-dry fierce menthol, myrrh & saffron); Cynar (savory caramel-artichoke); Suze (pure bright gentian root).', signature: 'Assertively bitter, low-sugar complexity' },
    ],
    labelDecoding: [
      { term: 'Vermouth di Torino IGP', meaning: 'Protected Piedmont origin requiring Italian wine, local Piedmontese Artemisia wormwood, and ≥16% ABV (Superiore ≥17%).' },
      { term: 'Aperitivo vs Digestivo (Amaro)', meaning: 'Aperitivo = lighter, citrus-driven, drunk before dinner to open appetite; Amaro = deeper, root/spice-driven, drunk after meals to aid digestion.' },
      { term: 'Riserva / Barrique (Amaro)', meaning: 'Extended oak maturation—adds mellow vanilla, dried fig, and whisky-like warmth to bitter alpine herbs.' },
      { term: 'Chinato / Quinquina', meaning: 'Aromatized wine infused with cinchona bark (quinine)—such as iconic Barolo Chinato or Lillet.' },
    ],
    tastingMethod:
      'Pour Vermouth di Torino or Campari chilled over one large clear cube with an expressed orange peel—or splash soda water for a crisp low-ABV café highball. Sip delicate Amari (Nonino, Montenegro, Averna) at 10–14°C neat or over one rock after dinner; serve fierce Fernet-Branca cool neat or with ginger beer/cola (Argentina’s national cocktail!).',
    storageScience:
      'CRITICAL RULE: Wine-based bottles (Vermouth, Lillet, Barolo Chinato) oxidize like wine—ALWAYS store in the refrigerator once opened and finish within 4–8 weeks! Spirit-based Amari & Bitters (Campari, Fernet, Nonino, Averna) are shelf-stable upright in a cool dark cabinet for 1–3+ years.',
    mythsDebunked: [
      { myth: 'Vermouth stays fine on a warm home bar shelf for a year.', reality: 'Vermouth is fortified WINE (~16% ABV)—left unrefrigerated for months it turns stale, flat, and vinegary, ruining Manhattans and Martinis!' },
      { myth: 'Amaro tastes like harsh cough syrup.', reality: 'Great Italian amari like Amaro Nonino or Montenegro are silky, citrus-perfumed, caramel-layered digestifs beloved by sommeliers worldwide.' },
    ],
    keyRegions: ['Turin & Piedmont (Italy)', 'Milan, Venice & Friuli (Italy)', 'Sicily & Bologna (Italy)', 'Chambéry & Bordeaux (France)'],
  },
  {
    id: 'anise-aquavit',
    familyId: 'distilled-grain',
    name: 'Anise Spirits, Absinthe & Aquavit',
    zhName: '茴香烈酒、苦艾酒與北歐生命之水',
    tagline: 'Mediterranean “Milk of Lions” and Nordic spice-distilled heritage — emerald Swiss Absinthe, Marseille Pastis, Turkish Rakı, Greek Ouzo, Lebanese Arak, and equator-voyaged Aquavit.',
    abvRange: '38% – 72% ABV',
    servingTempRange: '4°C – 16°C (With Chilled Water / Freezer-Cold)',
    accentColor: '#3A6B5C',
    heroImage: '/images/alpine-chartreuse.jpg',
    overview:
      'Two ancient European-Mediterranean botanical traditions united by intense culinary aromatic power: the sunny Anise Belt stretching from Provence and Switzerland through Greece, Turkey, and Lebanon (famous for the dramatic milky-white "louche" transformation when cold water hits essential anethole oils), and Scandinavia’s revered Aquavit ("Aqua Vitae" — Water of Life) anchored by caraway and dill seeds.',
    history:
      'Middle Eastern grape Arak has accompanied Levantine mezze tables for over a millennium. In 1792 Swiss Val-de-Travers crafted emerald Absinthe—muse of Van Gogh, Hemingway, and Toulouse-Lautrec—while Nordic kings documented medicinal caraway Aquavit as early as 1531.',
    rawMaterials:
      'Green anise seed, star anise, Florence fennel, grand wormwood (Artemisia absinthium), hyssop, lemon balm, sun-dried Obaideh or Sultaniye grapes (Arak/Rakı); Nordic caraway seed, dill seed, coriander, fennel, and potato or grain base spirit (Aquavit).',
    productionSteps: [
      { step: '01', title: 'Botanical Maceration', detail: 'Whole anise seeds, fennel, wormwood, or Nordic caraway & dill steep in fine grape, grain, or potato spirit.' },
      { step: '02', title: 'Copper Pot Redistillation', detail: 'Slow distillation captures crystal-clear essential oils (anethole, carvone, thujone within strict modern safe limits).' },
      { step: '03', title: 'Natural Chlorophyll Coloring (Verte Absinthe)', detail: 'Authentic green Absinthe steeps petite wormwood, hyssop, and lemon balm post-distillation for natural olive-emerald leaf hue—never neon artificial dye!' },
      { step: '04', title: 'Oak Maturation / Ocean Voyage (Aquavit)', detail: 'While Danish/Swedish Akvavit is often crystal-clear, Norwegian Linie Aquavit matures 16+ months in Oloroso sherry casks—including a 4-month ship voyage crossing the Equator twice!' },
    ],
    subStyles: [
      { name: 'Traditional Swiss & French Absinthe', origin: 'Val-de-Travers (Switzerland) & Pontarlier (France)', profile: 'Bone-dry (zero sugar in bottle!), alpine wormwood, crisp green anise, sweet fennel, refreshing minty herbal finish.', signature: '55–72% ABV, cold-water drip fountain ritual' },
      { name: 'Pastis de Marseille', origin: 'Provence, France', profile: 'Star anise, sweet licorice root, Provençal garrigue herbs—sunlit afternoon aperitif diluted 1:5 with cold water.', signature: 'Sweetened anise-licorice refreshment' },
      { name: 'Turkish Rakı, Greek Ouzo & Lebanese Arak', origin: 'Eastern Mediterranean & Levant', profile: 'Grape-based savory anise ("Lion’s Milk") built strictly for grilled seafood, garlic mezze, and long evening feasts.', signature: 'Cloudy milky louche over ice & cold water' },
      { name: 'Nordic Aquavit (Norwegian / Danish / Swedish)', origin: 'Norway, Denmark & Sweden', profile: 'Savory toasted caraway, fresh dill, citrus peel; Norwegian styles add rich Oloroso sherry-oak vanilla and spice.', signature: 'Iconic match for smoked salmon, herring & smørrebrød' },
    ],
    labelDecoding: [
      { term: 'Verte vs Blanche (Absinthe)', meaning: 'Verte = naturally herb-colored emerald green with fuller leafy complexity; Blanche (La Bleue) = crystal clear straight off the still, softer and floral.' },
      { term: 'The Louche Effect', meaning: 'Essential oil anethole dissolves in high alcohol but forms millions of glowing opalescent micro-droplets the moment cold water is added—proof of real botanical oils!' },
      { term: 'Fatlagret / Linie (Aquavit)', meaning: 'Oak-cask aged Aquavit; "Linie" proves the exact sherry cask crossed the Equator twice aboard a sea vessel (ship name & voyage dates printed inside the back label!).' },
      { term: 'Göbek Rakı / Artisanal Arak', meaning: 'Heart-cut grape distillate made strictly from 100% raisins/grapes (no industrial sugar-beet alcohol) for silky clean anise depth.' },
    ],
    tastingMethod:
      'NEVER light Absinthe on fire—that is a 1990s Prague tourist stunt that scorches delicate herbs! Slowly drip 3–5 parts ice-cold water over Absinthe (optionally through a sugar cube on a slotted spoon) to trigger the magical milky louche. Dilute Pastis, Rakı, Ouzo, and Arak with 2–5 parts cold water and ice alongside savory mezze. Sip aged Norwegian Aquavit neat at cellar temp (14–16°C) in a tulip glass, and clear Danish/Swedish snaps ice-cold alongside pickled herring!',
    storageScience:
      'Store all Anise spirits and Aquavit UPRIGHT away from UV light—light rapidly fades natural green Absinthe chlorophyll into amber "feuille morte" (dead leaf, which actually signals authentic botanical coloring!). Unopened and opened high-proof bottles remain vibrant for years; avoid chilling anise spirits below 5°C neat or anethole crystals may precipitate temporarily.',
    mythsDebunked: [
      { myth: 'Real Absinthe is a dangerous hallucinogenic drug.', reality: 'Modern chemical analyses of 19th-century antique bottles proved pre-ban Absinthe contained safe trace thujone levels—its fearsome reputation stemmed from cheap adulterated alcohol and 70% ABV overindulgence.' },
      { myth: 'Aquavit must always be frozen solid and slammed in shots.', reality: 'While clear Danish snaps shine ice-cold, sherry-cask Norwegian Aquavit like Linie drinks like an herbal single malt whisky—sip it cool (14–16°C) neat to taste its Oloroso oak and toasted caraway!' },
    ],
    keyRegions: ['Val-de-Travers (Switzerland) & Provence (France)', 'Lesvos / Plomari (Greece) & Izmir (Turkey)', 'Bekaa Valley (Lebanon)', 'Oslo & Trondheim (Norway)', 'Aalborg (Denmark) & Sweden'],
  },
];
