import type { CategoryKnowledge, MasterFamily } from '../types/alcohol';

export const MASTER_FAMILIES: MasterFamily[] = [
  {
    id: 'distilled-grain',
    name: 'Distilled Grain & Botanical Spirits',
    zhName: '蒸餾穀物與草本烈酒',
    description:
      'Fermented cereal mashes concentrated through copper pot or column stills, then shaped by peat, charred oak, mountain water, or vapor-infused botanicals.',
    processSummary: 'Malting & Mashing → Yeast Fermentation → Copper/Column Distillation → Cask Aging or Botanical Infusion',
  },
  {
    id: 'fermented',
    name: 'Fermented Wines, Brews & Rice Ales',
    zhName: '發酵釀造酒（葡萄酒、啤酒與清酒）',
    description:
      'Undistilled agricultural expressions where yeast converts fruit sugars or saccharified grain starch directly into alcohol, preserving delicate vineyard and orchard aromatics.',
    processSummary: 'Harvest & Pressing / Saccharification → Primary Fermentation → Lees / Conditioning → Cellar Maturation',
  },
  {
    id: 'terroir-spirits',
    name: 'Heritage Terroir Spirits',
    zhName: '風土與東方特色烈酒',
    description:
      'Distinctive regional spirits crafted from roasted agave hearts, tropical sugarcane, orchard fruits, grapes, and solid-state sorghum fermentation pits.',
    processSummary: 'Roasting / Pressing / Qu Fermentation → Wild or Artisanal Fermentation → Alembic / Pot / Steamer Distillation',
  },
  {
    id: 'fortified-liqueurs',
    name: 'Fortified Wines, Aperitifs & Liqueurs',
    zhName: '加烈酒、開胃酒與利口酒',
    description:
      'Wines arrested or enriched with grape spirit, alongside monastic and alpine botanical elixirs macerated with roots, citrus peels, spices, and honey.',
    processSummary: 'Base Wine or Neutral Spirit → Fortification / Solera Aging / Botanical Maceration → Blending & Resting',
  },
];

