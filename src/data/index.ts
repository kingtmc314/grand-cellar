import { ALCOHOLS_PART_1 } from './alcoholsPart1';
import { ALCOHOLS_PART_2 } from './alcoholsPart2';
import { ALCOHOLS_PART_3 } from './alcoholsPart3';
import { ALCOHOLS_PART_4 } from './alcoholsPart4';
import { ALCOHOLS_PART_5 } from './alcoholsPart5';
import { ALCOHOLS_PART_6 } from './alcoholsPart6';
import { CATEGORIES_PART_1, MASTER_FAMILIES } from './categoriesPart1';
import { CATEGORIES_PART_2, GLOBAL_FOUNDATIONS } from './categoriesPart2';
import { CATEGORIES_PART_3 } from './categoriesPart3';
import { hydrateNamedBottles } from './namedBottlingBuilder';
import { NAMED_WHISKY_AND_BRANDY } from './namedBottlingsPart1';
import { NAMED_WINE_SAKE_BAIJIU } from './namedBottlingsPart2';
import { NAMED_AGAVE_RUM_GIN_BEER_LIQUEUR } from './namedBottlingsPart3';
import { NAMED_VERTICAL_EXPANSION } from './namedBottlingsPart4';
import { NAMED_WORLD_WHISKY_AND_WINE_PART_5 } from './namedBottlingsPart5';
import { NAMED_GLOBAL_SPECIALISTS_PART_6 } from './namedBottlingsPart6';
import { REAL_PHOTO_META } from './realPhotos';
import { WORLD_LEXICON } from './worldLexicon';
import { assetUrl } from '../utils/assets';
import type { AlcoholItem, CategoryId, CategoryKnowledge } from '../types/alcohol';

export { MASTER_FAMILIES, GLOBAL_FOUNDATIONS, WORLD_LEXICON, REAL_PHOTO_META };

const CATEGORY_REAL_HERO: Record<CategoryId, string> = {
  whisky: '/images/real/macallan-15-double-cask.jpg',
  gin: '/images/real/suntory-roku-gin.jpg',
  vodka: '/images/real/belvedere-vodka.jpg',
  'anise-aquavit': '/images/real/linie-aquavit-norway.jpg',
  wine: '/images/real/chateau-lafite-rothschild.jpg',
  sparkling: '/images/real/dom-perignon.jpg',
  'beer-cider': '/images/real/westvleteren-12.jpg',
  'cider-fruit': '/images/real/choya-extra-years.jpg',
  'sake-shochu': '/images/real/dassai-23.jpg',
  'shochu-soju': '/images/real/mori-izo-imo-shochu.jpg',
  baijiu: '/images/real/kweichow-moutai-feitian.jpg',
  agave: '/images/real/clase-azul-reposado.jpg',
  rum: '/images/real/diplomatico-reserva.jpg',
  brandy: '/images/real/remy-martin-louis-xiii.jpg',
  fortified: '/images/real/taylors-20-tawny.jpg',
  'bitters-amaro': '/images/real/aperol-aperitivo.jpg',
  liqueurs: '/images/real/cointreau-triple-sec.jpg',
  'ancient-indigenous': '/images/real/ethiopian-tej.jpg',
};

export const CATEGORIES: CategoryKnowledge[] = [
  ...CATEGORIES_PART_1,
  ...CATEGORIES_PART_2,
  ...CATEGORIES_PART_3,
].map((cat) => ({
  ...cat,
  heroImage: assetUrl(CATEGORY_REAL_HERO[cat.id] ?? cat.heroImage),
}));

const CORE_STYLE_ALCOHOLS: AlcoholItem[] = [
  ...ALCOHOLS_PART_1,
  ...ALCOHOLS_PART_2,
  ...ALCOHOLS_PART_3,
  ...ALCOHOLS_PART_4,
  ...ALCOHOLS_PART_5,
  ...ALCOHOLS_PART_6,
];

const CORE_TEMPLATE_MAP: Record<string, AlcoholItem> = CORE_STYLE_ALCOHOLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, AlcoholItem>,
);

