import type { CategoryKnowledge } from '../types/alcohol';

export const CATEGORIES_PART_2: CategoryKnowledge[] = [
  {
    id: 'baijiu',
    familyId: 'terroir-spirits',
    name: 'Baijiu & Chinese Heritage',
    zhName: '中國白酒與黃酒',
    tagline: 'The world’s most consumed spirit—solid-state fermentation yielding astonishing savory, floral, and umami complexity.',
    abvRange: '14% – 60% ABV',
    servingTempRange: '18°C – 25°C (Baijiu) / 15°C – 42°C (Huangjiu)',
    accentColor: '#8C2D23',
    heroImage: '/images/jiangxiang-baijiu.jpg',
    overview:
      'Chinese Baijiu is technologically unique in the spirits world: instead of fermenting liquid wash with single-strain yeast, distillers ferment steamed sorghum and wheat in solid-state mud pits or stone cellars using "Qu" (brick cakes of wild molds, yeasts, and bacteria). This builds over 1,000 volatile aroma compounds—from fermented soy and dried truffle to tropical pineapple and osmanthus. Its ancient fermented sibling, Shaoxing Huangjiu, rivals aged Oloroso Sherry in amber umami complexity.',
    history:
      'Fermented grain wine (Huangjiu) thrived over 4,000 years ago during the Xia and Shang dynasties. Solid-state distillation crystallized during the Song and Yuan dynasties, evolving into China’s 12 officially classified Baijiu aroma archetypes centered around Guizhou, Sichuan, Shanxi, and Jiangsu.',
    rawMaterials:
      'Red-tasseled glutinous sorghum (Hongyingzi), wheat, barley, peas, corn, and rice husks (for aeration during steaming); multi-microbe Qu fermentation starters (Daqu, Xiaoqu); for Huangjiu, glutinous rice, wheat Qu, and mineral-rich Jianhu Lake water.',
    productionSteps: [
      { step: '01', title: 'Qu Brick Cultivation', detail: 'Crushed wheat and barley are pressed into bricks and incubated in microbial rooms (up to 60°C for Sauce-Aroma Daqu), cultivating complex wild flora.' },
      { step: '02', title: 'Solid-State Pit Fermentation', detail: 'Steamed sorghum mixed with Qu ferments inside living centuries-old earthen mud pits (Strong Aroma) or stone cellars (Sauce Aroma) across multiple cycles.' },
      { step: '03', title: 'Zeng Steam Distillation', detail: 'Rather than boiling liquid, steam rises through layered solid fermented grain inside a traditional cylindrical Zeng pot still, concentrating intensely aromatic distillate.' },
      { step: '04', title: 'Terracotta Jar Aging & Blending', detail: 'Spirits breathe inside breathable earthenware jars (Taotan) for 3–15+ years to mellow sulfur and weave dozens of base vintages into harmony.' },
    ],
    subStyles: [
      { name: 'Sauce Aroma (醬香型 · Jiangxiang)', origin: 'Chishui River Valley, Guizhou', profile: 'Savory fermented soy glaze, roasted sesame, dried fig, dark cocoa, warm umami lingering in an empty glass for hours.', signature: '12987 cycle: 1 yr, 2 grain loads, 9 steams, 8 ferments, 7 draws' },
      { name: 'Strong Aroma (濃香型 · Nongxiang)', origin: 'Sichuan & Jiangsu', profile: 'Explosive ripe pineapple, overripe banana, star anise, sweet floral ester richness, velvety palate.', signature: 'Living century-old earthen fermentation pits' },
      { name: 'Light Aroma (清香型 · Qingxiang)', origin: 'Shanxi & Taiwan (Gaoliang)', profile: 'Crisp green apple, white flower, clean sorghum sweetness, dry bracing mineral finish.', signature: 'Fermented in buried ceramic jars (no mud pit)' },
      { name: 'Shaoxing Huangjiu (紹興黃酒)', origin: 'Shaoxing, Zhejiang', profile: '15–17% ABV fermented aged rice wine; toasted hazelnut, caramel, dried orange peel, savory bouillon umami.', signature: 'Aged 5–30 years in sealed clay jars' },
    ],
    labelDecoding: [
      { term: '純糧固態發酵 (Solid-State Grain)', meaning: 'Gold standard: 100% traditional solid-state grain fermentation with zero industrial neutral alcohol or flavor additives.' },
      { term: 'GB/T 26760 / 10781', meaning: 'Chinese National Standard codes guaranteeing authentic Sauce-Aroma (26760), Strong-Aroma (10781.1), or Light-Aroma (10781.2) solid-state craft.' },
      { term: '原漿 / 坤沙 (Kunsha)', meaning: 'Whole-grain first-tier Sauce-Aroma process using intact resilient red sorghum through all 7 distillation extractions.' },
      { term: '花雕 / 女兒紅 (Huadiao)', meaning: 'Long-aged dry-to-semi-dry Shaoxing Huangjiu historically laid down at a child’s birth and unsealed for weddings.' },
    ],
    tastingMethod:
      'Pour 15 ml of fine Baijiu into a small stemmed tulip glass (never gulp fine 53% ABV Sauce-Aroma in one shot!). Pause to smell the layered nose, take a tiny 2 ml first sip ("min" 抿) to coat the tongue, exhale gently through the nose to experience the retronasal explosion, and smell the empty glass 15 minutes later ("空杯留香") to judge craftsmanship.',
    storageScience:
      'High-proof (50–55% ABV) solid-state Baijiu—especially Sauce-Aroma—actually IMPROVES slightly in sealed porcelain bottles over decades as esters softly round out. Store upright at stable 15–22°C, dark, moderate humidity; seal caps tightly with parafilm for long-term collecting. Opened Huangjiu (15% ABV) oxidizes slowly like Madeira/Sherry—keep cool and enjoy within 3–6 weeks.',
    mythsDebunked: [
      { myth: 'Baijiu is meant only for burning "Ganbei" shots.', reality: 'Artisanal 53% Sauce-Aroma and aged Strong-Aroma Baijiu have higher aromatic compound density than single malt Scotch and reward slow, tiny contemplative sips alongside cuisine.' },
      { myth: 'Yellow wine (Huangjiu) is only for cooking.', reality: 'Cheap salted supermarket cooking wine is completely unrelated to 15-year authentic Shaoxing Huadiao, a revered fine table wine paired with hairy crab and Shanghainese banquets.' },
    ],
    keyRegions: ['Maotai Town / Chishui River (Guizhou)', 'Luzhou & Yibin (Sichuan)', 'Fenyang (Shanxi)', 'Shaoxing (Zhejiang)', 'Kinmen (Taiwan)'],
  },
  {
    id: 'agave',
    familyId: 'terroir-spirits',
    name: 'Agave Spirits (Tequila & Mezcal)',
    zhName: '龍舌蘭烈酒（特基拉與梅茲卡爾）',
    tagline: 'Slow-grown desert succulents roasted over volcanic stone—liquid Mexican sun, earth, and smoke.',
    abvRange: '38% – 55% ABV',
    servingTempRange: '18°C – 22°C',
    accentColor: '#4A6B53',
    heroImage: '/images/oaxaca-espadin-mezcal.jpg',
    overview:
      'Agave is neither a cactus nor a grain—it is a slow-maturing desert succulent requiring 7 to 25 years to store complex inulin sugars in its massive heart ("piña"). Tequila is a geographically protected subset of Mezcal made exclusively from Blue Weber agave in Jalisco and neighboring municipalities, whereas artisanal Mezcal spans 30+ wild and cultivated agave species across Oaxaca and beyond, roasted in earthen wood-fired pits.',
    history:
      'Mesoamerican cultures fermented agave sap into sacred "pulque" for millennia. In the 16th century, Spanish and Filipino-influenced stills fused with indigenous pit-roasting knowledge in Jalisco and Oaxaca, birthing Vino de Mezcal and eventually world-famous Tequila.',
    rawMaterials:
      'Blue Weber Agave (Agave tequilana) for Tequila; Espadín, Tobalá, Tepeztate, Madrecuixe, and Cenizo agaves for Mezcal; wild ambient yeast; volcanic spring water; oak or mesquite firewood for mezcal roasting pits.',
    productionSteps: [
      { step: '01', title: 'Jima (Harvest)', detail: 'Jimadores hand-trim spiky leaves using a sharp coa blade to reveal the 40–90 kg sugar-rich piña after 7–15+ years of growth.' },
      { step: '02', title: 'Cooking / Pit Roasting', detail: 'Tequila piñas are steamed cleanly in brick hornos (preserving bright green/citrus purity); Mezcal piñas are buried in conical stone-lined fire pits for 3–5 days, infusing savory woodsmoke.' },
      { step: '03', title: 'Crushing & Wild Fermentation', detail: 'Stone Tahona wheels crush roasted fibers; open wooden vats ferment the sweet juice AND fibrous bagasse with wild airborne yeast.' },
      { step: '04', title: 'Distillation & Optional Aging', detail: 'Double distilled in copper pot stills (or clay pots for ancestral Mezcal). Unaged Blanco/Joven shows purest terroir; Reposado/Añejo add oak spice.' },
    ],
    subStyles: [
      { name: 'Blanco / Plata Tequila (100% Agave)', origin: 'Jalisco (Highlands vs Valley)', profile: 'Highlands (Los Altos): sweet citrus, white pepper, floral fruit. Valley (Tequila): herbaceous, earthy, cracked black pepper.', signature: 'Unaged (0–2 months), pure agave soul' },
      { name: 'Reposado & Añejo Tequila', origin: 'Jalisco, Mexico', profile: 'Reposado (2–12 mo oak): toasted vanilla meets lively agave. Añejo (1–3 yrs): caramel, roasted cacao, baking spice.', signature: 'Rested in ex-Bourbon or French oak' },
      { name: 'Artisanal Espadín Mezcal', origin: 'Oaxaca, Mexico', profile: 'Balanced campfire smoke, roasted pineapple, wet river stone, green chili, citrus zest, crisp saline finish.', signature: 'Pit-roasted, Tahona crushed, copper pot' },
      { name: 'Wild-Agave & Ancestral Mezcal', origin: 'Oaxaca, Durango, Michoacán', profile: 'Rare wild Tobalá or Tepeztate distilled in clay pots: floral, cheesy-savory minerality, eucalyptus, profound complexity.', signature: 'Clay pot distillation, tiny micro-batches' },
    ],
    labelDecoding: [
      { term: '100% de Agave', meaning: 'CRITICAL for Tequila—without this, up to 49% can be cheap cane sugar spirit ("Mixto"), causing harshness.' },
      { term: 'NOM (4-digit number)', meaning: 'Norma Oficial Mexicana distillery ID—identifies the exact distillery that crafted the bottle, essential for verifying additive-free craft.' },
      { term: 'Additive-Free (Sin Aditivos)', meaning: 'No glycerin, caramel coloring, oak extract, or sugar syrup—pure cooked agave flavor.' },
      { term: 'Joven / Artisanal / Ancestral (Mezcal)', meaning: 'Artisanal allows copper stills & tahona; Ancestral strictly mandates clay pots and hand-mashing with mallets.' },
    ],
    tastingMethod:
      'Always sip 100% agave Tequila and Mezcal neat at room temperature—never mask great agave with salt and lime shots! In Oaxaca, sip Mezcal slowly from a shallow clay copita ("a besitos" — in little kisses) accompanied by fresh orange slices dusted with toasted worm-salt (sal de gusano) or dark chocolate.',
    storageScience:
      'Store upright away from heat and sunlight. Unopened bottles last indefinitely. Opened bottles remain crisp and bright for 1–2 years; high-proof Mezcal (45–50% ABV) often opens up beautifully after 2–3 weeks of air in the bottle, softening initial smoke into sweeter roasted fruit.',
    mythsDebunked: [
      { myth: 'Real Tequila has a worm inside the bottle.', reality: 'The worm (gusano) is strictly a 1950s marketing gimmick never permitted in Tequila and avoided by serious artisanal Mezcal maestros.' },
      { myth: 'All Mezcal tastes like aggressive liquid smoke.', reality: 'Great Mezcal uses smoke merely as seasoning—supporting bright tropical fruit, wild herbs, citrus, and saline minerality.' },
    ],
    keyRegions: ['Los Altos & Tequila Valley (Jalisco)', 'Santiago Matatlán & Miahuatlán (Oaxaca)', 'Durango & Michoacán (Mexico)'],
  },
  {
    id: 'rum',
    familyId: 'terroir-spirits',
    name: 'Rum & Sugarcane Spirits',
    zhName: '蘭姆酒與甘蔗烈酒',
    tagline: 'From fresh-pressed volcanic cane juice to tropically aged mahogany molasses elixirs.',
    abvRange: '40% – 63% ABV',
    servingTempRange: '18°C – 22°C',
    accentColor: '#9A5424',
    heroImage: '/images/barbados-aged-rum.jpg',
    overview:
      'Rum is the most stylistically diverse spirit category on Earth because it lacks a single rigid global definition. Divided broadly between molasses-based rums (Spanish light column styles, English rich pot-still Barbados/Jamaican styles) and fresh sugarcane-juice spirits (French AOC Rhum Agricole and Brazilian Cachaça), tropical heat accelerates cask aging up to three times faster than in Scotland.',
    history:
      'Born on 17th-century Caribbean sugar plantations (with Barbados home to the world’s oldest operating rum distillery since 1703), rum became the currency of maritime trade and the British Royal Navy’s daily "tot" ration until Black Tot Day in 1970.',
    rawMaterials:
      'Sugarcane molasses (rich dark syrup leftover from sugar refining), freshly crushed sugarcane juice (vesou, for Rhum Agricole & Cachaça), cane honey, wild/cultured yeast, and ex-Bourbon, Cognac, or Sherry casks.',
    productionSteps: [
      { step: '01', title: 'Cane Extraction', detail: 'Molasses is diluted with water, or harvested cane stalks are crushed within 24 hours to extract grassy fresh cane juice.' },
      { step: '02', title: 'Fermentation', detail: 'Short 24–48h ferments yield clean, light rums; extended 1–3 week wild "dunder" ferments (Jamaica) produce explosive overripe banana/pineapple esters ("funk").' },
      { step: '03', title: 'Pot & Column Distillation', detail: 'Heavy copper pot stills capture oily, savory complexity; column stills create light, bright elegance; Barbados masters blend both.' },
      { step: '04', title: 'Tropical vs Continental Aging', detail: 'Tropical Caribbean heat drives 6–10% annual evaporation, concentrating spice and oak far faster than cool European warehouse aging.' },
    ],
    subStyles: [
      { name: 'Barbados / English-Style Aged Rum', origin: 'Barbados, Guyana, Trinidad', profile: 'Balanced toasted coconut, vanilla bean, dried apricot, warm baking spice, structured dry oak finish.', signature: 'Pot + column blend, zero added sugar (authentic houses)' },
      { name: 'Jamaican High-Ester Rum', origin: 'Jamaica', profile: 'Exuberant flambéed banana, overripe pineapple, clove, industrial olive-brine "hogo" complexity.', signature: 'Long wild fermentation + double retort pot stills' },
      { name: 'Martinique Rhum Agricole (AOC)', origin: 'Martinique (French Caribbean)', profile: 'Fresh cut grass, green sugarcane, white pepper, volcanic earth, evolving in French oak into cigar-box elegance.', signature: '100% fresh cane juice, strict French AOC rules' },
      { name: 'Brazilian Cachaça', origin: 'Brazil', profile: 'Vibrant grassy cane brightness, tropical citrus, often aged in native Brazilian woods (Amburana, Balsamo) imparting cinnamon & clove.', signature: 'Fresh cane juice, native tropical timber aging' },
    ],
    labelDecoding: [
      { term: 'AOC Martinique', meaning: 'The strictest rum appellation in the world: fresh cane juice only, Creole column still, strict yield limits, zero added sugar.' },
      { term: 'Solera "23" (Caveat!)', meaning: 'In many Latin rums, a Solera number refers to the OLDEST drop in a fractional blend—not a true minimum age statement like Scotch or Barbados rum.' },
      { term: 'Dosage / No Added Sugar', meaning: 'Some commercial rums add 10–40g/L sugar after aging; true artisanal houses (Barbados, Jamaica, AOC Agricole) bottle dry and transparent.' },
      { term: 'Overproof', meaning: 'Bottled above 50% ABV (commonly 57–63% ABV), delivering thrilling ester concentration.' },
    ],
    tastingMethod:
      'Sip aged Barbados, Demerara, or Vieux Agricole neat in a tulip snifter at 18–21°C just like fine Cognac or single malt whisky. Let it breathe 5 minutes in the glass to dissipate initial ethanol and let tropical fruit, coconut, and tobacco aromatics rise.',
    storageScience:
      'Store upright out of sunlight at room temperature. Dry aged rums hold peak profile for 1–3 years after opening; unaged Agricole blanc keeps fresh grassy vibrancy best within 12–18 months of opening.',
    mythsDebunked: [
      { myth: 'All rum is sweet because it comes from sugarcane.', reality: 'Distillation leaves 100% of sugar behind—pure unadulterated rum is completely dry (0g sugar)! Any sweetness is either barrel vanillin illusion or post-distillation added sugar.' },
      { myth: 'Dark rum is always older than white rum.', reality: 'Many inexpensive "dark" rums are young spirits darkened with heavy caramel coloring, while crystal-clear white rums can be charcoal-filtered after 3 years in oak.' },
    ],
    keyRegions: ['Barbados & Jamaica', 'Martinique & Guadeloupe', 'Guyana (Demerara)', 'Cuba & Puerto Rico', 'Minas Gerais (Brazil)'],
  },
  {
    id: 'brandy',
    familyId: 'terroir-spirits',
    name: 'Brandy & Eau-de-Vie',
    zhName: '白蘭地與生命之水',
    tagline: 'Distilled fruit wines elevated through French oak into satin-smooth rancio, orchard, and floral luxury.',
    abvRange: '40% – 50% ABV',
    servingTempRange: '18°C – 22°C',
    accentColor: '#8B4A1E',
    heroImage: '/images/cognac-xo.jpg',
    overview:
      'Brandy ("brandewijn" — burnt wine) encompasses any spirit distilled from fermented fruit—most famously grape wine (Cognac, Armagnac, Brandy de Jerez, Pisco), apple & pear cider (Normandy Calvados), and grape pomace (Italian Grappa). Because fruit contains far higher aromatic ester complexity than grain, fine aged brandy achieves an unmatched velvety, floral, dried-fruit elegance known in French as "rancio."',
    history:
      'Dutch maritime merchants in the 16th century distilled acidic Charente white wines to survive long sea voyages and save cargo tax. When delayed shipments sat in Limousin oak barrels, sailors discovered the clear eau-de-vie had transformed into amber liquid silk—founding the Cognac trade.',
    rawMaterials:
      'High-acid, low-alcohol white grapes (Ugni Blanc, Folle Blanche, Colombard in Cognac/Armagnac; aromatic Muscat/Quebranta in Pisco), over 200 heirloom bittersweet/tart Normandy cider apples & pears (Calvados), or fresh grape skins (Grappa).',
    productionSteps: [
      { step: '01', title: 'Base Fruit Wine', detail: 'Thin, fiercely tart, unsulfured white wine (8–9% ABV) or dry apple cider is fermented specifically to concentrate bright fruit acids.' },
      { step: '02', title: 'Alembic Distillation', detail: 'Cognac mandates double copper Charentais pot distillation over open flame; Armagnac uses single-pass continuous column stills for fuller, rustically robust character.' },
      { step: '03', title: 'French Oak Aging', detail: 'Wide-grained Limousin and tight-grained Tronçais French oak slowly impart vanilla, clove, cedar, and oxidative dried-fig/walnut "rancio" over decades.' },
      { step: '04', title: 'Master Blending (Assemblage)', detail: 'Cellar masters marry dozens to hundreds of eaux-de-vie from multiple vintages and vineyard crus (e.g., Grande & Petite Champagne) for seamless balance.' },
    ],
    subStyles: [
      { name: 'Cognac (VS / VSOP / XO / Hors d’Âge)', origin: 'Cognac AOC, France', profile: 'Jasmine, candied apricot, saffron, dark chocolate, leather, silky opulent rancio finish.', signature: 'Double Charentais pot still, Ugni Blanc' },
      { name: 'Bas-Armagnac', origin: 'Gascony, France', profile: 'Rustic, bolder, spiced prune, roasted hazelnut, dark caramel—frequently bottled as single-vintage expressions.', signature: 'Single distillation, Gascon black oak' },
      { name: 'Calvados Pays d’Auge', origin: 'Normandy, France', profile: 'Fresh crisp baked apple tart evolving with age into tarte Tatin, cinnamon, cider-blossom, and polished oak.', signature: 'Double pot-distilled cider apples' },
      { name: 'Peruvian Pisco & Italian Grappa', origin: 'Peru / Chile & Northern Italy', profile: 'Crystal-clear unaged grape aromatics—lychee, orange blossom, raisin, crisp white pepper.', signature: 'Unaged or lightly rested aromatic purity' },
    ],
    labelDecoding: [
      { term: 'VS (Very Special)', meaning: 'Youngest eau-de-vie in the Cognac blend is aged at least 2 years in oak.' },
      { term: 'VSOP (Very Superior Old Pale)', meaning: 'Youngest eau-de-vie is aged at least 4 years in oak.' },
      { term: 'XO (Extra Old)', meaning: 'Youngest eau-de-vie is aged at least 10 years in oak (often containing 20–35 year reserves).' },
      { term: 'Grande Champagne / Fine Champagne', meaning: 'Refers to chalky top-cru soil in Cognac (nothing to do with sparkling Champagne)—yields the longest-aging floral spirits.' },
      { term: 'Rancio Charentais', meaning: 'The prized complex aroma of aged Cognac (15+ years): walnut oil, saffron, curry leaf, mushroom, beeswax, and dried fig.' },
    ],
    tastingMethod:
      'Skip huge oversized balloon snifters—they trap harsh alcohol vapor! Pour 25 ml into a slender stemmed tulip glass at 20°C. Nose gently from the rim first (delicate floral top notes), then dip closer for oak and dried-fruit heart notes. Let warm naturally in your hand only briefly.',
    storageScience:
      'Store strictly UPRIGHT away from heat and light. Brandy stops aging once bottled. Opened bottles retain peak luxury for 1–2 years if tightly stoppered, though low-fill bottles (<25%) oxidize faster and lose subtle top-note blossoms.',
    mythsDebunked: [
      { myth: 'Cognac should be warmed over a candle flame.', reality: 'Heating brandy volatilizes aggressive ethanol fumes that scorch your nose and ruin delicate floral esters—gentle room temperature (20°C) is ideal.' },
      { myth: 'All brandy is Cognac.', reality: 'All Cognac is brandy, but Cognac is strictly limited to six chalky vineyard zones in western France made under rigorous AOC law.' },
    ],
    keyRegions: ['Cognac & Gascony (France)', 'Normandy (France)', 'Jerez (Spain)', 'Veneto & Piedmont (Italy)', 'Ica Valley (Peru)'],
  },
  {
    id: 'fortified',
    familyId: 'fortified-liqueurs',
    name: 'Fortified Wines',
    zhName: '加烈葡萄酒（波特、雪莉、馬德拉）',
    tagline: 'Timeless wines strengthened with grape spirit—spanning bone-dry saline Sherry, nutty Tawny Port, and botanical Vermouth.',
    abvRange: '15% – 22% ABV',
    servingTempRange: '6°C – 16°C',
    accentColor: '#7A3528',
    heroImage: '/images/tawny-port-20.jpg',
    overview:
      'Fortification—adding neutral grape spirit (aguardente) to fermenting or finished wine—was born to stabilize wine for oceanic voyages, and accidentally birthed some of the world’s greatest gastronomic treasures. Add spirit mid-fermentation (Port, Madeira) to trap natural grape sweetness; add spirit after dry fermentation (Sherry) to unlock biological yeast ("flor") or oxidative Solera mastery; infuse with wormwood and alpine herbs to craft Vermouth.',
    history:
      'In the 17th–18th centuries, English wine merchants fortified Douro Valley red wines (Port) and Andalusian whites (Sherry) to endure sea transit. In 1786, Antonio Benedetto Carpano formalized modern aromatic Vermouth in Turin, sparking Italy’s iconic Aperitivo ritual.',
    rawMaterials:
      'Port: Touriga Nacional, Touriga Franca, Tinta Roriz (Douro); Sherry: chalky Albariza-grown Palomino Fino & Pedro Ximénez; Vermouth: crisp white/red wine fortified and infused with Artemisia absinthium (wormwood), cinchona bark, bitter orange peel, cardamom, and gentian.',
    productionSteps: [
      { step: '01', title: 'Base Wine Fermentation', detail: 'Grapes are foot-trodden in stone lagares (Port) or pressed cleanly from blinding-white chalk soils (Sherry).' },
      { step: '02', title: 'Strategic Fortification', detail: 'Port is fortified at ~7% ABV to halt yeast and lock in sweet fruit (20% ABV final). Fino Sherry is fortified to 15.5% (preserving protective flor yeast); Oloroso to 17.5% (killing flor for rich oxidative aging).' },
      { step: '03', title: 'Solera or Pipe Maturation', detail: 'Tawny Port ages decades in small 550L oak pipes turning amber-nutty; Sherry cascades through fractional Solera barrel tiers for eternal consistency.' },
      { step: '04', title: 'Botanical Infusion (Vermouth)', detail: 'For Vermouth and Aperitifs, dozens of dried alpine herbs, roots, and citrus peels macerate in fortified wine before sweetening or caramel balancing.' },
    ],
    subStyles: [
      { name: 'Aged Tawny Port (10 / 20 / 30 YO)', origin: 'Douro Valley, Portugal', profile: 'Toasted pecan, butterscotch, candied orange peel, fig jam, vibrant balancing acidity, silky warm finish.', signature: 'Long oxidative aging in oak pipes' },
      { name: 'Vintage & LBV Ruby Port', origin: 'Douro Valley, Portugal', profile: 'Deep opaque purple, crushed blackberry, violet, dark chocolate, firm peppery tannins—ages 30–60 years.', signature: 'Bottle-aged fruit intensity' },
      { name: 'Dry Sherry (Fino / Amontillado / Oloroso)', origin: 'Jerez, Spain', profile: 'Fino: razor-dry sea spray, green almond, sourdough. Oloroso: bone-dry toasted walnut, leather, truffle, umami.', signature: 'Solera fractional aging system' },
      { name: 'Vermouth di Torino (Rosso / Dry / Bianco)', origin: 'Piedmont, Italy & Chambéry, France', profile: 'Bittersweet wormwood, vanilla, blood orange, baking spice—sublime over a single ice cube or in Negronis & Manhattans.', signature: 'Wine + grape spirit + botanicals' },
    ],
    labelDecoding: [
      { term: 'VORS (Sherry)', meaning: 'Vinum Optimum Rare Signatum — certified average Solera age exceeding 30 years.' },
      { term: 'En Rama (Sherry)', meaning: 'Bottled straight from the cask virtually unfiltered—raw, vibrant, intensely aromatic.' },
      { term: 'Colheita (Port)', meaning: 'A single-vintage Tawny Port aged at least 7 years in wood before bottling.' },
      { term: 'Aperitivo / Vermouth Rosso', meaning: 'Aromatized wine designed to awaken appetite before dinner via gentle herbal bitterness.' },
    ],
    tastingMethod:
      'Serve Fino Sherry chilled like crisp white wine (7°C); serve Aged Tawny Port and Oloroso Sherry slightly cool (12–14°C) in a classic Port glass or small white-wine glass (never tiny thimble glasses that choke aroma!). Serve Vermouth over one large clear ice rock with a freshly expressed citrus twist.',
    storageScience:
      'CRITICAL RULE: Vermouth and Fino Sherry are WINE-BASED and oxidize quickly—ALWAYS refrigerate immediately after opening! Fino lasts 1 week; Vermouth lasts 4–6 weeks chilled; Vintage Port lasts 3–5 days; oxidative Tawny Port and Oloroso Sherry remain gorgeous for 4–8 weeks cool and stoppered; Madeira lasts virtually forever even opened!',
    mythsDebunked: [
      { myth: 'All Sherry is syrupy sweet grandma wine.', reality: 'Over 80% of authentic Jerez Sherry (Fino, Manzanilla, Amontillado, Oloroso) is BONE DRY (<5g/L sugar) and ranks among the world’s finest savory food wines.' },
      { myth: 'Vermouth can sit at room temperature on a bar cart for years.', reality: 'Unrefrigerated opened vermouth turns vinegary and flat within weeks—the #1 reason people think they dislike Martinis or Manhattans!' },
    ],
    keyRegions: ['Douro Valley (Portugal)', 'Jerez de la Frontera (Spain)', 'Madeira Island (Portugal)', 'Piedmont / Turin (Italy)', 'Chambéry (France)'],
  },
  {
    id: 'liqueurs',
    familyId: 'fortified-liqueurs',
    name: 'Monastic, Citrus & Cream Liqueurs',
    zhName: '修道院、柑橘、堅果與奶香利口酒',
    tagline: 'Monastic apothecaries and botanical alchemy—130-herb elixirs, bitter alpine roots, and citrus digestifs.',
    abvRange: '16% – 55% ABV',
    servingTempRange: '4°C – 16°C',
    accentColor: '#2B5B3F',
    heroImage: '/images/alpine-chartreuse.jpg',
    overview:
      'Liqueurs and Amari unite distilled spirit with nature’s apothecary: alpine flowers, gentian and rhubarb roots, saffron, bitter orange peel, cacao, coffee, and orchard fruits, harmonized with honey or cane sugar. In Europe, bittersweet Amari and high-proof monastic elixirs like Chartreuse crown every celebratory meal as "digestifs" to settle the palate and invigorate conversation.',
    history:
      'Born in medieval Benedictine and Carthusian monastery infirmaries as life-extending medicinal elixirs ("Elixir of Long Life," manuscript gifted to Carthusian monks in 1605), botanical liqueurs spread to Italian pharmacies in the 19th century, birthing hundreds of fiercely guarded regional Amaro recipes.',
    rawMaterials:
      'Neutral grape/beet/grain spirit or Cognac base; 20 to 130+ botanicals (wormwood, gentian root, cinchona bark, angelica, alpine thyme, cardamom, bitter orange peel, saffron, mint, eucalyptus, artichoke leaf); natural chlorophyll or saffron tint; sugar or wildflower honey.',
    productionSteps: [
      { step: '01', title: 'Botanical Maceration', detail: 'Roots, barks, and spices steep cold or warm in high-proof spirit for days to weeks to extract deep bitter and earthy compounds.' },
      { step: '02', title: 'Redistillation & Percolation', detail: 'Delicate herbs and blossoms are redistilled in copper alembics so bright floral essences stay crystal-clear and vibrant.' },
      { step: '03', title: 'Sweetening & Natural Coloring', detail: 'Syrup or honey balances sharp herbal bitterness; elite elixirs like Green Chartreuse derive their luminous emerald color solely from natural plant chlorophyll.' },
      { step: '04', title: 'Cask & Bottle Maturation', detail: 'Many fine Amari and monastic liqueurs rest in large neutral oak foudres—and Chartreuse is famously one of the only spirits that continues evolving in the bottle!' },
    ],
    subStyles: [
      { name: 'Monastic Alpine Elixirs (Chartreuse / Bénédictine)', origin: 'French Alps & Normandy', profile: '55% ABV electric herbal complexity: chartreuse mint, anise, pine resin, saffron, white pepper, honeyed warmth.', signature: '130 secret alpine plants, evolves in bottle' },
      { name: 'Italian Amaro (Alpine, Citrus, Fernet)', origin: 'Italy (Lombardy, Sicily, Piedmont, Veneto)', profile: 'Bittersweet symphony of caramelized citrus, gentian root, cola spice, rhubarb, eucalyptus, and dark cocoa.', signature: 'Post-dinner digestif, 16–40% ABV' },
      { name: 'Triple Sec & Orange Curaçao', origin: 'France & Curaçao', profile: 'Zesty bitter Laraha & sweet orange oils suspended in grape spirit or Cognac—essential cocktail pillar.', signature: 'Dried bitter orange peel redistillation' },
      { name: 'Absinthe & Anise Spirits', origin: 'Switzerland & France', profile: '55–72% ABV grand wormwood, green anise, and Florence fennel—turns opalescent ("louche") when dripped with ice water.', signature: 'Zero sugar (true Absinthe), ritual water drip' },
    ],
    labelDecoding: [
      { term: 'Amaro (Italian for "Bitter")', meaning: 'Bittersweet herbal digestif—spans gentle citrus-caramel styles (Averna/Montenegro) to intense menthol-root Fernet.' },
      { term: 'VEP (Chartreuse)', meaning: 'Vieillissement Exceptionnellement Prolongé — aged extra years in oak demi-muids for profound satin richness.' },
      { term: 'Curaçao vs Triple Sec', meaning: 'Curaçao is typically brandy-based and spiced amber; Triple Sec is crystal-clear neutral spirit focusing on crisp bright orange oil.' },
      { term: 'Digestif vs Aperitif', meaning: 'Aperitifs (light, crisp, 11–20% ABV) open the appetite before dining; Digestifs (richer, herbal, 25–55% ABV) soothe and close a feast.' },
    ],
    tastingMethod:
      'Pour 30 ml neat chilled (8–12°C) or over a single large crystal ice cube with a fresh expressed orange or lemon twist. Sip very slowly after espresso or dark chocolate; high-proof monastic elixirs reward tiny sips alongside cold sparkling water to cleanse the palate.',
    storageScience:
      'High-proof herbal liqueurs (35–55% ABV) last virtually forever upright away from UV sunlight (UV fades natural chlorophyll green into amber!). Lower-proof sweet or cream liqueurs (<20% ABV) should be refrigerated after opening and enjoyed within 6–12 months before sugars crystallize or cream separates.',
    mythsDebunked: [
      { myth: 'Absinthe causes hallucinations.', reality: 'Thujone levels in historical and modern Absinthe are scientifically far too trace to hallucinate—its legendary reputation stemmed simply from high 68% ABV potency and rival wine-industry propaganda.' },
      { myth: 'Liqueurs are only cloying sugary mixers.', reality: 'Artisanal Alpine elixirs and Italian Amari feature razor-balanced bitterness, complex root chemistry, and gastronomic depth rivaling aged spirits.' },
    ],
    keyRegions: ['Voiron / French Alps (France)', 'Milan, Bologna & Sicily (Italy)', 'Val-de-Travers (Switzerland)', 'Angers & Cognac (France)'],
  },
  {
    id: 'ancient-indigenous',
    familyId: 'fermented',
    name: 'Ancient Ferments & World Heritage',
    zhName: '古法發酵與世界民族傳統酒',
    tagline: 'Humanity’s earliest alcoholic traditions—wild honey meads, coconut-blossom arrack, palm sap wines, and earthen-jar brews.',
    abvRange: '4% – 45% ABV',
    servingTempRange: '6°C – 20°C',
    accentColor: '#9C6B2F',
    heroImage: '/images/georgian-qvevri-amber.jpg',
    overview:
      'Long before modern vineyards and column stills, civilizations across Africa, Scandinavia, South Asia, and the Americas fermented wildflower honey (Mead & Ethiopian Tej), palm tree sap (West African & South Asian Palm Wine / Toddy), coconut blossom nectar (Sri Lankan Ceylon Arrack), and Andean sprouted corn (Chicha). These living heritage drinks illuminate the true global diversity of alcohol beyond Western European categories.',
    history:
      'Chemical residues from Jiahu, China (7000 BCE) reveal a fermented drink of honey, rice, and fruit—humanity’s earliest known alcohol. Mead graced Viking longhouses and Aksumite Ethiopian royal courts; coconut-sap Arrack was distilled across Ceylon and Southeast Asia centuries before European colonial rum.',
    rawMaterials:
      'Raw wildflower or highland forest honey, bitter Ethiopian gesho (Rhamnus prinoides) leaves & stems, fresh tapped oil-palm or coconut-flower sap ("toddy"), sprouted Andean jora corn, wild native yeasts, and native tropical woods (Halmilla timber casks in Sri Lanka).',
    productionSteps: [
      { step: '01', title: 'Wild Harvesting & Tapping', detail: 'Artisans harvest highland honeycombs or climb tall coconut/oil palms daily to tap sweet flower-shoot nectar into clay pots.' },
      { step: '02', title: 'Natural Wild Fermentation', detail: 'Ambient yeasts immediately ferment sap sugars (within hours for sparkling palm wine) or slowly ferment diluted honey with bitter gesho or spices over weeks.' },
      { step: '03', title: 'Optional Pot Distillation', detail: 'Fermented coconut toddy is double-distilled in copper pot stills to yield crystalline Sri Lankan Ceylon Arrack.' },
      { step: '04', title: 'Timber or Clay Maturation', detail: 'Mead matures in oak barrels like fine white wine; Ceylon Arrack ages inside rare native Halmilla (Berrya cordifolia) wood vats for toasted spice elegance.' },
    ],
    subStyles: [
      { name: 'Ethiopian Tej (Honey & Gesho Wine)', origin: 'Ethiopia & Eritrea (East Africa)', profile: 'Luminous golden honey sweetness balanced by hop-like bitter resinous gesho leaf—served in rounded berele flasks.', signature: 'Wild highland honey + bitter gesho twig' },
      { name: 'Nordic Traditional Mead (Mjød)', origin: 'Denmark, Norway, Sweden, Poland', profile: 'Spans bone-dry sparkling session meads to rich oak-aged dessert meads infused with meadowsweet, ginger, or dark berries.', signature: '100% fermented honey nectar' },
      { name: 'Ceylon Arrack (Coconut Blossom Spirit)', origin: 'Sri Lanka (South Asia)', profile: 'Silky tropical bridge between fine Cognac and Barbados rum: toasted coconut flower, caramel, sandalwood, clean dry finish.', signature: 'Distilled coconut toddy aged in Halmilla vats' },
      { name: 'Palm Wine (Toddy / Emu / Nsamba)', origin: 'West & Central Africa, South India, Philippines', profile: 'Naturally sparkling, tangy-sweet milky sap wine with fresh coconut water, wild citrus, and playful effervescence.', signature: 'Freshly tapped wild-fermented palm sap' },
    ],
    labelDecoding: [
      { term: 'Melomel / Metheglin / Cyser', meaning: 'Mead taxonomy: Melomel (honey + fruit), Metheglin (honey + herbs/spices), Cyser (honey + apple cider).' },
      { term: 'Pure Ceylon Arrack / Old Arrack', meaning: '100% pure distilled coconut flower nectar aged in Halmilla vats (superior to blended molasses-cut arracks).' },
      { term: 'Gesho (Rhamnus prinoides)', meaning: 'East African buckthorn shrub functioning exactly like hops in beer—imparting balancing bitterness and natural preservation to Tej.' },
      { term: 'Berele (Flask)', meaning: 'Traditional Ethiopian long-necked round-bellied glass carafe designed to showcase Tej’s golden glow while concentrating wildflower perfume.' },
    ],
    tastingMethod:
      'Serve Ethiopian Tej and dry Nordic Mjød lightly chilled (8–12°C) in white-wine stems or traditional berele flasks. Chill sparkling Palm Wine cold (5–7°C) and drink young. Sip aged Ceylon Arrack neat in a tulip snifter at 18–20°C just like fine whisky or Cognac.',
    storageScience:
      'High-strength aged Mead (12–16% ABV) ages like fine dessert wine (5–15 years horizontal if corked). Fresh bottled Palm Wine is lively and delicate—keep strictly refrigerated and enjoy fresh within months. Distilled Ceylon Arrack (33–40% ABV) stores upright in dark cabinets indefinitely.',
    mythsDebunked: [
      { myth: 'All mead is syrupy medieval Renaissance-faire sugar.', reality: 'Modern craft and Nordic meads range from razor-dry, crisp Champagne-like table wines to intensely complex barrel-aged masterpieces.' },
      { myth: 'Ceylon Arrack is the same as Middle Eastern anise Arak.', reality: 'Despite similar names from Arabic "araq" (distillate), Ceylon Arrack is a golden oak-aged coconut-blossom spirit with zero anise flavor, whereas Levantine Arak is a clear grape-and-anise distillate.' },
    ],
    keyRegions: ['Ethiopian Highlands (Africa)', 'Denmark & Poland (Northern Europe)', 'West Coast Sri Lanka (South Asia)', 'Ghana & Nigeria (West Africa)', 'Andes & Central Mexico'],
  },
];