export const CATEGORIES_PART_1: CategoryKnowledge[] = [
  {
    id: 'whisky',
    familyId: 'distilled-grain',
    name: 'Whisky & Whiskey',
    zhName: '威士忌',
    tagline: 'Water of Life — Fermented grain distilled and transformed by time, wood, and climate.',
    abvRange: '40% – 65% ABV',
    servingTempRange: '16°C – 20°C',
    accentColor: '#A66B2C',
    heroImage: '/images/islay-single-malt.jpg',
    overview:
      'Derived from Gaelic "uisge beatha" (water of life), whisky is the pinnacle of grain distillation and oak maturation. Up to 70% of its final flavor and virtually 100% of its color are forged inside seasoned wooden casks—where spirit breathes through oak staves, extracting vanillin, lactones, tannins, and oxidative dried-fruit esters.',
    history:
      'Monastic distillation reached Ireland and Scotland by the 15th century (first documented in the Scottish Exchequer Rolls of 1494). The invention of the Coffey continuous still in 1831 unlocked global blended Scotch, while Scottish-trained pioneer Masataka Taketsuru founded Japan’s precision-driven whisky craft in the 1920s, and Kentucky distillers perfected charred new-oak corn Bourbon.',
    rawMaterials:
      'Malted barley (Scotch, Japanese, Irish single malts), corn (at least 51% for Bourbon), rye (peppery backbone), wheat (velvety sweetness), pure mineral-balanced spring water, and distiller’s yeast.',
    productionSteps: [
      { step: '01', title: 'Malting & Kilning', detail: 'Barley is steeped and germinated to unlock starch-converting enzymes, then dried over hot air—or burning peat smoke on Islay.' },
      { step: '02', title: 'Mashing', detail: 'Crushed grist is steeped in hot water inside a mash tun, converting starches into sweet fermentable wort.' },
      { step: '03', title: 'Fermentation', detail: 'Yeast ferments wort for 48–120 hours into 7–9% ABV distiller’s beer ("wash"); longer ferments build tropical fruit esters.' },
      { step: '04', title: 'Distillation', detail: 'Double (Scotch/Japanese) or triple (Irish) copper pot distillation strips sulfur via copper contact and captures the prized "heart cut."' },
      { step: '05', title: 'Cask Maturation', detail: 'Aged at least 3 years (Scotch) in ex-Bourbon, Oloroso Sherry, Port, or Japanese Mizunara oak; 2–5% evaporates annually as the "Angel’s Share."' },
    ],
    subStyles: [
      { name: 'Single Malt Scotch', origin: 'Scotland (Islay, Speyside, Highland, Campbeltown, Lowland)', profile: '100% malted barley from one distillery; spans delicate honeyed pear to medicinal maritime peat.', signature: 'Copper pot stills, min. 3 years oak' },
      { name: 'Japanese Whisky', origin: 'Japan (Yamazaki, Hakushu, Yoichi, Chichibu)', profile: 'Harmonic precision, sandalwood & incense from rare Mizunara oak, pristine mountain soft water.', signature: 'Diverse still shapes & meticulous blending' },
      { name: 'Kentucky Straight Bourbon', origin: 'United States', profile: 'Rich caramel, toasted vanilla, dark cherry, charred oak spice, and lush cornbread sweetness.', signature: '≥51% corn, new charred American oak' },
      { name: 'Single Pot Still Irish', origin: 'Ireland', profile: 'Silky, oily creaminess with green orchard fruit, toasted biscuit, and lively white-pepper spice.', signature: 'Malted + unmalted barley, triple distilled' },
      { name: 'Rye Whiskey', origin: 'USA & Canada', profile: 'Dry, assertive baking spice, cracked black pepper, dill, mint, and zesty orange peel.', signature: '≥51% rye mash bill (US)' },
    ],
    labelDecoding: [
      { term: 'Age Statement (e.g., 16 YO)', meaning: 'The age of the YOUNGEST whisky drop in the bottle—never an average.' },
      { term: 'Cask Strength / Barrel Proof', meaning: 'Bottled straight from the cask without water dilution (typically 54–65% ABV); built to be opened with a few drops of water.' },
      { term: 'Non-Chill Filtered (NCF)', meaning: 'Retains natural fatty-acid esters for richer mouthfeel; may turn slightly misty when chilled or diluted.' },
      { term: 'Single Cask', meaning: 'Drawn from one individual barrel—an unrepeatable micro-lot of typically 180–600 bottles.' },
      { term: 'Bottled-in-Bond (US)', meaning: 'One distilling season, one distiller, aged min. 4 years in a bonded warehouse, bottled at exactly 50% ABV (100 Proof).' },
    ],
    tastingMethod:
      'Pour 30 ml into a tulip-shaped Glencairn glass at room temperature (18°C). Nose gently with lips slightly parted to prevent ethanol sting. Take a small first sip to coat the palate ("priming"), then a second measured sip to trace Top, Heart, and Base notes. Add 2–4 drops of soft spring water to break surface tension and release hydrophobic aromatics.',
    storageScience:
      'Always store whisky UPRIGHT—high-ABV spirit degrades corks on prolonged contact, causing cork taint and evaporation. Keep strictly away from UV sunlight (which rapidly flattens smoke and fruit esters) at a steady 15–20°C. Once opened, a full bottle holds peak aromatics for 1–2 years, but once below 1/3 full, oxygen accelerates oxidation—enjoy within 3–6 months or decant into smaller vials.',
    mythsDebunked: [
      { myth: 'Older whisky is always better.', reality: 'Past an oak cask’s sweet spot (often 12–21 years), excessive wood tannin can overpower distillery character and turn bitter or dusty.' },
      { myth: 'Darker whisky means older or higher quality.', reality: 'Color comes from cask type (first-fill Sherry turns deep mahogany in 8 years) and sometimes legal E150a caramel coloring—not age alone.' },
      { myth: 'Adding water ruins fine whisky.', reality: 'Master blenders routinely dilute samples down to 20–30% ABV to unlock guaiacol (peat) and fruity esters trapped by ethanol micelles.' },
    ],
    keyRegions: ['Islay & Speyside (Scotland)', 'Kyoto & Yamanashi (Japan)', 'Kentucky & Tennessee (USA)', 'Cork & Dublin (Ireland)', 'Tasmania & Taiwan'],
  },
  {
    id: 'gin',
    familyId: 'distilled-grain',
    name: 'Gin & Botanical Spirits',
    zhName: '琴酒與草本蒸餾酒',
    tagline: 'Botanical perfumery suspended in crystal spirit—anchored by juniper and local flora.',
    abvRange: '37.5% – 57% ABV',
    servingTempRange: '4°C – 10°C (or chilled cocktails)',
    accentColor: '#2F473E',
    heroImage: '/images/london-dry-gin.jpg',
    overview:
      'Gin is a redistilled neutral agricultural spirit whose predominant flavor must derive from juniper berries (Juniperus communis). Think of gin as liquid botanical perfume: distillers layer piney juniper with coriander seed, angelica root (which fixes volatile aromas like a perfumer’s base note), citrus peels, and regional wild flora from Japanese yuzu to Mediterranean rosemary.',
    history:
      'Born from 16th-century Dutch "Genever" (medicinal malt wine flavored with juniper berries), gin crossed to England with William of Orange in 1688. The 19th-century invention of the column still allowed crisp, clean, unsweetened "London Dry" gin—which paired with quinine tonic water in British India to create the iconic Gin & Tonic.',
    rawMaterials:
      'Neutral grain, grape, or rice base spirit; juniper berries (mandatory backbone); classic triad of coriander seed, angelica root, and orris root; fresh or dried citrus peel; plus contemporary regional botanicals (sansho pepper, yuzu, hinoki, cardamom, sea buckthorn).',
    productionSteps: [
      { step: '01', title: 'Base Spirit Selection', detail: 'High-purity neutral spirit (96% ABV) from wheat, barley, rice, or grape provides a clean canvas and subtle textural weight.' },
      { step: '02', title: 'Maceration or Vapor Infusion', detail: 'Botanicals are either steeped directly in the pot still (bold, oily flavor) or suspended in a copper Carter-Head basket so hot spirit vapor gently extracts delicate florals.' },
      { step: '03', title: 'Redistillation', detail: 'Slow copper-pot redistillation captures volatile citrus top notes early, juniper and spice at the heart, and earthy roots near the tail.' },
      { step: '04', title: 'Resting & Cutting', detail: 'Distillates rest 2–6 weeks so essential oils marry smoothly before pure water lowers strength to 40–57% ABV.' },
    ],
    subStyles: [
      { name: 'London Dry Gin', origin: 'Global (legal method, not geography)', profile: 'Crisp, bone-dry, juniper-forward, bright lemon/orange zest, zero post-distillation flavors or sugar.', signature: 'All botanicals natural & redistilled' },
      { name: 'New Western / Craft Botanical', origin: 'Japan, Scotland, Australia, USA', profile: 'Expressive terroir botanicals (yuzu, green tea, sakura, eucalyptus, coastal kelp) sharing stage with juniper.', signature: 'Vapor infusion & micro-distilling' },
      { name: 'Plymouth & Old Tom Gin', origin: 'England', profile: 'Slightly softer, earthier, or gently sweetened ("Old Tom")—the historical bridge to 19th-century cocktails.', signature: 'Plush palate, ideal for Tom Collins & Martinez' },
      { name: 'Navy Strength Gin', origin: 'United Kingdom', profile: 'Explosive aromatic concentration at ≥57% ABV—historically strong enough that spilled gin still allowed gunpowder to ignite.', signature: '57%+ ABV, intense oil richness' },
      { name: 'Genever (Oude / Jonge)', origin: 'Netherlands & Belgium', profile: 'Malty, bready cereal heart (moutwijn) woven with piney juniper—the grandfather of modern gin.', signature: 'Contains pot-distilled malt wine' },
    ],
    labelDecoding: [
      { term: 'London Dry', meaning: 'A strict production standard (can be made anywhere): no artificial essences, no colorants, max 0.1g/L sugar.' },
      { term: 'Distilled Gin', meaning: 'Redistilled with natural botanicals, though natural botanical extracts or colors may be added afterward.' },
      { term: 'Compound Gin', meaning: 'Cold-blended essences added to neutral spirit without redistillation—usually simpler and less integrated.' },
      { term: 'Barrel-Rested / Cask Gin', meaning: 'Aged briefly in oak, chestnut, or sherry barrels for warm amber vanilla-spice notes.' },
    ],
    tastingMethod:
      'Taste craft gin neat at cool room temperature (14–16°C) in a small tulip glass first to inspect its true botanical architecture without ice numbing the aromatics. Then test with a splash of chilled neutral soda or dry tonic (1:2 ratio) to watch citrus and pine oils bloom via the "louche" effect.',
    storageScience:
      'Store upright in a dark, cool cabinet. Unlike aged whisky, gin’s delicate citrus terpenes and floral essential oils oxidize noticeably faster after opening—enjoy vibrant contemporary botanical gins within 12–18 months of opening. Freezing gin makes it silky for martinis, though extreme cold mutes delicate floral top notes.',
    mythsDebunked: [
      { myth: 'London Dry Gin must be produced in London.', reality: 'It is a protected method standard—exceptional London Dry gins are distilled in Kyoto, Germany, Spain, and California.' },
      { myth: 'Gin is just flavored vodka.', reality: 'True distilled gin transforms botanicals thermally through copper-pot redistillation, creating new aromatic esters impossible via cold flavoring.' },
    ],
    keyRegions: ['London & Scotland (UK)', 'Kyoto & Hiroshima (Japan)', 'Schiedam (Netherlands)', 'Black Forest (Germany)', 'Tasmania (Australia)'],
  },
  {
    id: 'vodka',
    familyId: 'distilled-grain',
    name: 'Vodka',
    zhName: '伏特加',
    tagline: 'Architectural purity, tactile viscosity, and subtle grain or grape terroir.',
    abvRange: '37.5% – 50% ABV',
    servingTempRange: '0°C – 8°C',
    accentColor: '#5B6770',
    heroImage: '/images/polish-rye-vodka.jpg',
    overview:
      'Far from "tasteless alcohol," world-class vodka is an exercise in texture, minerality, and agricultural precision. While rectified to high purity (≥95% ABV prior to dilution), the choice of raw material—spicy Polish Dankowskie rye, creamy potato, soft winter wheat, or French grapes—and water chemistry decisively shapes mouthfeel, sweetness, and finish.',
    history:
      'Originating in the "Vodka Belt" of Poland and Russia during the 14th–15th centuries (first written record in Poland in 1405 as "wódka"), vodka evolved from medicinal grain aqua vitae into a centerpiece of northern European hospitality—traditionally drunk chilled alongside salted fish, pickles, caviar, and dark rye bread.',
    rawMaterials:
      'Rye (crisp, peppery, lightly nutty), Winter Wheat (clean, softly sweet, silky), Potato (creamy, lush, earthy weight), Corn (round, smooth), or Grapes (floral, supple fruit lift), diluted with glacial, artesian, or limestone-filtered spring water.',
    productionSteps: [
      { step: '01', title: 'Mashing & Fermentation', detail: 'Starch from rye, wheat, or potatoes is broken into fermentable sugars and fermented into an 8–10% wash.' },
      { step: '02', title: 'Rectification Distillation', detail: 'Multi-plate column stills (sometimes finished in copper pots) strip harsh congeners while retaining subtle character molecules.' },
      { step: '03', title: 'Precision Filtration', detail: 'Select vodkas pass through birch charcoal, quartz sand, or limestone—over-filtering strips personality, while balanced filtration polishes texture.' },
      { step: '04', title: 'Water Marriage & Resting', detail: 'Since 60% of bottled vodka is water, mineral composition governs softness and crispness; resting allows water-ethanol hydrogen bonding to stabilize.' },
    ],
    subStyles: [
      { name: 'Polish Rye Vodka', origin: 'Poland (Geographical Indication)', profile: 'Crisp cracked black pepper, fresh rye bread crust, subtle almond sweetness, clean dry finish.', signature: '100% Dankowskie rye, creamy-spicy bite' },
      { name: 'Potato Vodka', origin: 'Poland & Northern Europe', profile: 'Ultra-creamy, velvety oiliness, subtle white mushroom and earthy sweetness—outstanding chilled neat.', signature: 'Rich viscosity, naturally gluten-free' },
      { name: 'Wheat & Grape Craft Vodka', origin: 'France, Sweden, Russia', profile: 'Silky, neutral-yet-round, faint citrus blossom, delicate vanilla cream, effortless martini backbone.', signature: 'Limestone or glacial spring water' },
    ],
    labelDecoding: [
      { term: 'Polska Wódka (GI)', meaning: 'Legally guaranteed to be made solely from Polish-grown grains or potatoes with all production steps inside Poland.' },
      { term: 'Single Estate', meaning: 'Crops harvested from one specific farm and soil type, spotlighting vintage and terroir nuance.' },
      { term: 'Distilled X Times', meaning: 'More distillations isn’t automatically better—excessive distillation strips desirable texture; raw ingredient and cut precision matter more.' },
    ],
    tastingMethod:
      'Evaluate serious craft vodka at 6–10°C (refrigerator-chilled, not freezer-burnt at -18°C, which numbs all subtle rye or grape aromas). Notice the silky weight coating the mid-palate, the absence of harsh acetone burn on the nose, and the clean mineral persistence.',
    storageScience:
      'Vodka is the most shelf-stable spirit category. Store upright away from direct sunlight; unopened it lasts indefinitely, and opened bottles maintain quality for 3–5+ years with minimal flavor shift.',
    mythsDebunked: [
      { myth: 'All vodkas taste identical.', reality: 'Blind tasting a Polish potato vodka beside a French grape vodka and a peppery rye vodka reveals dramatic differences in oiliness, spice, and sweetness.' },
      { myth: 'Vodka should always live in the freezer.', reality: 'Freezing hides flaws in cheap vodka, whereas fine single-estate vodka shines brightest cool (4–8°C) so its grain bouquet remains detectable.' },
    ],
    keyRegions: ['Mazovia & Greater Poland (Poland)', 'Cognac & Picardy (France)', 'Skåne (Sweden)', 'Baltic & Nordic Belt'],
  },
  {
    id: 'wine',
    familyId: 'fermented',
    name: 'Still Fine Wine',
    zhName: '靜態葡萄酒（紅、白、粉紅與橘酒）',
    tagline: 'Pure liquid geography—fermented grape juice expressing soil, vintage weather, and grape DNA.',
    abvRange: '7.5% – 15.5% ABV',
    servingTempRange: '6°C – 18°C (style-dependent)',
    accentColor: '#6D1D2C',
    heroImage: '/images/bordeaux-grand-cru.jpg',
    overview:
      'Wine is the world’s most nuanced agricultural time capsule. Made solely from fermented grape must (Vitis vinifera), its structure rests on five interlocking pillars: Acidity (freshness), Tannin (grip & aging spine in reds), Sweetness (residual sugar), Alcohol (body & warmth), and Aromatics (Primary fruit/floral, Secondary fermentation/oak, Tertiary bottle-age earth/truffle).',
    history:
      'Archaeological clay qvevri jars in Georgia confirm winemaking by 6000 BCE. Phoenicians, Greeks, and Romans spread viticulture across the Mediterranean and up the Rhine and Rhône rivers; medieval Cistercian monks mapped Burgundy’s micro-terroirs (climats) parcel by parcel, creating the modern appellation system.',
    rawMaterials:
      'Noble wine grapes (Cabernet Sauvignon, Pinot Noir, Merlot, Syrah, Nebbiolo, Chardonnay, Riesling, Sauvignon Blanc, Chenin Blanc), native or cultured yeast, and optional French, Slavonian, or American oak barrels for oxygen micro-maturation.',
    productionSteps: [
      { step: '01', title: 'Viticulture & Harvest', detail: 'Grapes ripen to balance sugar, acid, and phenolic skin maturity; cooler climates preserve taut acidity, warmer climates build lush ripe fruit.' },
      { step: '02', title: 'Crushing & Skin Contact', detail: 'White wines are pressed off skins immediately; red wines ferment WITH skins and seeds to extract color, tannins, and flavor; rosé uses brief hours of skin contact.' },
      { step: '03', title: 'Fermentation & Malolactic', detail: 'Yeast converts sugar into ethanol and CO₂. Optional malolactic conversion turns tart apple-like malic acid into creamy lactic acid.' },
      { step: '04', title: 'Elevage (Maturation)', detail: 'Resting in stainless steel (pure fruit), neutral concrete/amphora (mineral texture), or oak barriques (vanilla, clove, softened tannins). Champagne undergoes a second in-bottle fermentation on lees.' },
    ],
    subStyles: [
      { name: 'Structured Red (Bordeaux / Barolo / Napa)', origin: 'France, Italy, USA', profile: 'Blackcurrant, cedar, graphite, firm ripe tannins, built to evolve for 10–40 years.', signature: 'High tannin + oak maturation' },
      { name: 'Aromatic Silky Red (Burgundy Pinot Noir)', origin: 'France, Oregon, New Zealand', profile: 'Translucent ruby, wild strawberry, rose petal, forest floor, savory truffle complexity.', signature: 'Delicate skin, razor-sharp terroir mirror' },
      { name: 'Mineral White (Riesling / Chablis)', origin: 'Germany, France, Austria', profile: 'Electric citrus-lime acidity, wet slate, white peach, honeysuckle—extraordinary food versatility.', signature: 'Unoaked purity, high natural acidity' },
      { name: 'Traditional-Method Sparkling (Champagne)', origin: 'Champagne, Franciacorta, Cava', profile: 'Fine chalky mousse, brioche, toasted almond, green apple, razor-bright mineral finish.', signature: 'Secondary fermentation in bottle on yeast lees' },
    ],
    labelDecoding: [
      { term: 'AOC / AOP / DOCG', meaning: 'Strict geographical origin laws regulating permitted grapes, yields, harvest timing, and aging.' },
      { term: 'Grand Cru / Premier Cru', meaning: 'Top-tier classified vineyard sites (Burgundy/Champagne) or historic estate classifications (Bordeaux).' },
      { term: 'Brut / Extra Brut / Brut Nature', meaning: 'Sparkling sweetness levels: Brut Nature (<3g/L bone dry), Extra Brut (<6g/L), Brut (<12g/L classic dry).' },
      { term: 'Kabinett / Spätlese / Auslese', meaning: 'German Prädikat ripeness levels at harvest—from light, crisp Kabinett to intensely honeyed Auslese.' },
      { term: 'Blanc de Blancs', meaning: 'White sparkling wine made 100% from white grapes (in Champagne, 100% Chardonnay—chalky, citrus, age-worthy).' },
    ],
    tastingMethod:
      'Follow the WSET 5-Step Protocol: Sight (tilt at 45° over white paper—garnet rims reveal age), Swirl (volatilize esters), Nose (identify primary fruit, secondary oak/yeast, tertiary earth/leather), Palate (assess acid via salivation, tannin via gum grip, body, and flavor layers), and Finish (count seconds of lingering harmony).',
    storageScience:
      'Cork-sealed wine MUST lie HORIZONTALLY so liquid keeps the cork moist and airtight (screwcaps can stand upright). Ideal cellar: 12–14°C, 65–75% humidity, zero vibration, zero UV light. Most wines are made to drink within 1–3 years; only high-acid, high-tannin, or sweet wines age for decades. Once opened, recork and refrigerate: whites/sparkling (with stopper) last 2–3 days, reds 3–5 days.',
    mythsDebunked: [
      { myth: 'Red wine should be served at "room temperature."', reality: 'That rule came from 18th-century unheated French stone châteaux (16°C)—modern 23°C rooms make red wine taste flabby and alcoholic. Chill reds 20 minutes before serving!' },
      { myth: 'Screwcaps mean cheap wine.', reality: 'Screwcaps eliminate cork taint (TCA) and preserve razor-sharp aromatic freshness for elite Rieslings, New Zealand Sauvignon Blancs, and even age-worthy Australian reds.' },
    ],
    keyRegions: ['Bordeaux, Burgundy & Champagne (France)', 'Piedmont & Tuscany (Italy)', 'Mosel & Rheingau (Germany)', 'Rioja (Spain)', 'Napa Valley & Oregon (USA)'],
  },
  {
    id: 'beer-cider',
    familyId: 'fermented',
    name: 'Craft Beer & Monastic Ales',
    zhName: '精釀啤酒與修道院艾爾',
    tagline: 'From crisp Bohemian pilsners and monastic Belgian ales to orchard-driven wild ciders.',
    abvRange: '3.5% – 12% ABV',
    servingTempRange: '4°C – 13°C',
    accentColor: '#B87A24',
    heroImage: '/images/belgian-trappist.jpg',
    overview:
      'Beer is humanity’s oldest social brew, crafted from four elemental pillars: malted grain (body, sweetness, color), hops (bitterness, citrus/pine aroma, preservation), water chemistry (soft Plzeň water vs mineral Burton water), and yeast (clean lagers vs fruity-spicy ales vs wild Brettanomyces). Craft cider mirrors fine wine—fermenting bittersweet orchard apples into crisp, tannic, food-loving elegance.',
    history:
      'Sumerians brewed barley beer by 4000 BCE (hymned to goddess Ninkasi). Medieval European monasteries refined hopped preservation and Trappist brewing; in 1842 Josef Groll brewed the first crystal-clear golden Pilsner in Plzeň, forever transforming global brewing.',
    rawMaterials:
      'Malted barley, wheat, oats, or rye; noble European or aromatic New World hops; bottom-fermenting Lager yeast, top-fermenting Ale yeast, or spontaneous wild microflora; for Cider, high-tannin bittersweet and sharp heritage cider apples (not sweet supermarket eating apples).',
    productionSteps: [
      { step: '01', title: 'Mashing & Lautering', detail: 'Crushed malts steep in temperature-controlled water to extract fermentable sugars and dextrins into sweet wort.' },
      { step: '02', title: 'Boiling & Hopping', detail: 'Early hops add clean bitterness (alpha acids / IBU); late whirlpool and dry-hopping add volatile citrus, floral, and herbal aromatics.' },
      { step: '03', title: 'Fermentation', detail: 'Lagers ferment cold (7–12°C) and crisp; Ales ferment warm (18–24°C) generating banana, clove, or stone-fruit esters; Lambics ferment spontaneously via ambient air.' },
      { step: '04', title: 'Conditioning / Lagering', detail: 'Cold lagering polishes clarity, while Belgian bottle-conditioning adds fine natural champagne-like effervescence and aging potential.' },
    ],
    subStyles: [
      { name: 'Belgian Trappist / Abbey Quadrupel', origin: 'Belgium (Authentic Trappist monasteries)', profile: 'Dark figs, caramelized candi sugar, clove spice, velvety alcohol warmth, cellar-ageable for 5–15 years.', signature: 'Bottle-conditioned, expressive Belgian yeast' },
      { name: 'Czech / German Pilsner', origin: 'Czech Republic & Germany', profile: 'Crackery bready malt, spicy-floral Saaz noble hops, brisk refreshing bitterness, snappy clean finish.', signature: 'Decoction mashing & cold lagering' },
      { name: 'IPA (West Coast & Hazy)', origin: 'USA / UK heritage', profile: 'Grapefruit pith, pine resin, tropical mango/passionfruit hop oils balanced by firm malt.', signature: 'Heavy late & dry hopping' },
      { name: 'Artisanal Normandy / Basque Cidre', origin: 'France, Spain, UK', profile: 'Orchard baked apple, rustic farmhouse tannin, crisp dry acidity, gentle natural sparkle.', signature: '100% pressed cider apples, slow keeving' },
    ],
    labelDecoding: [
      { term: 'IBU (International Bitterness Units)', meaning: 'Measures hop iso-alpha-acid bitterness (10 = mild wheat beer, 35 = classic pilsner, 65+ = assertive IPA).' },
      { term: 'Authentic Trappist Product (ATP)', meaning: 'Brewed strictly inside a Trappist monastery under monk supervision, with profits funding monastic life and charity.' },
      { term: 'Brut / Demi-Sec (Cider)', meaning: 'Brut (<28g/L residual sugar, crisp & dry) vs Demi-Sec (semi-dry, orchard-fruity).' },
      { term: 'Bottle-Conditioned / Sur Lie', meaning: 'Live yeast remains in the bottle for natural secondary carbonation—pour gently leaving sediment behind.' },
    ],
    tastingMethod:
      'Pour into style-matched glassware (tall Pilsner flute for lagers, wide goblet/chalice for Trappist ales) to build a 2–3 cm foam crown—foam traps hop aromatics and softens carbonation on the stomach. Never freeze your glass; icy frosted glasses ruin head retention and mute aroma.',
    storageScience:
      'Store beer and cider UPRIGHT in a dark refrigerator (4–10°C). Hop-forward IPAs and crisp Pilsners are perishable—drink as fresh as possible (within 60–90 days of packaging). High-ABV (8%+) Belgian Quadrupels, Imperial Stouts, and Barleywines can be cellared at 12–14°C for years, developing sherry and dried-fruit complexity. Avoid green/clear glass sunlight exposure ("lightstruck" skunky aroma).',
    mythsDebunked: [
      { myth: 'Dark beers are always heavy and high in alcohol.', reality: 'Irish Dry Stout (like classic stout) is only ~4.2% ABV and lighter in calories than many golden lagers—color comes solely from a small touch of roasted barley.' },
      { myth: 'Ice-cold (0°C) is best for every beer.', reality: 'Near-freezing temperature dulls taste buds; Belgian Trappist ales and Imperial Stouts unlock rich fig, cocoa, and spice layers at 10–13°C.' },
    ],
    keyRegions: ['Flanders & Wallonia (Belgium)', 'Bohemia (Czech Republic)', 'Bavaria (Germany)', 'Normandy & Brittany (France)', 'Pacific Northwest (USA)'],
  },
  {
    id: 'sake-shochu',
    familyId: 'fermented',
    name: 'Japanese Sake',
    zhName: '日本清酒',
    tagline: 'East Asian mastery of Koji fermentation—delicate rice umami, crisp aromatic clarity, and artisanal distillation.',
    abvRange: '14% – 45% ABV',
    servingTempRange: '5°C – 50°C (style-dependent)',
    accentColor: '#3B5266',
    heroImage: '/images/junmai-daiginjo.jpg',
    overview:
      'Japanese Sake (Nihonshu) achieves the highest natural fermentation alcohol strength in the world (up to 20% ABV) through "Multiple Parallel Fermentation," where Koji mold converts rice starch to sugar at the exact same moment yeast ferments sugar into alcohol. Meanwhile, Honkaku Shochu (Japan) and traditional distilled Soju (Korea) are single-distilled terroir spirits bursting with sweet potato, barley, or rice character.',
    history:
      'Rice brewing dates back over 2,000 years to Japan’s Yayoi period; by the Edo era, Nada and Fushimi breweries mastered winter cold-brewing (Kanzukuri). Distillation arrived via Ryukyu (Okinawa Awamori) and Goryeo-era Korea (Andong Soju) in the 13th–15th centuries, creating revered regional distillation lineages.',
    rawMaterials:
      'Specialized large-grained Sake rice (Yamada Nishiki, Gohyakumangoku, Omachi), Aspergillus oryzae (Koji mold), pristine soft or medium-hard mountain water, and brewer’s yeast. For Shochu/Soju: Kogane Sengan sweet potatoes, two-row barley, rice, buckwheat, or brown sugar fermented with Black, White, or Yellow Koji.',
    productionSteps: [
      { step: '01', title: 'Rice Polishing (Seimaibuai)', detail: 'Outer rice bran (fats and proteins that cause off-flavors) is milled away for up to 72 hours, exposing the pure starchy core (Shinpaku).' },
      { step: '02', title: 'Koji Propagation', detail: 'Steamed rice is dusted with Koji spores in a humid cedar room for 48 hours to generate starch-breaking enzymes.' },
      { step: '03', title: 'Multiple Parallel Fermentation', detail: 'In open tanks, Koji saccharifies starch while yeast simultaneously ferments sugars over 20–35 cold winter days (creating pear/melon Ginjo esters).' },
      { step: '04', title: 'Pressing or Single Distillation', detail: 'Sake is gently pressed, filtered, and pasteurized (or left raw as Nama). Shochu & traditional Soju undergo single pot distillation (atmospheric for rich earthiness, vacuum for floral lightness).' },
    ],
    subStyles: [
      { name: 'Junmai Daiginjo (純米大吟釀)', origin: 'Japan (Hyogo, Kyoto, Niigata, Yamagata)', profile: 'Rice polished to ≤50% remaining; crystalline melon, white peach, jasmine nose, silky weightless palate.', signature: 'No added alcohol, ultra-polished rice' },
      { name: 'Kimoto / Yamahai Junmai (生酛・山廢)', origin: 'Japan', profile: 'Savory lactic umami, toasted mushroom, nutty richness—sublime warmed (Nurukan 40–45°C).', signature: 'Natural wild lactic acid starter' },
      { name: 'Honkaku Imo Shochu (本格芋燒酎)', origin: 'Kagoshima & Miyazaki, Japan', profile: '25% ABV single-distilled sweet potato spirit; roasted chestnut, citrus blossom, earthy umami, zero sugar.', signature: 'Black/White Koji, single pot still' },
      { name: 'Traditional Andong Soju (安東燒酒)', origin: 'Andong, South Korea', profile: '45% ABV heritage rice distillate; steamed sweet rice aroma, crisp pear-blossom lift, warm fiery silkiness.', signature: 'Nuruk fermentation + earthenware distillation' },
    ],
    labelDecoding: [
      { term: 'Seimaibuai (精米步合, e.g. 35%)', meaning: 'Percentage of the rice grain REMAINING after polishing—35% means 65% of the outer grain was milled away for extreme purity.' },
      { term: 'Junmai (純米)', meaning: 'Pure rice, water, koji, and yeast—zero added brewer’s alcohol.' },
      { term: 'Namazake (生酒)', meaning: 'Unpasteurized raw sake—vibrant, lively, fresh-fruit aromatics; MUST stay refrigerated.' },
      { term: 'SMV / Nihonshudo (日本酒度)', meaning: 'Sake Meter Value: negative numbers (-5) lean richer/sweeter; positive numbers (+5 to +10) lean crisper/drier.' },
      { term: 'Honkaku (本格) Shochu', meaning: 'Authentic single-distilled terroir shochu (distinct from industrial continuous-distilled neutral shochu).' },
    ],
    tastingMethod:
      'Serve aromatic Junmai Daiginjo chilled (8–12°C) in a stemmed white-wine glass to concentrate delicate melon/floral esters! Serve savory, earthy Junmai or Kimoto warmed gently in a water bath to 40–45°C (Nurukan) in ceramic ochoko to unlock umami. Enjoy Imo Shochu with warm water (Oyuwari, 6:4 — water first!) or over a large carved ice rock.',
    storageScience:
      'Sake is UV-light sensitive and fragile: store upright in the dark, ideally refrigerated (0–5°C for Ginjo/Nama; cool 10–15°C for sturdy Junmai). Consume within 6–12 months of bottling date (printed on label) and within 5–10 days once opened. Distilled Shochu and Soju (25–45% ABV) are shelf-stable upright in dark cabinets for years.',
    mythsDebunked: [
      { myth: 'All sake should be served steaming hot.', reality: 'High heat destroys the delicate volatile fruit esters of Ginjo and Daiginjo sakes; warm only earthy, umami-rich Junmai/Honjozo styles to 40–45°C, never boiling.' },
      { myth: 'Sake is a distilled spirit like vodka.', reality: 'Sake is a naturally fermented brewed beverage (14–17% ABV), closer in strength and delicate perishability to fine white wine.' },
    ],
    keyRegions: ['Hyogo & Kyoto (Japan)', 'Niigata & Yamagata (Japan)', 'Kagoshima & Kumamoto (Japan)', 'Andong & Jeonju (South Korea)'],
  },
];