export const NAMED_COLLECTOR_BOTTLES: AlcoholItem[] = hydrateNamedBottles(
  [
    ...NAMED_WHISKY_AND_BRANDY,
    ...NAMED_WINE_SAKE_BAIJIU,
    ...NAMED_AGAVE_RUM_GIN_BEER_LIQUEUR,
    ...NAMED_VERTICAL_EXPANSION,
    ...NAMED_WORLD_WHISKY_AND_WINE_PART_5,
    ...NAMED_GLOBAL_SPECIALISTS_PART_6,
  ],
  CORE_TEMPLATE_MAP,
);

// 254 real named collector bottles + 75 global regional archetype bottles = 329 full interactive Sommelier Dossiers (100% REAL local bottle photography)
export const ALCOHOLS: AlcoholItem[] = [
  ...NAMED_COLLECTOR_BOTTLES,
  ...CORE_STYLE_ALCOHOLS,
].map((item) => ({
  ...item,
  image: assetUrl(REAL_PHOTO_META[item.id]?.path ?? item.image),
}));

export const NAMED_BRANDS: { brand: string; zhBrand: string; count: number }[] = Object.values(
  NAMED_COLLECTOR_BOTTLES.reduce(
    (acc, b) => {
      if (!b.brand) return acc;
      if (!acc[b.brand]) {
        acc[b.brand] = { brand: b.brand, zhBrand: b.zhBrand || '', count: 0 };
      }
      acc[b.brand].count += 1;
      return acc;
    },
    {} as Record<string, { brand: string; zhBrand: string; count: number }>,
  ),
).sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand));

export const CATEGORY_MAP: Record<CategoryId, CategoryKnowledge> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryKnowledge>,
);

export const ALCOHOL_MAP: Record<string, AlcoholItem> = ALCOHOLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, AlcoholItem>,
);

export const CONTINENTS = [
  { id: 'Europe', zh: '歐洲' },
  { id: 'Asia', zh: '亞洲' },
  { id: 'North America', zh: '北美洲' },
  { id: 'South America', zh: '南美洲' },
  { id: 'Caribbean', zh: '加勒比海' },
  { id: 'Africa', zh: '非洲' },
  { id: 'Oceania', zh: '大洋洲' },
  { id: 'Middle East', zh: '中東' },
] as const;

export const RAW_MATERIAL_FILTERS = [
  { id: 'all', label: 'All Raw Materials · 所有原料', keywords: [] as string[] },
  { id: 'grape', label: 'Grapes · 葡萄', keywords: ['grape', 'cabernet', 'pinot', 'riesling', 'chardonnay', 'nebbiolo', 'tempranillo', 'shiraz', 'malbec', 'sauvignon', 'glera', 'ugni', 'furmint', 'vidal', 'rkatsiteli', 'quebranta', 'touriga', 'palomino', 'bual', 'grenache', 'obaid'] },
  { id: 'barley', label: 'Barley & Wheat · 大麥與小麥', keywords: ['barley', 'wheat', 'malt'] },
  { id: 'rice', label: 'Rice · 稻米', keywords: ['rice', 'yamada', 'indica', 'nuomi'] },
  { id: 'corn-rye', label: 'Corn, Rye & Potato · 玉米、黑麥與馬鈴薯', keywords: ['corn', 'rye', 'potato'] },
  { id: 'sorghum', label: 'Sorghum · 高粱', keywords: ['sorghum'] },
  { id: 'agave', label: 'Agave · 龍舌蘭', keywords: ['agave', 'espadín', 'weber'] },
  { id: 'sugarcane', label: 'Sugarcane & Molasses · 甘蔗與糖蜜', keywords: ['sugarcane', 'molasses', 'cane'] },
  { id: 'orchard', label: 'Apples, Plums & Tropical Fruit · 蘋果、梅李與熱帶果實', keywords: ['apple', 'plum', 'ume', 'marula', 'pear'] },
  { id: 'honey-palm', label: 'Honey, Coconut & Palm Sap · 蜂蜜、椰花與棕櫚汁', keywords: ['honey', 'palm', 'coconut'] },
  { id: 'botanicals', label: 'Herbs, Juniper & Spices · 草本、杜松子與香料', keywords: ['juniper', 'herb', 'wormwood', 'anise', 'caraway', 'gentian', 'yuzu', 'orange', 'gesho'] },
] as const;