export const GLOBAL_FOUNDATIONS = [
  {
    id: 'fermentation-vs-distillation',
    code: '01',
    title: 'Fermentation vs. Distillation',
    zhTitle: '發酵釀造與蒸餾工藝的本質',
    summary: 'Every alcoholic beverage begins with yeast converting sugar into ethanol and CO₂. Whether it stops there or enters a still defines its entire sensory universe.',
    points: [
      { label: 'Fermented (釀造酒 · 3%–20% ABV)', text: 'Wine, Beer, Cider, Sake, Huangjiu. Yeast naturally dies off around 15–20% ABV, preserving delicate primary fruit, grain, and floral molecules intact.' },
      { label: 'Distilled (蒸餾酒 · 25%–65% ABV)', text: 'Whisky, Gin, Vodka, Baijiu, Agave, Rum, Brandy. Because ethanol boils at 78.3°C while water boils at 100°C, heating fermented wash in copper pots or columns concentrates alcohol and volatile aroma esters.' },
      { label: 'Compounded & Fortified (加烈與再製酒 · 15%–55% ABV)', text: 'Port, Sherry, Vermouth, Amaro, Chartreuse. Combines wine preservation with spirit fortification or botanical extraction.' },
    ],
  },
  {
    id: 'tasting-architecture',
    code: '02',
    title: 'Anatomy of Taste: Top, Heart & Base Notes',
    zhTitle: '品飲結構：前調、中調與後調（香氣與口感演進）',
    summary: 'Like fine perfumery, drinking alcohol unfolds across three temporal phases governed by molecular volatility and retronasal olfaction.',
    points: [
      { label: 'Top Notes · 前調（開瓶與初聞 Nose）', text: 'Lightest, most volatile esters lift immediately out of the glass: citrus zest, green apple, jasmine, fresh mint, pear, or sea spray.' },
      { label: 'Heart Notes · 中調（入口與中段 Palate）', text: 'Mid-weight compounds revealed as liquid warms on your tongue (37°C): toasted malt, ripe stone fruit, honey, caramelized agave, creaminess, acidity, and tannin structure.' },
      { label: 'Base Notes · 後調（尾韻與餘香 Finish）', text: 'Heaviest phenolic and oak-derived molecules lingering for seconds or minutes after swallowing: peat smoke, dark cocoa, sandalwood, rancio walnut, leather, or savory umami.' },
    ],
  },
  {
    id: 'wood-and-time',
    code: '03',
    title: 'Oak Chemistry & The Art of Maturation',
    zhTitle: '橡木桶化學與陳年熟成科學',
    summary: 'All freshly distilled spirits emerge crystal clear. Time inside charred or toasted barrels acts as a subtractive filter and an additive spice rack.',
    points: [
      { label: 'American White Oak (Quercus alba)', text: 'Rich in oak lactones and vanillin—imparts creamy vanilla, toasted coconut, sweet caramel, and bright bourbon warmth.' },
      { label: 'European Oak (Quercus robur / petraea)', text: 'Higher tannins and tighter spice—especially when seasoned with Oloroso Sherry, yields dried fig, clove, leather, and deep mahogany color.' },
      { label: 'Japanese Mizunara & Clay Vessels', text: 'Porous Mizunara oak contributes exotic sandalwood, temple incense, and coconut; breathable terracotta jars (Baijiu, Huangjiu, Mezcal) round harshness via micro-oxygenation without wood flavor.' },
    ],
  },
  {
    id: 'cellar-golden-rules',
    code: '04',
    title: 'Universal Storage & Glassware Rules',
    zhTitle: '全球酒類保存黃金法則與杯型學',
    summary: 'Four enemies degrade every bottle: UV light, heat spikes, oxygen (once opened), and improper bottle orientation.',
    points: [
      { label: 'Upright vs. Horizontal', text: 'High-proof spirits (>20% ABV) MUST stand UPRIGHT so alcohol doesn’t dissolve the cork. Natural-cork still & sparkling wines lie HORIZONTAL to keep corks swollen and airtight.' },
      { label: 'Temperature Discipline', text: 'Too cold (<4°C) paralyzes aromatics; too warm (>22°C) amplifies ethanol sting. Serving a fine red at 16°C or a Trappist ale at 11°C instantly reveals hidden layers.' },
      { label: 'Glass Geometry Matters', text: 'Tulip-shaped chimneys (Glencairn, Copita, Wine Stem) concentrate volatile aromatics toward the nose while diffusing harsh alcohol vapor outward.' },
    ],
  },
];
