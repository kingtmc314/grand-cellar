import type { CategoryId } from '../types/alcohol';

export interface LineageHouse {
  name: string;
  zhName?: string;
  founded?: string;
  tier?: string;
  signature: string;
}

export interface LineageBranch {
  branchName: string;
  zhBranch: string;
  terroirOrStyle: string;
  flavorDNA: string[];
  houses: LineageHouse[];
}

export interface BrandLineageTree {
  id: string;
  title: string;
  zhTitle: string;
  categoryId: CategoryId;
  countryOrScope: string;
  overview: string;
  branches: LineageBranch[];
}

export const BRAND_LINEAGES: BrandLineageTree[] = [
  // 1. SCOTCH WHISKY
  {
    id: 'scotch-regions',
    title: 'Scotch Whisky: Five Regions & Distillery Genealogy',
    zhTitle: '蘇格蘭威士忌：五大產區與傳奇酒廠系譜',
    categoryId: 'whisky',
    countryOrScope: 'Scotland (GI Protected)',
    overview:
      'Scotland legally recognizes five distinct geographical whisky regions (with Islands grouped inside Highlands). Still shape, local water, peat sources, and warehouse proximity to the sea define every distillery’s unmistakable house DNA.',
    branches: [
      {
        branchName: 'Islay (South Coast & North/West)',
        zhBranch: '艾雷島（重泥煤南岸與平衡海風派）',
        terroirOrStyle: 'Peat bogs saturated with Atlantic sea spray; medicinal phenols, tar, brine & dark sherry.',
        flavorDNA: ['Heavy Peat Smoke', 'Sea Salt & Iodine', 'Tar & Espresso', 'Coastal Brine'],
        houses: [
          { name: 'Lagavulin', zhName: '拉加維林', founded: '1816', tier: 'South Coast King', signature: 'Slow pear-still distillation + 16 YO sherry-kissed bonfire silk.' },
          { name: 'Ardbeg', zhName: '雅柏', founded: '1815', tier: 'Peat Purifier', signature: '55 ppm heavy peat lifted by a purifier pipe into citrus, espresso & crisp soot.' },
          { name: 'Laphroaig', zhName: '拉弗格', founded: '1815', tier: 'Medicinal Icon', signature: 'Floor-malted pungent medicinal iodine, seaweed, bandages & sweet vanilla.' },
          { name: 'Bowmore', zhName: '波摩', founded: '1779', tier: 'Oldest on Islay', signature: 'Balanced mid-peat smoke, tropical passionfruit & famous sea-level No. 1 Vaults.' },
          { name: 'Bruichladdich / Octomore', zhName: '布萊迪 / 奧特摩', founded: '1881', tier: 'Terroir Maverick', signature: 'Unpeated Classic Laddie to world’s highest-ppm Octomore (100–300+ ppm).' },
          { name: 'Bunnahabhain & Caol Ila', zhName: '布納哈本 / 卡爾里拉', founded: '1881/1846', tier: 'North Sound', signature: 'Unpeated nutty coastal sherry (Bunnahabhain) and crisp lemony maritime smoke (Caol Ila).' },
        ],
      },
      {
        branchName: 'Speyside',
        zhBranch: '斯貝賽（雪莉重桶與優雅果香派）',
        terroirOrStyle: 'Over 50 distilleries nestled along the River Spey—lush orchard fruit, heather honey, and rich Jerez sherry oak.',
        flavorDNA: ['Oloroso Sherry Fruit', 'Poached Pear & Apple', 'Heather Honey', 'Baking Spice'],
        houses: [
          { name: 'The Macallan', zhName: '麥卡倫', founded: '1824', tier: 'Sherry Oak Benchmark', signature: 'Tiny squat stills yielding heavy oily spirit tailored for first-fill Jerez oak.' },
          { name: 'Glenfarclas & GlenDronach', zhName: '格蘭花格 / 格蘭多納', founded: '1836/1826', tier: 'Sherry Purists', signature: 'Family-owned direct-fired sherry depth (Glenfarclas) and opulent PX/Oloroso richness.' },
          { name: 'The Glenlivet & Glenfiddich', zhName: '格蘭利威 / 格蘭菲迪', founded: '1824/1887', tier: 'Global Pioneers', signature: 'Tall lantern stills delivering bright green pear, floral apple, and approachable elegance.' },
          { name: 'The Balvenie', zhName: '百富', founded: '1892', tier: 'Craft Five', signature: 'In-house floor maltings & cooperage; honeyed double-wood & Caribbean cask finishes.' },
          { name: 'Mortlach & Craigellachie', zhName: '慕赫 / 克萊嘉赫', founded: '1823/1891', tier: 'Meaty Worm-Tub', signature: '2.81x distillation ("Beast of Dufftown") and old-school worm-tub sulfur-rich chewiness.' },
        ],
      },
      {
        branchName: 'Highlands & Islands',
        zhBranch: '高地與離島群（風格最多元）',
        terroirOrStyle: 'Vast rugged geography spanning floral coastal honey, waxy heather, and volcanic island pepper-smoke.',
        flavorDNA: ['Waxy Honey', 'Heathered Spice', 'Volcanic Pepper', 'Maritime Orchard'],
        houses: [
          { name: 'Glenmorangie', zhName: '格蘭傑', founded: '1843', tier: 'Tallest Stills', signature: '5.14m giraffe-neck copper stills crafting airy orange-blossom & cream silkiness.' },
          { name: 'Clynelish', zhName: '克里尼利基（小山貓）', founded: '1819', tier: 'Waxy Legend', signature: 'Signature beeswax, candle-wax texture, mustard seed, and seaside honey.' },
          { name: 'Talisker (Isle of Skye)', zhName: '泰斯卡（斯凱島）', founded: '1830', tier: 'Volcanic Coast', signature: 'Unmistakable cracked black-pepper chili catch, sea spray, and sweet campfire smoke.' },
          { name: 'Highland Park (Orkney)', zhName: '高原騎士（奧克尼群島）', founded: '1798', tier: 'Viking Heather', signature: 'Aromatic floral heather-peat smoke woven smoothly with European sherry oak.' },
          { name: 'Dalmore & Oban', zhName: '大摩 / 歐本', founded: '1839/1794', tier: 'Highland Icons', signature: 'Rich chocolate-orange multi-cask luxury (Dalmore) and coastal West Highland poise (Oban).' },
        ],
      },
      {
        branchName: 'Campbeltown & Lowlands',
        zhBranch: '坎貝爾鎮（古都）與低地（輕盈三重蒸餾）',
        terroirOrStyle: 'Campbeltown’s oily salty dunnage complexity contrasted against Lowland’s delicate floral triple distillation.',
        flavorDNA: ['Salty Dunnage Oil', 'Damp Stone', 'Cut Grass & Lemon', 'Triple-Distilled Silk'],
        houses: [
          { name: 'Springbank / Longrow / Hazelburn', zhName: '雲頂三脈', founded: '1828', tier: 'Craft Cult King', signature: '100% floor-malted on site; 2.5x oily funky brilliance (Springbank), heavy peat (Longrow), triple unpeated (Hazelburn).' },
          { name: 'Kilkerran & Glen Scotia', zhName: '齊克倫 / 格蘭帝', founded: '1872/1832', tier: 'Campbeltown Trio', signature: 'Creamy coastal brine, tropical fruit, and subtle farmyard soot.' },
          { name: 'Auchentoshan & Glenkinchie', zhName: '歐肯 / 格蘭昆奇', founded: '1823/1837', tier: 'Lowland Benchmarks', signature: '100% triple-distilled nutty citrus lightness (Auchentoshan) and grassy Edinburgh garden elegance.' },
        ],
      },
    ],
  },

  // 2. JAPANESE WHISKY
  {
    id: 'japanese-whisky-lineage',
    title: 'Japanese Whisky: Founding Giants & Craft Distillery Lineage',
    zhTitle: '日本威士忌：三大巨頭與新世代工藝蒸餾所系譜',
    categoryId: 'whisky',
    countryOrScope: 'Japan (JSLMA Standard)',
    overview:
      'Born in 1923 from Masataka Taketsuru’s Scottish notebooks and Shinjiro Torii’s vision for the Japanese palate—unique because Japanese distilleries craft dozens of distinct spirit profiles under one roof instead of swapping casks between rival houses.',
    branches: [
      {
        branchName: 'House of Suntory (Torii Lineage)',
        zhBranch: '三得利系（鳥井信治郎一脈）',
        terroirOrStyle: 'Harmonic perfection, Mizunara temple incense, forest freshness, and supreme blending artistry.',
        flavorDNA: ['Mizunara Sandalwood', 'White Peach', 'Green Forest Mint', 'Harmonic Balance'],
        houses: [
          { name: 'Yamazaki 山崎', zhName: '山崎蒸餾所（京都）', founded: '1923', tier: 'Japan’s First', signature: '16 varied stills + Mizunara & sherry oak: luscious dark fruit, incense & plum.' },
          { name: 'Hakushu 白州', zhName: '白州蒸餾所（山梨南阿爾卑斯）', founded: '1973', tier: 'Forest Distillery', signature: 'Crisp green apple, fresh mint leaf, mountain pine & whisper of clean highland smoke.' },
          { name: 'Chita 知多 & Hibiki 響', zhName: '知多穀物與響調和', founded: '1972/1989', tier: 'Blending Pinnacle', signature: 'Silky multi-style grain spirit uniting Yamazaki & Hakushu into iconic Hibiki Harmony.' },
        ],
      },
      {
        branchName: 'Nikka Whisky (Taketsuru Lineage)',
        zhBranch: '朝日日果系（竹鶴政孝一脈）',
        terroirOrStyle: 'Direct coal-fired heavy maritime richness in Hokkaido balanced by soft fruity Coffey-still elegance in Sendai.',
        flavorDNA: ['Coal-Fired Peat', 'Salty Maritime Fruit', 'Coffey Grain Cream', 'Orchard Apple'],
        houses: [
          { name: 'Yoichi 余市', zhName: '余市蒸餾所（北海道）', founded: '1934', tier: 'Coal-Fired Icon', signature: 'Direct coal-fired pot stills yielding bold smoky, salty, oily Campbeltown-like depth.' },
          { name: 'Miyagikyo 宮城峽', zhName: '宮城峽蒸餾所（仙台）', founded: '1969', tier: 'Steam-Heated Grace', signature: 'Soft fragrant fruit, floral apple, and velvety Coffey Malt & Coffey Grain spirits.' },
          { name: 'Taketsuru Pure Malt', zhName: '竹鶴純麥', founded: '2000', tier: 'Master Marriage', signature: 'Harmonious vatted malt uniting bold Yoichi power with gentle Miyagikyo silk.' },
        ],
      },
      {
        branchName: 'Craft Pioneers & Ghost Legends',
        zhBranch: '新世代工藝酒廠與傳奇閉廠',
        terroirOrStyle: 'Small-batch innovation spanning rare local Hokkaido peat, Mizunara casks, and revered closed legends.',
        flavorDNA: ['Craft Single Cask', 'Hokkaido Peat', 'Shochu-Cask Innovation', 'Collector Rarity'],
        houses: [
          { name: 'Chichibu 秩父 (Ichiro’s Malt)', zhName: '秩父蒸餾所（肥土伊知郎）', founded: '2008', tier: 'Craft Cult King', signature: 'World-famed micro-distillery using Japanese barley, Mizunara washbacks & creative finishes.' },
          { name: 'Mars Komagatake & Tsunuki', zhName: '本坊酒造（駒ヶ岳 / 津貫）', founded: '1985/2016', tier: 'Alpine & Kyushu', signature: 'Nagano mountain snowmelt elegance and warm southern Kyushu maturation.' },
          { name: 'Akkeshi 厚岸 & Kanosuke 嘉之助', zhName: '厚岸（北海道）/ 嘉之助（鹿兒島）', founded: '2016/2017', tier: 'Rising Stars', signature: 'Japanese "Islay" oyster-shore peated whisky (Akkeshi) and mellow shochu-barrel coastal malt.' },
          { name: 'Fuji Gotemba 富士 & Karuizawa 輕井澤', zhName: '富士御殿場 / 輕井澤（傳奇閉廠）', founded: '1973/1955', tier: 'Mt. Fuji & Ghost Icon', signature: 'Mt. Fuji snowmelt precision (Kirin Fuji) and auction-record sherry-monster legend (Karuizawa, closed 2000).' },
        ],
      },
    ],
  },

  // 3. AMERICAN WHISKEY LINEAGES
  {
    id: 'american-whiskey-lineage',
    title: 'American Bourbon & Rye: Heritage Distilleries & Mash-Bill Families',
    zhTitle: '美國波本與黑麥威士忌：核心母廠與配方系譜',
    categoryId: 'whisky',
    countryOrScope: 'United States (Kentucky / Tennessee / Indiana)',
    overview:
      'Over 85% of iconic American Bourbon and Rye labels trace back to just eight historic heritage distilleries—each differentiating its brands via mash bill (High-Corn, High-Rye, or Wheated), proprietary yeast strains, and warehouse floor height.',
    branches: [
      {
        branchName: 'Buffalo Trace (Sazerac Family)',
        zhBranch: '水牛足跡系（收藏級傳奇陣營）',
        terroirOrStyle: 'Three famous mash bills (#1 Low Rye, #2 High Rye, and Sweet Wheated) producing the most hunted bottles in America.',
        flavorDNA: ['Dark Cherry Vanilla', 'Soft Wheated Caramel', 'Antique Charred Oak', 'Velvet Spice'],
        houses: [
          { name: 'Buffalo Trace / Eagle Rare / E.H. Taylor / Stagg', zhName: '水牛足跡 / 鷹牌 / 泰勒上校', tier: 'Mash Bill #1', signature: 'Balanced low-rye (~10%) classic dark cherry, brown sugar, and poised oak.' },
          { name: 'Blanton’s / Elmer T. Lee / Rock Hill Farms', zhName: '布蘭頓單桶系', tier: 'Mash Bill #2', signature: 'Higher rye (~15%) single-barrel spice, orange peel, and Warehouse H metal-clad warmth.' },
          { name: 'W.L. Weller & Pappy Van Winkle', zhName: '威勒與帕皮凡溫克爾（小麥波本之王）', tier: 'Wheated Mash Bill', signature: 'Replaces spicy rye with soft red winter wheat for extraordinary honeyed silkiness.' },
        ],
      },
      {
        branchName: 'Heaven Hill & Beam Suntory',
        zhBranch: '天堂山與金賓三得利兩大巨頭',
        terroirOrStyle: 'Nutty traditional Kentucky yeast profiles, uncut Barrel Proof benchmarks, and towering rickhouse depth.',
        flavorDNA: ['Roasted Peanut & Pecan', 'Barrel-Proof Caramel', 'Baking Cinnamon', 'Classic Rye Snap'],
        houses: [
          { name: 'Elijah Craig / Larceny / Henry McKenna / Rittenhouse', zhName: '伊萊賈克雷格 / 瑞頓豪斯黑麥', founded: '1935', tier: 'Heaven Hill', signature: 'Standard-bearers of high-proof Barrel Proof Bourbon and Bottled-in-Bond value.' },
          { name: 'Jim Beam / Knob Creek / Booker’s / Baker’s', zhName: '金賓 / 諾布溪 / 布克原酒', founded: '1795', tier: 'Beam Family', signature: 'Historic Beam jug-yeast toasted peanut-brittle richness and bold high-proof power.' },
        ],
      },
      {
        branchName: 'Four Roses, Wild Turkey, Maker’s Mark, Brown-Forman & Michter’s',
        zhBranch: '四玫瑰、威雀、美格與傑克丹尼系',
        terroirOrStyle: 'Unique yeast-recipe matrices (Four Roses’ 10 recipes), low barrel-entry proof, wheat softness, and maple-charcoal Tennessee mellowing.',
        flavorDNA: ['Floral Yeast Fruit', 'Bold Baking Spice', 'Soft Red Wheat', 'Maple-Charcoal Banana'],
        houses: [
          { name: 'Four Roses (10 Distinct Recipes)', zhName: '四玫瑰（2 種穀物 × 5 種酵母）', founded: '1888', tier: 'Yeast Masters', signature: 'Blends 10 separate bourbon recipes (OBSV, OESK…) for floral pear & spice brilliance.' },
          { name: 'Wild Turkey & Russell’s Reserve', zhName: '威雀與羅素父子典藏', founded: '1855', tier: 'Low Entry Proof', signature: 'Entered into heavy #4 alligator char at low 115 proof for thick caramel-spice richness.' },
          { name: 'Maker’s Mark & Woodford Reserve / Jack Daniel’s', zhName: '美格紅蠟 / 渥福 / 田納西傑克丹尼', founded: '1953/1866', tier: 'Iconic Heritage', signature: 'Wheated red-wax softness (Maker’s), triple copper pot elegance (Woodford), sugar-maple charcoal mellowing (JD).' },
        ],
      },
    ],
  },

  // 4. FRENCH WINE GRAND CRU LINEAGES
  {
    id: 'french-wine-lineage',
    title: 'French Fine Wine: Bordeaux 1855, Burgundy & Champagne Houses',
    zhTitle: '法國頂級葡萄酒：波爾多五大莊、布根地名家與香檳系譜',
    categoryId: 'wine',
    countryOrScope: 'France (AOC / Grand Cru)',
    overview:
      'France’s historic classifications establish the architectural grammar of global fine wine: estate-driven châteaux in Bordeaux, vineyard-parcel "climats" in Burgundy, and prestige cuvée houses & grower artisans in Champagne.',
    branches: [
      {
        branchName: 'Bordeaux Left Bank (1855 Five First Growths) & Right Bank',
        zhBranch: '波爾多左岸五大一級莊與右岸膜拜莊',
        terroirOrStyle: 'Gravel-bank Cabernet Sauvignon majesty on Left Bank; clay-limestone plush Merlot & Cabernet Franc on Right Bank.',
        flavorDNA: ['Cassis & Cedar', 'Graphite Gravel', 'Truffle Merlot Silk', 'Botrytis Honey (Sauternes)'],
        houses: [
          { name: 'Château Lafite Rothschild & Latour & Mouton Rothschild', zhName: '拉菲 / 拉圖 / 木桐（波雅克三傑）', tier: '1er Grand Cru Classé', signature: 'Lafite (cedar-pencil elegance), Latour (monumental iron power), Mouton (exotic opulence & artist labels).' },
          { name: 'Château Margaux & Haut-Brion', zhName: '瑪歌 / 侯伯王（歐布里翁）', tier: '1er Grand Cru Classé', signature: 'Margaux (violet-scented cashmere), Haut-Brion (smoky Pessac gravel & earliest recorded 1660s legend).' },
          { name: 'Pétrus / Cheval Blanc / Ausone / Château d’Yquem', zhName: '柏圖斯 / 白馬 / 歐頌 / 滴金貴腐', tier: 'Right Bank & Sauternes Kings', signature: 'Blue-clay 100% Merlot icon (Pétrus), silky Cab Franc blend (Cheval Blanc), supreme Sauternes (Yquem).' },
        ],
      },
      {
        branchName: 'Burgundy Côte d’Or & Chablis',
        zhBranch: '布根地金丘特級園與夏布利名家',
        terroirOrStyle: 'Micro-terroir limestone parcels expressing pure translucent Pinot Noir and mineral Chardonnay.',
        flavorDNA: ['Wild Rose & Truffle', 'Limestone Tension', 'Silk Without Weight', 'Oyster-Shell Chalk'],
        houses: [
          { name: 'Domaine de la Romanée-Conti (DRC) & Domaine Leroy', zhName: '羅曼尼康帝 / 勒樺酒莊', tier: 'Pinnacle of Wine', signature: 'Monopole Romanée-Conti & La Tâche (DRC) and biodynamic concentrated perfection (Lalou Bize-Leroy).' },
          { name: 'Armand Rousseau & Georges Roumier', zhName: '阿曼盧梭 / 喬治胡米耶', tier: 'Côte de Nuits Icons', signature: 'Benchmarks of Gevrey-Chambertin (Chambertin) and Chambolle-Musigny (Les Amoureuses / Bonnes-Mares).' },
          { name: 'Domaine Leflaive / Coche-Dury / Raveneau', zhName: '雙雞 / 柯許杜里 / 哈維諾', tier: 'White Burgundy Kings', signature: 'Puligny-Montrachet, toasted-matchstick Meursault (Coche-Dury), and immortal Chablis Grand Cru (Raveneau).' },
        ],
      },
      {
        branchName: 'Champagne Prestige Houses (NM) & Grower Icons (RM)',
        zhBranch: '香檳大型名莊與小農先鋒',
        terroirOrStyle: 'Belemnite chalk cellars crafting multi-vintage oak complexity, pure Chardonnay Blanc de Blancs, and vineyard-driven growers.',
        flavorDNA: ['Toasted Brioche', 'Chalk Salinity', 'Pinpoint Mousse', 'Oxidative Hazelnut'],
        houses: [
          { name: 'Krug / Dom Pérignon / Louis Roederer Cristal', zhName: '庫克 / 香檳王 / 水晶香檳', tier: 'Grande Marque Royalty', signature: 'Oak-fermented symphonic blend (Krug), smoky vintage precision (DP), crystalline biodynamic purity (Cristal).' },
          { name: 'Salon / Bollinger / Pol Roger', zhName: '沙龍 / 伯蘭爵 / 保羅傑', tier: 'Connoisseur Pillars', signature: 'Rare single-village Le Mesnil Blanc de Blancs (Salon), Pinot-rich oak power (Bollinger), Churchill’s favorite (Pol Roger).' },
          { name: 'Jacques Selosse & Egly-Ouriet', zhName: '瑟洛斯 / 艾格利烏里耶（小農雙王）', tier: 'Grower RM Legends', signature: 'Solera-aged Burgundian oak Champagne (Selosse) and dense Grand Cru Ambonnay Pinot Noir mastery.' },
        ],
      },
    ],
  },

  // 5. WORLD FINE WINE ESTATES
  {
    id: 'world-wine-estates',
    title: 'Global Wine Icons: Italy, Spain, Germany & New World Cult Estates',
    zhTitle: '世界葡萄酒名莊系譜：義大利、西班牙、德國與新世界膜拜酒',
    categoryId: 'wine',
    countryOrScope: 'Italy · Spain · Germany · USA · Australia · South America',
    overview:
      'Beyond France, five continents boast generational dynasties that defined Nebbiolo, Super Tuscans, century-aged Rioja, ethereal Mosel Riesling, and New World icons.',
    branches: [
      {
        branchName: 'Italy: Piedmont, Tuscany & Veneto',
        zhBranch: '義大利：巴羅洛、超級托斯卡尼與阿瑪羅內',
        terroirOrStyle: 'Indigenous grape royalty—Nebbiolo, Sangiovese, and air-dried Corvina alongside coastal Cabernet blends.',
        flavorDNA: ['Rose & White Truffle', 'Tuscan Sour Cherry', 'Appassimento Dried Fig', 'Cassis Coastal Cedar'],
        houses: [
          { name: 'Giacomo Conterno / Bruno Giacosa / Gaja', zhName: '孔特諾 / 賈科薩 / 嘉雅', tier: 'Piedmont Royalty', signature: 'Monfortino Riserva traditionalist pinnacle, Red-Label Barolo/Barbaresco, and Angelo Gaja’s modern revolution.' },
          { name: 'Sassicaia / Ornellaia / Tignanello / Biondi-Santi', zhName: '西施佳雅 / 歐納拉雅 / 天娜 / 碧安帝山迪', tier: 'Tuscany Icons', signature: 'Bolgheri’s Super Tuscan pioneers and Brunello di Montalcino’s 1888 founding estate (Biondi-Santi).' },
          { name: 'Giuseppe Quintarelli & Dal Forno Romano', zhName: '昆塔雷利 / 達爾福諾', tier: 'Amarone Masters', signature: 'Hand-calligraphed traditional Amarone grace vs. monumental modern concentration.' },
        ],
      },
      {
        branchName: 'Spain & Germany Legends',
        zhBranch: '西班牙與德國殿堂級酒莊',
        terroirOrStyle: 'Decade-aged traditional Spanish estates and steep-slate German Riesling aristocrats.',
        flavorDNA: ['Aged Leather & Dill Oak', 'Dark Ribera Power', 'Blue Slate Lime', 'Botrytis Gold'],
        houses: [
          { name: 'Vega Sicilia (Único) & Dominio de Pingus', zhName: '貝加西西里亞 / 平古斯', tier: 'Spain’s Crown', signature: '10-year bodega-aged Ribera del Duero majesty (Único) and tiny-yield cult Tempranillo.' },
          { name: 'López de Heredia (Viña Tondonia) & Marqués de Murrieta', zhName: '桃樂絲 / 洛佩茲艾雷迪亞', tier: 'Rioja Timeless', signature: '140-year-old cobwebbed cellars releasing silky 10-to-20-year-old white & red Rioja Gran Reservas.' },
          { name: 'Egon Müller / Joh. Jos. Prüm / Weingut Keller', zhName: '伊貢穆勒 / 普朗 / 凱勒', tier: 'German Riesling Kings', signature: 'Scharzhofberger TBA auction records (Egon Müller), timeless Wehlener Sonnenuhr (Prüm), dry G-Max icon (Keller).' },
        ],
      },
      {
        branchName: 'New World Cult & Heritage Icons',
        zhBranch: '新世界膜拜酒與南半球國寶',
        terroirOrStyle: 'California benchlands, ungrafted Australian old vines, Andean peaks, and Southern Alps purity.',
        flavorDNA: ['Opulent Napa Cassis', 'Old-Vine Shiraz Pepper', 'Andean Violet', 'Alpine Pinot'],
        houses: [
          { name: 'Screaming Eagle / Harlan / Opus One / Ridge Monte Bello', zhName: '嘯鷹 / 哈蘭 / 作品一號 / 山脊', tier: 'California Icons', signature: 'Napa Oakville cult icons and Santa Cruz Mountains limestone legend (Ridge Monte Bello).' },
          { name: 'Penfolds Grange & Henschke Hill of Grace', zhName: '奔富葛蘭許 / 翰斯科神恩山', tier: 'Australian Treasures', signature: 'Multi-district Shiraz titan (Grange) and 1860s single-vineyard pre-phylloxera Eden Valley icon.' },
          { name: 'Catena Zapata / Almaviva / Cloudy Bay / Felton Road', zhName: '卡帝那 / 活靈魂 / 雲霧之灣 / 飛騰', tier: 'South America & NZ', signature: 'High-altitude Mendoza Malbec, Rothschild-Chile Cabernet, Marlborough Sauvignon & Central Otago Pinot.' },
        ],
      },
    ],
  },

  // 6. CHINESE BAIJIU & HUANGJIU LINEAGES
  {
    id: 'baijiu-aroma-lineage',
    title: 'Chinese Baijiu & Huangjiu: Aroma Archetypes & Famous Houses',
    zhTitle: '中國白酒與黃酒：香型體系與經典名酒系譜',
    categoryId: 'baijiu',
    countryOrScope: 'China & Taiwan',
    overview:
      'Chinese spirits are organized primarily by fermentation architecture ("Aroma Type" 香型)—governed by Qu starter temperature, pit material (stone, centuries-old mud, ceramic jar), and grain ratio.',
    branches: [
      {
        branchName: 'Sauce Aroma (Jiangxiang 醬香型)',
        zhBranch: '醬香型（高溫大麴・石窖・12987 工藝）',
        terroirOrStyle: 'Centered along the Chishui River gorge between Guizhou & Sichuan; savory soy glaze, sesame, dried jujube & empty-glass perfume.',
        flavorDNA: ['Savory Soy Glaze', 'Roasted Sesame', 'Dark Truffle', 'Empty-Glass Aroma'],
        houses: [
          { name: 'Kweichow Moutai 貴州茅台', zhName: '飛天茅台（53% 醬香鼻祖）', tier: 'Imperial Pinnacle', signature: 'Benchmark 12987 Kunsha harmony, endless savory-floral umami, collectible porcelain.' },
          { name: 'Langjiu 郎酒 (青花郎) & Xijiu 習酒 (君品習酒)', zhName: '四川青花郎 / 貴州習酒', tier: 'Chishui Twin Stars', signature: 'Natural karst-cave aged Langjiu (Tianbaodong) and refined floral-smooth Xijiu.' },
          { name: 'Zhenjiu 珍酒 & Guotai 國台', zhName: '貴州珍酒 / 國台', tier: 'Guizhou Heritage', signature: 'Historic "Yi-di Moutai" experimental lineage delivering approachable sauce-aroma depth.' },
        ],
      },
      {
        branchName: 'Strong Aroma (Nongxiang 濃香型)',
        zhBranch: '濃香型（中溫大麴・百年泥窖・窖香濃郁）',
        terroirOrStyle: 'Sichuan’s multi-grain bold esters vs. Jianghuai’s soft mellow smoothness—representing ~70% of all Baijiu consumed.',
        flavorDNA: ['Ripe Pineapple Ester', 'Star Anise', 'Cellar Mud Richness', 'Mellow Velvet'],
        houses: [
          { name: 'Wuliangye 五糧液 (普五)', zhName: '四川宜賓五糧液（多糧濃香之王）', tier: 'Five-Grain Icon', signature: 'Sorghum, rice, glutinous rice, wheat & corn balanced into explosive fragrant richness.' },
          { name: 'Luzhou Laojiao 瀘州老窖 (國窖1573)', zhName: '四川瀘州老窖（單糧濃香鼻祖）', tier: '1573 Living Pits', signature: '100% single-sorghum fermented inside 450-year-old continuously active Ming Dynasty mud pits.' },
          { name: 'Yanghe 洋河 (夢之藍) & Jiannanchun 劍南春', zhName: '江蘇洋河 / 四川劍南春', tier: 'Jianghuai & Tang Heritage', signature: 'Smooth low-burn "Mianrou" Jianghuai softness (Yanghe) and brisk fragrant Sichuan poise.' },
        ],
      },
      {
        branchName: 'Light Aroma (Qingxiang 清香型) & Special Heritage',
        zhBranch: '清香型（地缸純淨）、鳳香、米香與紹興黃酒',
        terroirOrStyle: 'Clean buried-jar sorghum clarity free of mud-pit funk, plus ancient Shaoxing clay-jar Huangjiu.',
        flavorDNA: ['Crisp Green Apple', 'Pure Sorghum', 'Beeswax Sea-Jar', 'Aged Hazelnut Umami'],
        houses: [
          { name: 'Shanxi Fenjiu 山西汾酒 (青花汾)', zhName: '山西杏花村汾酒（1500 年清香鼻祖）', tier: 'Tang Dynasty Classic', signature: 'Buried ceramic-jar fermentation yielding crisp pea-flower and green-apple purity.' },
          { name: 'Kinmen Kaoliang 金門高粱酒', zhName: '台灣金門高粱（58% 坑道陳高）', tier: 'Taiwanese Icon', signature: 'Granite tunnel-aged pure sorghum with crystal clarity and sweet "Hui-gan" return.' },
          { name: 'Xifeng 西鳳 / Dongjiu 董酒 / Gu Yue Long Shan 古越龍山', zhName: '陝西西鳳 / 貴州董酒 / 紹興古越龍山黃酒', tier: 'Special Aromas & Huangjiu', signature: 'Beeswax-lined Jiu Hai (Xifeng), 130-herb herbal Baijiu (Dongjiu), and 10–30 YO Shaoxing Huadiao.' },
        ],
      },
    ],
  },

  // 7. COGNAC, ARMAGNAC & CALVADOS
  {
    id: 'french-brandy-lineage',
    title: 'French Brandy: Cognac Big Four, Artisans, Armagnac & Calvados',
    zhTitle: '法國白蘭地：干邑四大名家、酒農名廠、雅馬邑與蘋果白蘭地系譜',
    categoryId: 'brandy',
    countryOrScope: 'France (Cognac · Gascony · Normandy)',
    overview:
      'From the global luxury blending titans along the Charente River to tiny single-estate Premier Cru growers, rustic single-vintage Bas-Armagnac châteaux, and double-distilled Normandy orchard masters.',
    branches: [
      {
        branchName: 'Cognac Big Four (Global Blending Houses)',
        zhBranch: '干邑四大名家（世界級調和殿堂）',
        terroirOrStyle: 'Vast centuries-old Paradis cellars blending hundreds of eaux-de-vie across Grande & Petite Champagne, Borderies, and Fins Bois.',
        flavorDNA: ['Jasmine & Apricot', 'Saffron Rancio', 'Limousin Oak Silk', 'Borderies Violet'],
        houses: [
          { name: 'Hennessy 軒尼詩', zhName: '軒尼詩（XO 創始者）', founded: '1765', tier: 'Market Titan', signature: 'Created the XO category in 1870; rich, structured, spicy dark cacao & Paradis reserves.' },
          { name: 'Rémy Martin 人頭馬', zhName: '人頭馬（專注大小香檳區）', founded: '1724', tier: 'Fine Champagne Specialist', signature: 'Exclusively Grande & Petite Champagne grapes (Louis XIII blends up to 1,200 eaux-de-vie!).' },
          { name: 'Martell 馬爹利', zhName: '馬爹利（最古老大廠・邊林區專家）', founded: '1715', tier: 'Borderies Floral Silk', signature: 'Distills clear wine WITHOUT lees and ages in fine-grain Tronçais oak for violet elegance (Cordon Bleu).' },
          { name: 'Courvoisier 拿破崙', zhName: '拿破崙干邑', founded: '1828', tier: 'Imperial Elegance', signature: 'Supple, floral, candied-orange & gingerbread poise.' },
        ],
      },
      {
        branchName: 'Artisanal Grower Cognac, Bas-Armagnac & Calvados',
        zhBranch: '干邑酒農精品、雅馬邑與諾曼第卡爾瓦多斯',
        terroirOrStyle: 'Zero-additive natural cask expressions, single-vintage Gascon fire, and heirloom orchard apples.',
        flavorDNA: ['Unadulterated Cru Purity', 'Spiced Agen Prune', 'Tarte Tatin Apple', 'Single-Vintage Terroir'],
        houses: [
          { name: 'Delamain / Hine / Frapin / Tesseron / Pierre Ferrand', zhName: '德拉曼 / 御鹿 / 法樂檳 / 泰瑟隆', tier: 'Cognac Connoisseur Icons', signature: 'Pale dry XO-only purity (Delamain), Early-Landed Bristol aging (Hine), 100% single-estate Grande Champagne (Frapin).' },
          { name: 'Darroze / Château de Laubade / Domaine Boingnères', zhName: '達羅茲 / 勞巴德城堡（雅馬邑）', tier: 'Bas-Armagnac Masters', signature: 'Single-vintage, single-estate unblended Gascon prune & walnut masterpieces.' },
          { name: 'Adrien Camut / Christian Drouin / Roger Groult', zhName: '卡慕 / 杜安 / 格魯（蘋果白蘭地）', tier: 'Pays d’Auge Legends', signature: 'Ancient 15-to-40-year wood-fired orchard apple brandies rivaling top Cognac.' },
        ],
      },
    ],
  },

  // 8. AGAVE SPIRITS (TEQUILA & MEZCAL)
  {
    id: 'agave-nom-lineage',
    title: 'Mexican Agave: Additive-Free Tequila NOMs & Oaxacan Mezcal Maestros',
    zhTitle: '墨西哥龍舌蘭：無添加特基拉 NOM 酒廠與瓦哈卡梅茲卡爾大師系譜',
    categoryId: 'agave',
    countryOrScope: 'Mexico (Jalisco & Oaxaca)',
    overview:
      'Every legal Tequila bottle prints a 4-digit NOM distillery number—the ultimate secret key separating authentic brick-oven/tahona additive-free craft houses from industrial diffuser factories.',
    branches: [
      {
        branchName: 'Benchmark Additive-Free Craft Tequila Distilleries (NOMs)',
        zhBranch: '無添加傳統工藝特基拉酒廠（必記 NOM 編號）',
        terroirOrStyle: 'Brick-oven steamed, stone Tahona or gentle roller crushed, copper pot distilled—100% pure cooked agave with zero glycerin or caramel.',
        flavorDNA: ['Roasted Sweet Agave', 'Volcanic Minerality', 'Bright Citrus & Mint', 'Zero Additives'],
        houses: [
          { name: 'Fortaleza (NOM 1493 — Los Abuelos)', zhName: '福塔萊薩（薩烏薩家族傳承）', tier: 'Tequila Valley Cult King', signature: '100% brick oven + stone Tahona + wood-vat fermentation: creamy roasted olive, citrus & butter.' },
          { name: 'G4 / Terralta / Volans (NOM 1579 — El Pandillo)', zhName: 'G4 潘迪略酒廠（費利佩卡馬雷納）', tier: 'Highlands Innovator', signature: 'Rainwater & spring-water blends, mechanical Tahona, laser-clean mineral Highland precision.' },
          { name: 'Tequila Ocho (NOM 1474) & El Tesoro (NOM 1139)', zhName: '八號單一莊園 / 珍寶酒廠', tier: 'Single-Estate Terroir', signature: 'First vintage single-field ("Rancho") agave releases (Ocho) and iconic Tahona fiber distillation (El Tesoro).' },
          { name: 'Cascahuín (NOM 1123) & Siete Leguas (NOM 1120)', zhName: '卡斯卡溫 / 七里酒廠', tier: 'Heritage Benchmarks', signature: 'Legendary family-owned Tahona & roller masterpieces revered by bartenders worldwide.' },
        ],
      },
      {
        branchName: 'Artisanal & Ancestral Oaxacan Mezcal Houses',
        zhBranch: '瓦哈卡單一村落手工與陶罐古法梅茲卡爾',
        terroirOrStyle: 'Wild mountain agaves (Tobalá, Tepeztate, Arroqueño) and cultivated Espadín roasted in stone pits and distilled in copper or clay pots.',
        flavorDNA: ['Balanced Oak Smoke', 'Tropical Roasted Fruit', 'Clay-Pot Minerality', 'Wild Agave Biodiversity'],
        houses: [
          { name: 'Del Maguey (Single Village)', zhName: '德爾馬奎（單一村落先驅）', founded: '1995', tier: 'Mezcal Pioneer', signature: 'Introduced single-village terroir Mezcal (Chichicapa, San Luis del Río, Vida) to the global stage.' },
          { name: 'Real Minero & Lalocura (Santa Catarina Minas)', zhName: '皇家礦工 / 拉洛庫拉（陶罐古法派）', tier: 'Ancestral Clay-Pot Royalty', signature: '100% hand-mashed and distilled exclusively in fragile handmade clay pots for haunting floral minerality.' },
          { name: 'Rey Campero / Mezcal Vago / El Jolgorio', zhName: '田野之王 / 瓦戈 / 歡慶', tier: 'Wild Agave Specialists', signature: 'Transparent maestro-credited micro-lots showcasing rare 15–25 year wild mountain agaves.' },
        ],
      },
    ],
  },

  // 9. RUM & CANE SPIRITS
  {
    id: 'rum-styles-lineage',
    title: 'Rum & Cane Spirits: English, French Agricole & Spanish/Latin Lineages',
    zhTitle: '蘭姆酒與甘蔗烈酒：英式壺式、法式農業與西式索雷拉三大系譜',
    categoryId: 'rum',
    countryOrScope: 'Caribbean & Latin America',
    overview:
      'Colonial distillation history split sugarcane spirits into three enduring stylistic worlds: heavy molasses pot-still rums (British islands), fresh cane-juice AOC rums (French islands & Brazil), and crisp/smooth column rums (Spanish-heritage nations).',
    branches: [
      {
        branchName: 'English-Heritage Pot & Blended Rums',
        zhBranch: '英式壺式與厚重風格（巴貝多・牙買加・蓋亞那）',
        terroirOrStyle: 'Molasses base, copper pot stills & historic wooden stills, zero added sugar among purist houses, deep tropical oak.',
        flavorDNA: ['Toasted Coconut Oak', 'Jamaican Ester Funk', 'Demerara Muscovado', 'Dry Spice'],
        houses: [
          { name: 'Foursquare & Mount Gay (Barbados)', zhName: '四方酒廠 / 凱旋山（1703）', tier: 'Barbados Purists', signature: 'Richard Seale’s zero-additive Exceptional Cask Series (Foursquare) and world’s oldest distillery (Mount Gay).' },
          { name: 'Hampden Estate / Worthy Park / Appleton (Jamaica)', zhName: '漢普頓莊園 / 沃西公園 / 雅培頓', tier: 'Jamaican Funk Masters', signature: 'Wild dunder high-ester pot-still legends (Hampden) and refined Nassau Valley blends (Appleton).' },
          { name: 'El Dorado / Demerara Distillers (Guyana)', zhName: '黃金國（百年木製蒸餾器）', tier: 'Living Museum Stills', signature: 'Operates Earth’s last surviving 18th-century wooden Port Mourant & Versailles pot stills.' },
        ],
      },
      {
        branchName: 'French AOC Agricole & Brazilian Cachaça',
        zhBranch: '法式甘蔗汁農業蘭姆酒與巴西卡夏莎',
        terroirOrStyle: '100% fresh-pressed sugarcane juice fermented within 24 hours; vibrant grassy terroir aged in French oak or native Amazonian timber.',
        flavorDNA: ['Fresh Cut Sugarcane', 'White Pepper', 'French Limousin Oak', 'Amburana Cinnamon'],
        houses: [
          { name: 'Rhum J.M / Neisson / Clément / Saint James', zhName: 'J.M / 內森 / 克萊門特（馬丁尼克）', tier: 'AOC Martinique Icons', signature: 'Volcanic Mt. Pelée cane elegance (J.M) and legendary artisanal tiny-batch organic distillery (Neisson).' },
          { name: 'Clairin (Haiti) & Barbancourt', zhName: '海地克萊林 / 巴班庫爾', tier: 'Haitian Heritage', signature: 'Raw wild-fermented village spirits (Clairin) and double-pot Cognac-aged 15 YO elegance.' },
          { name: 'Avuá / Novo Fogo / Weber Haus (Brazil)', zhName: '巴西手工銅壺卡夏莎名廠', tier: 'Cachaça de Alambique', signature: 'Single-wood bottlings highlighting native Amburana, Balsamo, Tapinhoã & Jequitibá barrels.' },
        ],
      },
      {
        branchName: 'Spanish-Heritage Column & Solera Rums',
        zhBranch: '西式柱式蒸餾與索雷拉柔順風格',
        terroirOrStyle: 'Light, smooth continuous column distillates—from crisp silver Cuban cocktail rums to lush mahogany mountain-aged Soleras.',
        flavorDNA: ['Crisp Dry Silver', 'Vanilla Caramel', 'Dark Cacao', 'Velvet Smoothness'],
        houses: [
          { name: 'Havana Club (Cuba) & Don Q (Puerto Rico)', zhName: '哈瓦那俱樂部 / 唐Q', tier: 'Classic Cocktail Pillars', signature: 'Dry crisp white & 7-year Cuban classics defining authentic Daiquiris and Mojitos.' },
          { name: 'Ron Zacapa (Guatemala) / Diplomático (Venezuela) / Flor de Caña (Nicaragua)', zhName: '薩卡帕 / 外交官 / 甘蔗之花', tier: 'Latin Sipping Stars', signature: 'Cloud-forest Solera cane-honey opulence (Zacapa), lush cacao sweetness (Diplomático), and dry volcanic smoothness (Flor de Caña).' },
        ],
      },
    ],
  },

  // 10. TRAPPIST BEER & ICONIC BOTANICAL LIQUEURS
  {
    id: 'monastic-beer-liqueur-lineage',
    title: 'Monastic Abbeys: Trappist Breweries & Century-Old Liqueur Houses',
    zhTitle: '修道院啤酒與百年草本利口酒：特拉普酒廠與歐陸藥房系譜',
    categoryId: 'beer-cider',
    countryOrScope: 'Belgium · France · Italy · Netherlands',
    overview:
      'Medieval monasteries preserved both brewing science and herbal alchemy—giving birth to the strictly certified Authentic Trappist Breweries alongside Europe’s guarded apothecary liqueurs and Amari.',
    branches: [
      {
        branchName: 'Authentic Trappist Breweries (ATP)',
        zhBranch: '世界正統特拉普修道院酒廠',
        terroirOrStyle: 'Brewed inside active Cistercian Trappist monasteries under monk supervision; bottle-conditioned dark fruit & spice perfection.',
        flavorDNA: ['Stewed Black Fig', 'Belgian Candi Sugar', 'Clove & Banana Esters', 'Cellar Ageability'],
        houses: [
          { name: 'Westvleteren (St. Sixtus Abbey)', zhName: '西佛萊特倫（W12 傳說之王）', founded: '1838', tier: 'Sold Only at Abbey Gate', signature: 'Westvleteren 12 Quadrupel—repeatedly voted the world’s greatest beer.' },
          { name: 'Rochefort (Notre-Dame de Saint-Rémy)', zhName: '羅斯福修道院（6/8/10 號）', founded: '1595', tier: 'Dark Strong Benchmark', signature: 'Rochefort 10 delivers brooding fig, dark cocoa, and velvety port-like complexity.' },
          { name: 'Orval / Chimay / Westmalle', zhName: '奧瓦爾 / 奇美 / 西麥爾', founded: '1836–1931', tier: 'Trappist Pillars', signature: 'Dry Brettanomyces wild-hopped amber wonder (Orval), pioneering Chimay Blue, and inventor of the Tripel style (Westmalle).' },
          { name: 'La Trappe (Netherlands) / Tynt Meadow (UK) / Tre Fontane (Italy)', zhName: '荷蘭・英國・義大利修道院', tier: 'International Trappists', signature: 'Oak-aged Quadrupels (La Trappe), English dark-chocolate Trappist (Tynt Meadow), eucalyptus-kissed Roman abbey ale.' },
        ],
      },
      {
        branchName: 'Historic European Liqueur & Amaro Dynasties',
        zhBranch: '歐洲百年草本修道院酒與義式苦酒世家',
        terroirOrStyle: 'Secret 17th–19th century herbal manuscripts spanning 55% alpine chlorophyll elixirs to Venetian bittersweet aperitivos.',
        flavorDNA: ['130 Alpine Herbs', 'Gentian & Cinchona', 'Blood Orange Bitter', 'Menthol & Saffron'],
        houses: [
          { name: 'Chartreuse (Carthusian Monks, Voiron)', zhName: '夏翠絲（130 種草本翡翠酒）', founded: '1605/1764', tier: 'Monastic Apex', signature: 'Only two monks know the full recipe; naturally green, 55% ABV, evolves for decades in bottle.' },
          { name: 'Campari / Aperol / Carpano Antica Formula', zhName: '金巴利 / 艾普羅 / 卡帕諾香艾酒', founded: '1786–1919', tier: 'Italian Aperitivo Triad', signature: 'Invented modern Vermouth (Carpano 1786), the Negroni (Campari), and Venetian Spritz (Aperol).' },
          { name: 'Fernet-Branca / Amaro Nonino / Averna / Montenegro', zhName: '費爾內布蘭卡 / 諾尼諾 / 阿維納', founded: '1845–1992', tier: 'Italian Amaro Spectrum', signature: 'From fierce 27-herb menthol Fernet to silky Grappa-based Nonino and Sicilian caramel-citrus Averna.' },
          { name: 'Bénédictine / Cointreau / Grand Marnier', zhName: '廊酒 / 君度橙酒 / 柑曼怡', founded: '1849–1880', tier: 'French Cocktail Classics', signature: 'Honeyed herbal abbey warmth (Bénédictine), crystal orange oil (Cointreau), and Cognac-based bitter orange (Grand Marnier).' },
        ],
      },
    ],
  },

  // ================= 11. IRISH, TAIWANESE, INDIAN & TASMANIAN WORLD WHISKY =================
  {
    id: 'irish-taiwan-world-whisky',
    categoryId: 'whisky',
    title: 'New World & Irish Whisky: Ireland, Taiwan, India & Tasmania',
    zhTitle: '愛爾蘭、台灣、印度與澳洲新世界威士忌系譜',
    countryOrScope: 'Ireland · Taiwan · India · Australia · Wales · Nordic',
    overview:
      'Beyond Scotland, Japan, and Kentucky lies an explosive global renaissance: Ireland’s silky triple-distilled Single Pot Still tradition, Taiwan’s humid subtropical sherry-cask marvels, India’s monsoon-aged high-malt titans, and Tasmania’s small-cask single-barrel world champions.',
    branches: [
      {
        branchName: 'Ireland — Triple-Distilled Single Pot Still & Malt',
        zhBranch: '愛爾蘭壺式與麥芽威士忌支系',
        terroirOrStyle: 'Signature mash of malted + unmalted barley triple-distilled in giant copper pot stills for creamy orchard oiliness and crisp pepper spice.',
        flavorDNA: ['Creamy Shortbread', 'Green Orchard Apple', 'White Pepper', 'Sherry Pot Still'],
        houses: [
          { name: 'Midleton (Redbreast / Green & Yellow Spot / Jameson)', zhName: '米德爾頓（知更鳥／綠黃點／尊美醇）', founded: '1825', tier: 'Cork Single Pot Still Throne', signature: 'Home of Ireland’s iconic Redbreast 12/15, wine-finished Spot range, and global powerhouse Jameson.' },
          { name: 'Bushmills (Northern Ireland)', zhName: '布什米爾', founded: '1608', tier: 'Oldest Licensed Distillery', signature: 'Triple-distilled 100% malted barley Single Malts (16 YO Three Wood & 21 YO Madeira Finish).' },
          { name: 'Teeling & Waterford / Kilbeggan', zhName: '帝霖與沃特福德新世代', founded: '2015 / 1757', tier: 'Dublin Revival & Single Farm Terroir', signature: 'Revived Dublin pot-still distilling with rum/wine finishes and single-farm barley terroir.' },
        ],
      },
      {
        branchName: 'Taiwan — Subtropical Yilan & Nantou Masters',
        zhBranch: '台灣亞熱帶熟成威士忌支系',
        terroirOrStyle: 'High summer heat & humidity yield 10–12% Angel’s Share and hyper-rapid tropical fruit & Spanish oak extraction.',
        flavorDNA: ['Dried Longan', 'Tropical Mango', 'Oloroso Velvet', 'Vinho Barrique'],
        houses: [
          { name: 'Kavalan (King Car, Yilan)', zhName: '噶瑪蘭威士忌（宜蘭）', founded: '2005', tier: 'World Whiskies Awards Legend', signature: 'Solist Vinho Barrique, Solist Oloroso & Port single casks drawing Snow Mountain spring water.' },
          { name: 'Omar (TTL Nantou Distillery)', zhName: '南投酒廠 Omar 威士忌', founded: '2008', tier: 'Taiwanese Fruit-Cask Pioneer', signature: 'World-unique lychee-liqueur, plum-liqueur, and black-queen wine-cask finishes plus bold sherry malts.' },
        ],
      },
      {
        branchName: 'India, Tasmania & Europe — Emerging Global Champions',
        zhBranch: '印度、澳洲塔斯馬尼亞與歐陸新星支系',
        terroirOrStyle: 'Bangalore monsoon elevation (12–15% evaporation!), pristine Tasmanian barley & small French oak casks, plus Welsh Faraday stills.',
        flavorDNA: ['Indian Spice & Peat', 'Tasmanian French Oak', 'Madeira Fruit', 'Nordic Rye'],
        houses: [
          { name: 'Amrut & Paul John / Indri (India)', zhName: '印度阿穆特／保羅約翰／英德瑞', founded: '1948 / 2008', tier: 'Subcontinent Single Malt Pioneers', signature: 'Amrut Fusion (Himalayan + Scottish peated barley), Goan coastal Paul John, and triple-cask Indri.' },
          { name: 'Sullivans Cove, Lark & Starward (Australia)', zhName: '澳洲蘇利文灣／拉克／星向', founded: '1994', tier: 'Tasmanian & Melbourne Wine-Cask Kings', signature: 'Sullivans Cove shocked Scotland by winning World’s Best Single Malt; Starward ages in red-wine barrels.' },
          { name: 'Penderyn (Wales) & Mackmyra / Kyrö (Nordic)', zhName: '威爾斯潘德林與北歐威士忌', founded: '2000', tier: 'Celtic & Nordic Innovators', signature: 'Penderyn Madeira-finish Faraday single malt and Finland’s Kyrö 100% malted rye whisky.' },
        ],
      },
    ],
  },

  // ================= 12. ITALY, SPAIN & GERMANY GRAND WINE TERROIRS =================
  {
    id: 'italian-spanish-german-wine',
    categoryId: 'wine',
    title: 'Old World Masters: Italy, Spain & Germany Grand Terroirs',
    zhTitle: '義大利、西班牙與德國經典產區與名莊系譜',
    countryOrScope: 'Italy · Spain · Germany · Austria',
    overview:
      'Beyond France, Europe’s greatest terroir hierarchies are anchored by Piedmont’s Nebbiolo fog, Tuscany’s Sangiovese & coastal Super Tuscans, Spain’s timeless Ribera del Duero & Rioja, and Germany’s vertical Mosel blue-slate Riesling cliffs.',
    branches: [
      {
        branchName: 'Italy — Piedmont (Barolo/Barbaresco), Tuscany & Veneto',
        zhBranch: '義大利皮埃蒙特、托斯卡尼與威尼托名莊支系',
        terroirOrStyle: 'From pale rose-and-tar Barolo Nebbiolo and bright Brunello Sangiovese to coastal Bolgheri Bordeaux blends and dried-grape Amarone.',
        flavorDNA: ['Rose & Tar', 'Marasca Cherry', 'Coastal Rosemary', 'Raisin Amarone'],
        houses: [
          { name: 'Gaja / Giacomo Conterno / Bruno Giacosa', zhName: '嘉雅／孔特諾／賈科薩（皮埃蒙特三巨頭）', founded: '1859', tier: 'Barolo & Barbaresco Royalty', signature: 'Defined single-vineyard Nebbiolo immortality—Monfortino Riserva and Barbaresco Sorì Tildìn.' },
          { name: 'Tenuta San Guido (Sassicaia) / Ornellaia / Antinori (Tignanello)', zhName: '西施佳雅／歐納拉雅／天娜（超級托斯卡尼）', founded: '1968 / 1971', tier: 'Super Tuscan & Bolgheri Legends', signature: 'Rebel Tuscan estates uniting coastal Mediterranean herbs with First-Growth-rivaling Cabernet & Sangiovese.' },
          { name: 'Biondi-Santi (Brunello) & Quintarelli (Amarone)', zhName: '碧安帝山迪與昆達瑞利', founded: '1888', tier: 'Montalcino & Valpolicella Benchmarks', signature: 'Invented 100%-Sangiovese Brunello di Montalcino and hand-labeled dried-grape Amarone masterpieces.' },
        ],
      },
      {
        branchName: 'Spain — Ribera del Duero, Rioja & Priorat',
        zhBranch: '西班牙杜羅河岸、里奧哈與普里奧拉托支系',
        terroirOrStyle: 'High-altitude continental Tempranillo aged in American or French oak plus ancient-slate Garnacha & Cariñena.',
        flavorDNA: ['Coconut Dill Oak', 'Blackberry Graphite', 'Dried Fig Leather', 'Llicorella Slate'],
        houses: [
          { name: 'Vega Sicilia (Único) & Dominio de Pingus', zhName: '貝加西西里亞（酒王）與平古斯', founded: '1864', tier: 'Spain’s First Growths (Ribera del Duero)', signature: 'Vega Sicilia Único ages 10 years before release; Peter Sisseck’s Pingus crafts tiny biodynamic old-vine icons.' },
          { name: 'López de Heredia (Viña Tondonia) & Marqués de Murrieta', zhName: '洛佩茲赫雷迪亞與慕瑞塔侯爵（里奧哈）', founded: '1877', tier: 'Traditional Rioja Gran Reserva', signature: 'Unchanged 19th-century oak-vat aging yielding silky leather, sour cherry, and golden white Gran Reservas.' },
          { name: 'Álvaro Palacios (L’Ermita) & Clos Mogador', zhName: '普里奧拉托膜拜名莊', founded: '1989', tier: 'Priorat DOCa Steep Slate', signature: 'Revived ancient terraced llicorella slate vines into electric, mineral-charged Garnacha icons.' },
        ],
      },
      {
        branchName: 'Germany & Austria — Mosel, Rheingau & Wachau Riesling',
        zhBranch: '德國摩澤爾、萊茵高與奧地利瓦豪河谷麗絲玲支系',
        terroirOrStyle: 'Steep river cliffs (up to 70° slope!) reflecting sunlight onto blue and red Devonian slate for unmatched sweet-acid electricity.',
        flavorDNA: ['Blue Slate Petrol', 'White Peach', 'Candied Lime', 'Immortal Acidity'],
        houses: [
          { name: 'Egon Müller (Scharzhofberger)', zhName: '伊慕酒莊（德國麗絲玲之王）', founded: '1797', tier: 'World’s Most Valuable White Wine', signature: 'Saar slate Kabinett, Spätlese & Trockenbeerenauslese commanding auction records for crystalline purity.' },
          { name: 'Joh. Jos. Prüm & Dr. Loosen (Mosel)', zhName: '普朗酒莊與露森博士', founded: '1911', tier: 'Wehlener Sonnenuhr & Bernkastel Icons', signature: 'Delicate 8% ABV slate-infused peach & lime elixirs that stay youthful for 40+ years.' },
          { name: 'F.X. Pichler & Domaine Wachau (Austria)', zhName: '奧地利瓦豪頂級名莊', founded: '1898', tier: 'Grüner Veltliner & Dry Riesling Smaragd', signature: 'White-pepper, wet-granite Danube dry whites rivaling Grand Cru Burgundy.' },
        ],
      },
    ],
  },

  // ================= 13. CHAMPAGNE GRANDES MARQUES, GROWERS & WORLD SPARKLING =================
  {
    id: 'champagne-sparkling-lineage',
    categoryId: 'sparkling',
    title: 'Champagne Grandes Marques, Growers & World Sparkling',
    zhTitle: '香檳名莊、獨立小農香檳（RM）與世界氣泡酒系譜',
    countryOrScope: 'Champagne · Franciacorta · Penedès · Veneto · England',
    overview:
      'Trace the dual soul of Champagne—historic Grandes Marques (NM) blending dozens of Grand Cru villages for timeless luxury versus independent Grower Champagnes (RM) expressing single chalk plots—plus Italy’s Franciacorta, Spain’s Corpinnat Cava, and Southern England’s chalk-belt fizz.',
    branches: [
      {
        branchName: 'Champagne Grandes Marques (Prestige Cuvées — NM)',
        zhBranch: '香檳大名莊旗艦年份酒系（NM）',
        terroirOrStyle: 'Multi-village Grand Cru blending, oak or steel vinification, and 7–12+ years resting sur lie inside ancient Roman chalk crayères.',
        flavorDNA: ['Toasted Brioche', 'Roasted Hazelnut', 'Chalk Salinity', 'Pinpoint Mousse'],
        houses: [
          { name: 'Louis Roederer (Cristal) & Krug', zhName: '路易王妃水晶香檳與庫克香檳', founded: '1776 / 1843', tier: 'Tsar’s Crystal & Oak-Fermented Kings', signature: 'Biodynamic Cristal purity and Krug’s symphonic multi-vintage oak-fermented opulence.' },
          { name: 'Dom Pérignon / Salon / Ruinart', zhName: '香檳王／沙龍白中白／瑞納特', founded: '1729 / 1905', tier: 'Vintage & Blanc de Blancs Pinnacles', signature: 'Dom Pérignon smoky vintage silk, rare single-village Salon Le Mesnil, and oldest house Ruinart.' },
          { name: 'Bollinger (La Grande Année) & Pol Roger (Winston Churchill)', zhName: '堡林爵與寶祿爵（黑皮諾王者）', founded: '1829 / 1849', tier: 'Pinot Noir Powerhouses', signature: 'Rich oak-fermented Bollinger apple-brioche muscle and Churchill’s lifelong favorite Pol Roger.' },
        ],
      },
      {
        branchName: 'Grower Champagnes (Récoltant-Manipulant — RM)',
        zhBranch: '獨立小農香檳革命支系（RM）',
        terroirOrStyle: 'Single-village farmer-winemakers embracing organic farming, perpetual soleras, low dosage, and Burgundian vineyard terroir.',
        flavorDNA: ['Single-Plot Chalk', 'Oxidative Solera', 'Zero Dosage', 'Burgundian Depth'],
        houses: [
          { name: 'Jacques Selosse (Avize)', zhName: '雅克・塞洛斯（小農香檳教父）', founded: '1949', tier: 'Cult Grower Legend', signature: 'Anselme Selosse revolutionized Champagne with Burgundian barrels and oxidative solera Blanc de Blancs (Initial / Substance).' },
          { name: 'Egly-Ouriet & Pierre Péters / Agrapart', zhName: '埃格利烏里耶與彼得斯（名村小農）', founded: '1930 / 1919', tier: 'Ambonnay Pinot & Le Mesnil Chardonnay', signature: 'Egly-Ouriet’s profound Ambonnay Pinot Noir and Pierre Péters’ laser-pure Le Mesnil Les Chétillons.' },
        ],
      },
      {
        branchName: 'World Traditional & Tank Sparkling Terroirs',
        zhBranch: '世界經典氣泡酒產區支系（義／西／英）',
        terroirOrStyle: 'Italy’s alpine Metodo Classico & Prosecco hills, Catalonia’s long-aged Corpinnat, and Southern England’s shared Champagne chalk vein.',
        flavorDNA: ['Alpine Peach', 'Xarel·lo Fennel', 'Sussex Green Apple', 'Fine Lees'],
        houses: [
          { name: 'Ca’ del Bosco & Bellavista (Franciacorta) / Bisol (Prosecco)', zhName: '義大利法蘭琪亞柯達與瓦爾多比亞代內', founded: '1968', tier: 'Italian Sparkling Royalty', signature: 'Lombardy’s silky Franciacorta DOCG traditional fizz and Cartizze hillside Prosecco Superiore.' },
          { name: 'Gramona & Recaredo (Corpinnat / Cava, Spain)', zhName: '西班牙頂級長陳釀卡瓦（Corpinnat）', founded: '1881 / 1924', tier: '5–10 Year Brut Nature Masters', signature: 'Organic Xarel·lo traditional-method sparkling aged 50–120+ months on cork!' },
          { name: 'Nyetimber & Gusbourne (Sussex/Kent, England)', zhName: '英國南岸白堊土氣泡酒', founded: '1988', tier: 'English Chalk-Belt Champions', signature: 'Same Paris-Basin chalk geology as Champagne—beating top French houses in blind tastings.' },
        ],
      },
    ],
  },

  // ================= 14. GLOBAL GIN, VODKA, AQUAVIT & ANISE HOUSES =================
  {
    id: 'world-gin-vodka-botanicals',
    categoryId: 'gin',
    title: 'Global Gin, Vodka, Aquavit & Mediterranean Anise Houses',
    zhTitle: '全球琴酒、伏特加、北歐生命之水與茴香烈酒系譜',
    countryOrScope: 'UK · Japan · Hong Kong · Germany · Poland · Norway · Mediterranean',
    overview:
      'From crisp copper-pot London Dry giants and Asian yuzu/champaca craft gins to terroir-driven Polish rye & potato vodkas, equator-voyaged Norwegian Aquavit, and Mediterranean louche-forming Anise legends.',
    branches: [
      {
        branchName: 'London Dry & New Western European Gins',
        zhBranch: '倫敦乾琴酒與歐洲新派草本琴酒支系',
        terroirOrStyle: 'Strict redistilled juniper-citrus purity versus regional botanical micro-distilling (Islay, Black Forest, Scotland).',
        flavorDNA: ['Piney Juniper', 'Whole Grapefruit', 'Black Forest Spruce', 'Cucumber & Rose'],
        houses: [
          { name: 'Tanqueray (No. TEN) & Sipsmith / Beefeater', zhName: '坦奎利／希普史密斯／英人琴酒', founded: '1830 / 2009', tier: 'London Dry Standard Bearers', signature: 'Tiny Still #10 fresh whole-grapefruit radiance and Sipsmith’s 2009 copper-pot London craft revival.' },
          { name: 'Monkey 47 (Germany) & Hendrick’s / The Botanist (Scotland)', zhName: '黑森林猴王 47／亨利爵士／布萊迪植物學家', founded: '1999 / 2010', tier: 'Modern Botanical Icons', signature: '47 Black Forest botanicals, rose-cucumber Carter-Head infusions, and 22 wild foraged Islay herbs.' },
        ],
      },
      {
        branchName: 'Asian Craft Gins — Japan, Hong Kong & Singapore',
        zhBranch: '亞洲風土工藝琴酒支系（日本／香港／新加坡）',
        terroirOrStyle: 'Replacing Western juniper dominance with Kyoto yuzu, Uji gyokuro tea, sakura, Cantonese white champaca, and aged tangerine peel.',
        flavorDNA: ['Kyoto Yuzu', 'White Champaca 白蘭花', 'Sansho Pepper', 'Aged Chenpi 陳皮'],
        houses: [
          { name: 'KI NO BI (Kyoto) & Suntory Roku (Osaka)', zhName: '京都季之美與三得利六（Roku）琴酒', founded: '2016 / 2017', tier: 'Japanese Craft Gin Benchmarks', signature: 'Rice-spirit Kyoto yuzu & hinoki six-element blending alongside Suntory’s 6-season sakura & sencha gin.' },
          { name: 'Perfume Trees (白蘭樹下) & Two Moons (Hong Kong) / Brass Lion (SG)', zhName: '香港白蘭樹下／兩月亮與新加坡銅獅', founded: '2018 / 2019', tier: 'Cantonese & Tropical Asian Craft', signature: 'World-acclaimed Hong Kong gins distilling fragrant white champaca, Longjing tea, sandalwood, and 15-year Chenpi.' },
        ],
      },
      {
        branchName: 'Terroir Vodkas, Nordic Aquavit & Mediterranean Anise',
        zhBranch: '風土伏特加、北歐阿夸維特與地中海茴香支系',
        terroirOrStyle: 'Pure rye, potato, rice, and wheat spirits alongside caraway-dill sherry-oak Aquavit and milky-louche Absinthe, Pastis, Ouzo & Rakı.',
        flavorDNA: ['Rye White Pepper', 'Creamy Potato', 'Caraway & Dill', 'Star Anise Louche'],
        houses: [
          { name: 'Belvedere & Chopin (Poland) / Grey Goose (FR) / Haku (JP)', zhName: '雪樹／蕭邦／灰雁／三得利白（Haku）', founded: '1993 / 1997', tier: 'Raw-Material Terroir Vodkas', signature: 'Prove vodka’s raw material matters: Polish rye pepper, creamy Stobrawa potato, French wheat, and bamboo-filtered Japanese rice.' },
          { name: 'Linie (Norway) & Aalborg / O.P. Anderson (Nordic)', zhName: '挪威線性阿夸維特與丹麥／瑞典生命之水', founded: '1805 / 1846', tier: 'Scandinavian Caraway & Sherry Oak', signature: 'Linie crosses the Equator twice at sea inside Oloroso sherry casks; Aalborg & O.P. Anderson define Nordic smørrebrød.' },
          { name: 'Pernod Absinthe / Ricard Pastis / Yeni Rakı / Ouzo Plomari', zhName: '佩諾苦艾酒／里卡茴香／土耳其拉基／希臘烏佐', founded: '1805 / 1932', tier: 'Mediterranean Louche Legends', signature: 'Green-fairy alpine wormwood and sun-drenched coastal grape-anise rituals.' },
        ],
      },
    ],
  },

  // ================= 15. PORT, SHERRY, MADEIRA & MARSALA CENTURY HOUSES =================
  {
    id: 'fortified-iberian-islands',
    categoryId: 'fortified',
    title: 'Fortified Royalty: Port, Sherry, Madeira & Marsala Houses',
    zhTitle: '世界世紀加烈酒莊系譜：波特、雪莉、馬德拉與瑪薩拉',
    countryOrScope: 'Douro (Portugal) · Jerez (Spain) · Madeira Island · Sicily',
    overview:
      'Discover the immortal fortified cellars of Iberia and Sicily—where 300-year-old British-Portuguese Port lodges, living flor-yeast Jerez Soleras, volcanic heated Madeira attics, and Sicilian perpetuum Marsala create century-proof elixirs.',
    branches: [
      {
        branchName: 'Douro Valley & Vila Nova de Gaia — Port Lodges',
        zhBranch: '葡萄牙杜羅河谷與蓋亞波特酒莊支系',
        terroirOrStyle: 'Foot-trodden Touriga Nacional & Touriga Franca in granite lagares; bottle-aged Vintage Port vs oxidative pipe-aged Tawny.',
        flavorDNA: ['Crushed Blackberry', 'Toasted Almond Tawny', 'Seville Orange', 'Violet & Cacao'],
        houses: [
          { name: 'Taylor Fladgate & Fonseca (The Fladgate Partnership)', zhName: '泰勒與豐塞卡波特酒莊', founded: '1692 / 1815', tier: 'Benchmark Tawny & Vintage Royalty', signature: 'Taylor’s structured backbone and 20/30/40-Year Tawny gold standard; Fonseca’s opulent voluptuous Vintage fruit.' },
          { name: 'Graham’s / Dow’s / Warre’s (Symington Family)', zhName: '格拉漢／道斯／華倫（辛明頓家族）', founded: '1820 / 1798', tier: 'Douro Valley Family Custodians', signature: 'Graham’s plush sweet Six Grapes & 20 YO Tawny; Dow’s drier dark-chocolate mineral precision.' },
          { name: 'Quinta do Noval (Nacional) & Niepoort', zhName: '諾瓦爾酒莊（國寶園）與尼波特', founded: '1715 / 1842', tier: 'Single-Quinta Ungrafted Icons', signature: 'Ungrafted pre-phylloxera Nacional vines producing Earth’s most coveted Vintage Port; Niepoort’s cult Colheitas.' },
        ],
      },
      {
        branchName: 'Jerez-Xérès-Sherry & Montilla-Moriles (Andalusia)',
        zhBranch: '西班牙赫雷斯雪莉酒與索雷拉系統支系',
        terroirOrStyle: 'Chalk-white Albariza soil + fractional Solera blending under living biological flor yeast (Fino/Manzanilla) or oxidative air (Oloroso/Amontillado).',
        flavorDNA: ['Saline Flor Almond', 'Hazelnut Amontillado', 'Walnut Oloroso', 'Sun-Dried PX Fig'],
        houses: [
          { name: 'González Byass (Tío Pepe) & Emilio Lustau', zhName: '岡薩雷斯比亞斯（提歐佩佩）與盧斯圖', founded: '1835 / 1896', tier: 'Jerez Almacenista & En Rama Masters', signature: 'Tío Pepe En Rama unfiltered living Fino and Lustau’s rare single-cellar Almacenista treasures.' },
          { name: 'Valdespino / Bodegas Tradición / Equipo Navazos', zhName: '瓦爾德斯皮諾／傳統酒莊／納瓦索斯', founded: '1430 / 1998', tier: 'VORS 30+ Year & Single-Vineyard Cults', signature: 'Single-vineyard Inocente Fino, strictly 30-year+ VORS Oloroso/Amontillado, and legendary La Bota numbered casks.' },
        ],
      },
      {
        branchName: 'Madeira Island & Sicilian Marsala — Immortal Heat-Aged Wines',
        zhBranch: '馬德拉島百年不壞酒與西西里瑪薩拉支系',
        terroirOrStyle: 'Volcanic Atlantic slopes heated naturally in sun-warmed canteiro lofts (Sercial dry → Verdelho → Bual → Malmsey lush) + Sicilian Perpetual Marsala.',
        flavorDNA: ['Burnt Toffee', 'Volcanic Lime Acid', 'Roasted Espresso', 'Century Longevity'],
        houses: [
          { name: 'Blandy’s / Barbeito / D’Oliveiras (Madeira)', zhName: '布蘭迪／巴貝托／多利韋拉（馬德拉三雄）', founded: '1811 / 1850', tier: '100-Year Frasqueira Legends', signature: 'Literally indestructible—1850–1920 vintage Frasqueiras stay vibrant for months even AFTER opening the bottle!' },
          { name: 'Marco De Bartoli (Vecchio Samperi) & Florio (Marsala)', zhName: '馬可德巴托利與弗洛里奧（西西里瑪薩拉）', founded: '1833 / 1978', tier: 'Artisanal Unfortified & Vergine Marsala', signature: 'Rescued authentic dry Sicilian Grillo perpetuum Marsala from cheap cooking-wine stereotypes.' },
        ],
      },
    ],
  },
];