export interface CulinaryDishGuide {
  id: string;
  dish: string;
  zhDish: string;
  cuisine: string;
  keyElements: string;
  classicId: string;
  classicReason: string;
  wildcardId: string;
  wildcardReason: string;
  globalId: string;
  globalReason: string;
}

export const DINING_PAIRING_MATRIX: CulinaryDishGuide[] = [
  {
    id: 'wagyu-steak',
    dish: 'Dry-Aged Ribeye or A5 Wagyu Steak',
    zhDish: '熟成肋眼牛排 / 和牛燒肉',
    cuisine: 'Steakhouse & Grill',
    keyElements: 'Rich marbled fat, seared Maillard crust, savory beef protein',
    classicId: 'bordeaux-grand-cru',
    classicReason: 'Firm Pauillac Cabernet tannins bind directly with beef protein, softening the wine while refreshing the palate.',
    wildcardId: 'mendoza-malbec',
    wildcardReason: 'High-altitude Andean Malbec delivers plush black plum and wild violet built natively for wood-fired steak.',
    globalId: 'islay-single-malt',
    globalReason: 'Peat smoke echoes charcoal grill crust while 43% ABV slices effortlessly through intense A5 marbling.',
  },
  {
    id: 'sushi-sashimi',
    dish: 'Omakase Sushi, White Fish & Shellfish',
    zhDish: '板前壽司、白身生魚片與生蠔',
    cuisine: 'Japanese & Raw Bar',
    keyElements: 'Delicate oceanic umami, low fat, subtle vinegared rice, zero tolerance for metallic clash',
    classicId: 'junmai-daiginjo',
    classicReason: 'Virtually iron-free pure rice fermentation prevents fishy clash while amino acids amplify sweet raw seafood umami.',
    wildcardId: 'chablis-grand-cru',
    wildcardReason: 'Vines rooted in 150-million-year-old fossilized oyster beds deliver razor-crisp saline minerality for raw shellfish.',
    globalId: 'fino-sherry',
    globalReason: 'Bone-dry living-flor Jerez Fino brings savory salty yeast umami that harmonizes miraculously with soy, wasabi, and nigiri.',
  },
  {
    id: 'spicy-sichuan',
    dish: 'Spicy Sichuan Mala Hotpot, Thai or Ethiopian Curry',
    zhDish: '四川麻辣火鍋 / 泰式與衣索比亞香辣料理',
    cuisine: 'Spicy Global',
    keyElements: 'Capsaicin chili heat, numbing Sichuan peppercorn, aromatic oils, bold wok hei',
    classicId: 'mosel-riesling',
    classicReason: 'Low 8.5% ABV avoids amplifying chili burn while delicate white-peach sweetness cools capsaicin and slate acid cleanses oil.',
    wildcardId: 'nongxiang-baijiu',
    wildcardReason: 'Sichuan Strong-Aroma pineapple-anise esters and 52% power stand shoulder-to-shoulder with mala tallow broth.',
    globalId: 'ethiopian-tej',
    globalReason: 'Highland wildflower honey extinguishes fiery chilies while bitter Gesho leaf keeps every sip crisp and balanced.',
  },
  {
    id: 'peking-duck',
    dish: 'Peking Duck, Roast Goose & Braised Pork',
    zhDish: '北京烤鴨、港式燒鵝與東坡肉',
    cuisine: 'Chinese & Cantonese Banquet',
    keyElements: 'Crisp lacquered fatty skin, five-spice aromatics, sweet hoisin/soy glaze',
    classicId: 'burgundy-pinot-noir',
    classicReason: 'Silky high-acid red berry cuts crisp duck fat while earthy woodland spice harmonizes with five-spice and plum sauce.',
    wildcardId: 'shaoxing-huangjiu',
    wildcardReason: '15-year aged Shaoxing Huadiao matches caramelized soy glaze note-for-note with warm hazelnut and savory umami.',
    globalId: 'cognac-xo',
    globalReason: 'A treasured Cantonese banquet classic—dried fig, saffron, and warm oak luxury frame roasted goose fat magnificently.',
  },
  {
    id: 'cheese-charcuterie',
    dish: 'Artisanal Cheese Board & Jamón Ibérico',
    zhDish: '熟成乳酪拼盤與伊比利火腿',
    cuisine: 'European Grazing',
    keyElements: 'Salt crystals, aged nuttiness, creamy dairy fat, cured pork umami',
    classicId: 'oloroso-sherry',
    classicReason: 'Bone-dry 30-year toasted walnut umami dissolves acorn-fed Jamón Ibérico fat and mirrors aged Comté crystals.',
    wildcardId: 'belgian-trappist',
    wildcardReason: 'Bottle-conditioned sparkle and stewed dark fig cut pungent washed-rind abbey cheeses better than most red wines.',
    globalId: 'tokaji-aszu',
    globalReason: 'Volcanic Hungarian 6-Puttonyos apricot nectar turns salty Roquefort or Stilton blue cheese into pure fireworks.',
  },
  {
    id: 'bbq-smoked',
    dish: 'Smoked BBQ Brisket, Jerk Grill & Street Tacos',
    zhDish: '美式煙燻烤肉、加勒比海烤肉與墨西哥捲餅',
    cuisine: 'Smokehouse & Street Grill',
    keyElements: 'Woodsmoke bark, caramelized molasses glaze, bright pickled chilies, rich pork/beef fat',
    classicId: 'kentucky-bourbon',
    classicReason: 'Alligator-char oak caramel and snappy rye spice lock onto smoky barbecue bark and cut rendered brisket richness.',
    wildcardId: 'barossa-shiraz',
    wildcardReason: 'Centenary old-vine Australian Shiraz brings cracked black pepper and plush blackberry jam built for smoky grills.',
    globalId: 'oaxaca-espadin-mezcal',
    globalReason: 'Earthen pit-roasted agave smoke and bright lime-pineapple lift harmonize organically with charred meats and salsas.',
  },
  {
    id: 'dark-chocolate',
    dish: '70% Dark Chocolate Tart, Tiramisu & Pecan Pie',
    zhDish: '70% 黑巧克力塔、提拉米蘇與胡桃派',
    cuisine: 'Patisserie & Dessert',
    keyElements: 'Bitter cacao tannins, torched caramel, roasted coffee, velvety cream',
    classicId: 'tawny-port-20',
    classicReason: 'Always pair dessert with a drink equally sweet—20-year Tawny mirrors toasted nuts and butterscotch without turning sour.',
    wildcardId: 'vintage-madeira',
    wildcardReason: 'Immortal 15-Year Bual Madeira slashes through dense chocolate ganache with burnt toffee and volcanic lime acidity.',
    globalId: 'taiwanese-single-malt',
    globalReason: 'Subtropical Yilan Oloroso sherry-cask whisky brings dark cacao, dried longan, and mango velvet straight into dessert bliss.',
  },
  {
    id: 'crispy-comfort',
    dish: 'Fried Chicken, Tempura, Pajeon & Mezzes',
    zhDish: '天婦羅、韓式煎餅、炸雞與地中海前菜',
    cuisine: 'Crispy Comfort & Global Street',
    keyElements: 'Golden crunchy crust, savory frying oil, herbs & garlic, craving acid & bubbles',
    classicId: 'champagne-brut',
    classicReason: 'Pinpoint bubbles and razor-sharp chalky acidity scrub golden fried oil away so every bite tastes crisp as the first.',
    wildcardId: 'korean-makgeolli',
    wildcardReason: 'Tangy, creamy, lightly fizzy raw Makgeolli is Korea’s beloved rainy-day match for sizzling seafood pancakes and fried chicken.',
    globalId: 'lebanese-arak',
    globalReason: 'Diluted icy Milk-of-Lions grape Arak slices through fried kibbeh, garlic mezze, and rich olive oil effortlessly.',
  },
];
