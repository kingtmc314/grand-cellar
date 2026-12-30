import type { AlcoholItem, CategoryId, ContinentName, DiningPairing, FamilyId } from '../types/alcohol';

const COUNTRY_TO_CONTINENT: Record<string, ContinentName> = {
  France: 'Europe',
  Italy: 'Europe',
  Spain: 'Europe',
  Portugal: 'Europe',
  Scotland: 'Europe',
  Ireland: 'Europe',
  Germany: 'Europe',
  Belgium: 'Europe',
  Poland: 'Europe',
  Norway: 'Europe',
  Switzerland: 'Europe',
  Greece: 'Europe',
  Turkey: 'Europe',
  'England & Wales (UK)': 'Europe',
  Japan: 'Asia',
  China: 'Asia',
  Taiwan: 'Asia',
  'South Korea': 'Asia',
  India: 'Asia',
  'Hong Kong & Macau': 'Asia',
  'United States': 'North America',
  Canada: 'North America',
  Mexico: 'North America',
  Cuba: 'Caribbean',
  Barbados: 'Caribbean',
  Jamaica: 'Caribbean',
  'Bermuda & Bahamas': 'Caribbean',
  Venezuela: 'South America',
  Guyana: 'South America',
  Chile: 'South America',
  Argentina: 'South America',
  Australia: 'Oceania',
  'New Zealand': 'Oceania',
  'South Africa': 'Africa',
};

export interface NamedBottleSpec {
  id: string;
  brand: string;
  zhBrand: string;
  name: string;
  zhName: string;
  subtitle: string;
  templateId: string;
  categoryId?: CategoryId;
  familyId?: FamilyId;
  abv: number;
  typicalAge: string;
  classification: string;
  maturation: string;
  baseIngredients?: string[];
  priceTier: 'Everyday Classic' | 'Craft Discovery' | 'Collector Reserve';
  priceRangeUSD: string;
  image?: string;
  country?: string;
  region?: string;
  coordinates?: string;
  colorName: string;
  colorHex: string;
  shortSummary: string;
  masterVerdict: string;
  /** [sweetness, acidity, body, smoke, spice, fruitFloral, oakTannin, bitterness] */
  s: [number, number, number, number, number, number, number, number];
  top: [string, string, string[]];
  heart: [string, string, string[]];
  base: [string, string, string[], 'Short' | 'Medium' | 'Long' | 'Endless'];
  texture?: string;
  pairings?: [string, string, string][];
}

export function hydrateNamedBottles(
  specs: NamedBottleSpec[],
  templateMap: Record<string, AlcoholItem>,
): AlcoholItem[] {
  return specs.map((spec) => {
    const base = templateMap[spec.templateId];
    if (!base) {
      throw new Error(`Missing templateId "${spec.templateId}" for bottle "${spec.id}"`);
    }

    const pairings: DiningPairing[] = spec.pairings
      ? spec.pairings.map(([dish, category, harmony], idx) => ({
          dish,
          category,
          harmony,
          pairingType: idx === 0 ? 'Classic' : idx === 1 ? 'Regional' : 'Adventurous',
        }))
      : base.pairings;

    const resolvedCountry = spec.country ?? base.origin.country;
    const resolvedRegion = spec.region ?? base.origin.region;
    const crossOrigin =
      (spec.country && spec.country !== base.origin.country) ||
      (spec.region && spec.region !== base.origin.region);
    const resolvedContinent =
      (spec.country && COUNTRY_TO_CONTINENT[spec.country]) || base.origin.continent;

    return {
      ...base,
      id: spec.id,
      brand: spec.brand,
      zhBrand: spec.zhBrand,
      name: spec.name,
      zhName: spec.zhName,
      subtitle: spec.subtitle,
      categoryId: spec.categoryId ?? base.categoryId,
      familyId: spec.familyId ?? base.familyId,
      image: spec.image ?? base.image,
      shortSummary: spec.shortSummary,
      masterVerdict: spec.masterVerdict,
      sensory: {
        sweetness: spec.s[0],
        acidity: spec.s[1],
        body: spec.s[2],
        smoke: spec.s[3],
        spice: spec.s[4],
        fruitFloral: spec.s[5],
        oakTannin: spec.s[6],
        bitterness: spec.s[7],
      },
      tasting: {
        appearance: {
          ...base.tasting.appearance,
          colorName: spec.colorName,
          hex: spec.colorHex,
        },
        topNotes: {
          headline: spec.top[0],
          description: spec.top[1],
          notes: spec.top[2],
          intensity: Math.min(10, Math.max(6, Math.round((spec.s[5] + spec.s[4] + spec.s[3]) / 24))),
        },
        heartNotes: {
          headline: spec.heart[0],
          description: spec.heart[1],
          notes: spec.heart[2],
          texture: spec.texture ?? base.tasting.heartNotes.texture,
        },
        baseNotes: {
          headline: spec.base[0],
          description: spec.base[1],
          notes: spec.base[2],
          length: spec.base[3],
        },
      },
      pairings,
      production: {
        ...base.production,
        abv: spec.abv,
        typicalAge: spec.typicalAge,
        classification: spec.classification,
        maturation: spec.maturation,
        baseIngredients: spec.baseIngredients ?? base.production.baseIngredients,
      },
      origin: {
        ...base.origin,
        country: resolvedCountry,
        region: resolvedRegion,
        continent: resolvedContinent,
        appellation: crossOrigin ? spec.classification : base.origin.appellation,
        coordinates: spec.coordinates ?? base.origin.coordinates,
        terroirNote: crossOrigin
          ? `${resolvedRegion} (${resolvedCountry}) — ${spec.maturation}.`
          : base.origin.terroirNote,
        history: crossOrigin
          ? `${spec.brand} (${spec.zhBrand}) — ${spec.shortSummary}`
          : base.origin.history,
      },
      sommelier: {
        ...base.sommelier,
        priceTier: spec.priceTier,
        priceRangeUSD: spec.priceRangeUSD,
      },
    };
  });
}
