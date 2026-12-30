export type FamilyId =
  | 'distilled-grain'
  | 'fermented'
  | 'terroir-spirits'
  | 'fortified-liqueurs';

export type CategoryId =
  | 'whisky'
  | 'gin'
  | 'vodka'
  | 'anise-aquavit'
  | 'wine'
  | 'sparkling'
  | 'beer-cider'
  | 'cider-fruit'
  | 'sake-shochu'
  | 'shochu-soju'
  | 'baijiu'
  | 'agave'
  | 'rum'
  | 'brandy'
  | 'fortified'
  | 'bitters-amaro'
  | 'liqueurs'
  | 'ancient-indigenous';

export type GlasswareType =
  | 'glencairn'
  | 'tulip'
  | 'bordeaux'
  | 'burgundy'
  | 'flute'
  | 'white-wine'
  | 'coupe'
  | 'rocks'
  | 'chalice'
  | 'pilsner'
  | 'ochoko'
  | 'copita'
  | 'highball';

export interface SensoryProfile {
  sweetness: number;     // 0 (Bone Dry) -> 100 (Luscious Sweet)
  acidity: number;       // 0 (Soft/Plush) -> 100 (Razor Crisp)
  body: number;          // 0 (Delicate) -> 100 (Full / Viscous)
  smoke: number;         // 0 (Clean) -> 100 (Heavy Peat/Smoke)
  spice: number;         // 0 (Mild) -> 100 (Peppery / Herbal Spice)
  fruitFloral: number;   // 0 (Savory) -> 100 (Aromatic Fruit & Blossom)
  oakTannin: number;     // 0 (Unaged/Steel) -> 100 (Deep Cask/Tannin)
  bitterness: number;    // 0 (Velvety) -> 100 (Bitter / Mineral Grip)
}

export interface TastingProgression {
  appearance: {
    colorName: string;
    hex: string;
    clarity: string;
    viscosity: string;
  };
  topNotes: {
    // 前調 · Nose / First Impression
    headline: string;
    description: string;
    notes: string[];
    intensity: number; // 1-10
  };
  heartNotes: {
    // 中調 · Palate / Mid-Palate Evolution
    headline: string;
    description: string;
    notes: string[];
    texture: string;
  };
  baseNotes: {
    // 後調 · Finish / Lingering Resonance
    headline: string;
    description: string;
    notes: string[];
    length: 'Short' | 'Medium' | 'Long' | 'Endless';
  };
}

export interface DiningPairing {
  dish: string;
  category: string;
  harmony: string;
  pairingType: 'Classic' | 'Adventurous' | 'Regional';
}

export interface StorageAndServing {
  servingTempC: [number, number];
  servingStyle: string[];
  glassware: {
    name: string;
    type: GlasswareType;
    why: string;
  };
  unopenedLife: string;
  openedLife: string;
  orientation: 'Upright' | 'Horizontal';
  storageConditions: string;
  decantingNote?: string;
}

export interface ProductionInfo {
  baseIngredients: string[];
  fermentation: string;
  distillation: string;
  maturation: string;
  abv: number;
  typicalAge: string;
  classification: string;
}

export type ContinentName =
  | 'Europe'
  | 'Asia'
  | 'North America'
  | 'South America'
  | 'Caribbean'
  | 'Africa'
  | 'Oceania'
  | 'Middle East'
  | 'Americas';

export interface OriginInfo {
  country: string;
  region: string;
  appellation: string;
  continent: ContinentName;
  coordinates: string;
  terroirNote: string;
  history: string;
}

export interface WorldLexiconEntry {
  name: string;
  zhName: string;
  country: string;
  continent: 'Europe' | 'Asia' | 'North America' | 'South America' | 'Caribbean' | 'Africa' | 'Oceania' | 'Middle East';
  categoryId: CategoryId;
  abv: string;
  rawMaterial: string;
  flavorSummary: string;
  featuredBottleId?: string;
}

export interface SommelierMeta {
  occasions: string[];
  cuisines: string[];
  flavorFamilies: string[];
  priceTier: 'Everyday Classic' | 'Craft Discovery' | 'Collector Reserve';
  priceRangeUSD: string;
  beginnerFriendly: number; // 1-5
  complexity: number;       // 1-5
  chillMinutesFridge: number;
  chillMinutesIceBucket: number;
}

export interface AlcoholItem {
  id: string;
  brand?: string;
  zhBrand?: string;
  name: string;
  zhName: string;
  subtitle: string;
  categoryId: CategoryId;
  familyId: FamilyId;
  image: string;
  shortSummary: string;
  masterVerdict: string;
  sensory: SensoryProfile;
  tasting: TastingProgression;
  pairings: DiningPairing[];
  storage: StorageAndServing;
  production: ProductionInfo;
  origin: OriginInfo;
  sommelier: SommelierMeta;
}

export interface CategoryKnowledge {
  id: CategoryId;
  familyId: FamilyId;
  name: string;
  zhName: string;
  tagline: string;
  abvRange: string;
  servingTempRange: string;
  accentColor: string;
  heroImage: string;
  overview: string;
  history: string;
  rawMaterials: string;
  productionSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  subStyles: {
    name: string;
    origin: string;
    profile: string;
    signature: string;
  }[];
  labelDecoding: {
    term: string;
    meaning: string;
  }[];
  tastingMethod: string;
  storageScience: string;
  mythsDebunked: {
    myth: string;
    reality: string;
  }[];
  keyRegions: string[];
}

export interface MasterFamily {
  id: FamilyId;
  name: string;
  zhName: string;
  description: string;
  processSummary: string;
}
