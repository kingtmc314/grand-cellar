import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles, Thermometer, Wine } from 'lucide-react';
import { ALCOHOLS, CATEGORY_MAP } from '../data';
import type { AlcoholItem } from '../types/alcohol';
import { SensoryRadar } from './SensoryRadar';

interface SommelierFinderProps {
  onSelectAlcohol: (item: AlcoholItem) => void;
}

const OCCASIONS = [
  'Any Purpose',
  'Romantic Dinner',
  'Celebration Toast',
  'Solo Nightcap',
  'Hosting Dinner Party',
  'Impressive Gift',
  'Summer Refreshment',
  'Cocktail Crafting',
  'After-Dinner Digestif',
  'Aperitif Before Dinner',
];

const CUISINES = [
  'No Specific Food (Sipping)',
  'Steak & Red Meat',
  'Sushi & Japanese Seafood',
  'Spicy Sichuan & Thai',
  'Cheese & Charcuterie',
  'Dark Chocolate & Dessert',
  'BBQ & Smoked Meats',
  'Dim Sum & Cantonese',
  'Raw Oysters & Shellfish',
  'Poultry & Duck',
  'Tapas & Aperitivo',
];

const FLAVOR_FAMILIES = [
  'Fruity & Floral',
  'Smoky & Peaty',
  'Herbal & Botanical',
  'Rich & Oaky',
  'Crisp & Citrus',
  'Malty & Nutty',
  'Savory & Earthy',
  'Sweet & Spiced',
  'Crisp & Mineral',
  'Bitter & Complex',
];

type AbvPref = 'any' | 'low' | 'medium' | 'high';
type SmokePref = 'avoid' | 'neutral' | 'love';
type PricePref = 'any' | 'Everyday Classic' | 'Craft Discovery' | 'Collector Reserve';

export const SommelierFinder: React.FC<SommelierFinderProps> = ({ onSelectAlcohol }) => {
  const [occasion, setOccasion] = useState<string>('Any Purpose');
  const [cuisine, setCuisine] = useState<string>('No Specific Food (Sipping)');
  const [flavors, setFlavors] = useState<string[]>([]);
  const [sweetnessTarget, setSweetnessTarget] = useState<number>(35);
  const [bodyTarget, setBodyTarget] = useState<number>(60);
  const [smokePref, setSmokePref] = useState<SmokePref>('neutral');
  const [abvPref, setAbvPref] = useState<AbvPref>('any');
  const [pricePref, setPricePref] = useState<PricePref>('any');

  const toggleFlavor = (f: string) => {
    setFlavors((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : prev.length < 3 ? [...prev, f] : [...prev.slice(1), f],
    );
  };

  const resetFilters = () => {
    setOccasion('Any Purpose');
    setCuisine('No Specific Food (Sipping)');
    setFlavors([]);
    setSweetnessTarget(35);
    setBodyTarget(60);
    setSmokePref('neutral');
    setAbvPref('any');
    setPricePref('any');
  };

  const rankedResults = useMemo(() => {
    return ALCOHOLS.map((item) => {
      let score = 45;
      const reasons: string[] = [];

      // Occasion matching
      if (occasion !== 'Any Purpose') {
        if (item.sommelier.occasions.includes(occasion)) {
          score += 24;
          reasons.push(`Tailored for ${occasion}`);
        } else {
          score -= 8;
        }
      }

      // Cuisine matching
      if (cuisine !== 'No Specific Food (Sipping)') {
        const directMatch = item.sommelier.cuisines.some(
          (c) => c === cuisine || c.toLowerCase().includes(cuisine.split(' ')[0].toLowerCase()),
        );
        if (directMatch) {
          score += 34;
          reasons.push(`Proven pairing chemistry with ${cuisine}`);
        } else {
          score -= 14;
        }
      }

      // Flavor families
      if (flavors.length > 0) {
        const matched = flavors.filter((f) => item.sommelier.flavorFamilies.includes(f));
        if (matched.length > 0) {
          score += matched.length * 14;
          reasons.push(`Delivers ${matched.join(' & ')} profile`);
        } else {
          score -= 8;
        }
      }

      // Sweetness & Body proximity
      const sweetDiff = Math.abs(item.sensory.sweetness - sweetnessTarget);
      const bodyDiff = Math.abs(item.sensory.body - bodyTarget);
      score += Math.max(0, 14 - sweetDiff * 0.22);
      score += Math.max(0, 14 - bodyDiff * 0.22);
      if (sweetDiff <= 18 && bodyDiff <= 22) {
        reasons.push('Matches your desired sweetness & body weight');
      }

      // Smoke preference
      if (smokePref === 'avoid') {
        if (item.sensory.smoke > 25) score -= 28;
        else score += 6;
      } else if (smokePref === 'love') {
        if (item.sensory.smoke >= 30) {
          score += 22;
          reasons.push('Expressive smoke/roasted character');
        } else {
          score -= 12;
        }
      }

      // ABV preference
      if (abvPref === 'low') {
        if (item.production.abv <= 10.5) {
          score += 18;
          reasons.push(`Gentle ${item.production.abv}% ABV session strength`);
        } else score -= 24;
      } else if (abvPref === 'medium') {
        if (item.production.abv > 10.5 && item.production.abv <= 26) {
          score += 18;
          reasons.push(`Balanced ${item.production.abv}% ABV table strength`);
        } else score -= 18;
      } else if (abvPref === 'high') {
        if (item.production.abv >= 30) {
          score += 18;
          reasons.push(`Full ${item.production.abv}% ABV distilled depth`);
        } else score -= 20;
      }

      // Budget preference
      if (pricePref !== 'any') {
        if (item.sommelier.priceTier === pricePref) {
          score += 12;
          reasons.push(`Fits ${pricePref} budget (${item.sommelier.priceRangeUSD})`);
        } else {
          score -= 10;
        }
      }

      if (reasons.length === 0) {
        reasons.push(`Balanced benchmark of ${CATEGORY_MAP[item.categoryId].name}`);
      }

      return { item, rawScore: score, reasons };
    })
      .sort((a, b) => b.rawScore - a.rawScore)
      .slice(0, 3)
      .map((entry, idx, arr) => {
        const top = Math.max(arr[0].rawScore, 1);
        const normalized = Math.min(99, Math.max(68, Math.round(70 + (entry.rawScore / top) * 28 - idx * 2)));
        return { ...entry, matchPct: normalized };
      });
  }, [occasion, cuisine, flavors, sweetnessTarget, bodyTarget, smokePref, abvPref, pricePref]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Interactive Control Deck */}
      <div className="space-y-6 border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:col-span-5">
        <div className="flex items-center justify-between border-b border-[#E6DEC9] pb-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#A66B2C] uppercase">
              Personal Concierge · 專屬選酒顧問
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#1A1613]">
              Define Your Occasion & Palate
            </h3>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 border border-[#DDD4C5] px-2.5 py-1 text-[11px] text-[#5E554B] transition hover:border-[#A66B2C] hover:text-[#1A1613]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        {/* 1. Occasion */}
        <div>
          <label className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#6A6156] uppercase">
            1. Purpose / Occasion · 飲用場合
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {OCCASIONS.map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setOccasion(occ)}
                className={`border px-2.5 py-1 text-xs transition ${
                  occasion === occ
                    ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                    : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Dining Pairing */}
        <div>
          <label
            htmlFor="sommelier-cuisine"
            className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#6A6156] uppercase"
          >
            2. Dining / Food Pairing · 搭配料理
          </label>
          <select
            id="sommelier-cuisine"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="mt-2 w-full border border-[#D4C9B6] bg-[#F6F2EA] px-3 py-2.5 text-sm text-[#1A1613] focus:border-[#A66B2C] focus:outline-none"
          >
            {CUISINES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Flavor Families */}
        <div>
          <div className="flex items-center justify-between">
            <label className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#6A6156] uppercase">
              3. Preferred Flavor Families (up to 3) · 風味偏好
            </label>
            <span className="font-mono text-[10px] text-[#A66B2C]">{flavors.length}/3 selected</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {FLAVOR_FAMILIES.map((f) => {
              const selected = flavors.includes(f);
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => toggleFlavor(f)}
                  className={`border px-2.5 py-1 text-xs transition ${
                    selected
                      ? 'border-[#A66B2C] bg-[#A66B2C] text-white'
                      : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Sweetness & Body Sliders */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#E6DEC9] pt-4 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-xs">
              <span className="font-medium text-[#1A1613]">Dry ↔ Sweet (甜度)</span>
              <span className="font-mono text-[#A66B2C]">{sweetnessTarget}</span>
            </div>
            <input
              type="range"
              min={5}
              max={90}
              value={sweetnessTarget}
              onChange={(e) => setSweetnessTarget(Number(e.target.value))}
              className="mt-2 w-full accent-[#A66B2C]"
            />
            <div className="flex justify-between font-mono text-[10px] text-[#7A6F62]">
              <span>Bone Dry</span>
              <span>Balanced</span>
              <span>Luscious</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span className="font-medium text-[#1A1613]">Light ↔ Full Body (酒體)</span>
              <span className="font-mono text-[#A66B2C]">{bodyTarget}</span>
            </div>
            <input
              type="range"
              min={25}
              max={95}
              value={bodyTarget}
              onChange={(e) => setBodyTarget(Number(e.target.value))}
              className="mt-2 w-full accent-[#A66B2C]"
            />
            <div className="flex justify-between font-mono text-[10px] text-[#7A6F62]">
              <span>Delicate</span>
              <span>Medium</span>
              <span>Bold</span>
            </div>
          </div>
        </div>

        {/* 5. Smoke, ABV, Budget */}
        <div className="space-y-4 border-t border-[#E6DEC9] pt-4">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'avoid', label: 'No Smoke' },
                { id: 'neutral', label: 'Smoke Open' },
                { id: 'love', label: 'Love Peat/Smoke' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSmokePref(opt.id)}
                className={`border py-1.5 text-xs font-medium transition ${
                  smokePref === opt.id
                    ? 'border-[#6D1D2C] bg-[#6D1D2C] text-white'
                    : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#4A4138]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sommelier-abv"
                className="block font-mono text-[10px] text-[#6A6156] uppercase"
              >
                ABV Comfort · 酒精濃度
              </label>
              <select
                id="sommelier-abv"
                value={abvPref}
                onChange={(e) => setAbvPref(e.target.value as AbvPref)}
                className="mt-1 w-full border border-[#D4C9B6] bg-[#F6F2EA] px-2.5 py-2 text-xs text-[#1A1613]"
              >
                <option value="any">Any Strength</option>
                <option value="low">Light (&le;10.5% Beer/Cider/Riesling)</option>
                <option value="medium">Medium (11–25% Wine/Sake/Port)</option>
                <option value="high">Spirits (30%+ Whisky/Gin/Baijiu)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="sommelier-price"
                className="block font-mono text-[10px] text-[#6A6156] uppercase"
              >
                Budget Tier · 預算級距
              </label>
              <select
                id="sommelier-price"
                value={pricePref}
                onChange={(e) => setPricePref(e.target.value as PricePref)}
                className="mt-1 w-full border border-[#D4C9B6] bg-[#F6F2EA] px-2.5 py-2 text-xs text-[#1A1613]"
              >
                <option value="any">Any Budget</option>
                <option value="Everyday Classic">Everyday Classic ($4–$68)</option>
                <option value="Craft Discovery">Craft Discovery ($25–$125)</option>
                <option value="Collector Reserve">Collector Reserve ($70–$350)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Right Live Sommelier Recommendations */}
      <div className="space-y-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD4C5] pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#A66B2C]" />
            <h3 className="font-display text-2xl font-semibold text-[#1A1613]">
              Master Sommelier’s Top 3 Selections
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[#6A6156]">
            Ranked live from {ALCOHOLS.length} global expressions
          </span>
        </div>

        <div className="space-y-4">
          {rankedResults.map(({ item, matchPct, reasons }, index) => (
            <div
              key={item.id}
              onClick={() => onSelectAlcohol(item)}
              className={`group cursor-pointer overflow-hidden border transition-all duration-300 hover:border-[#A66B2C] ${
                index === 0
                  ? 'border-[#C89248] bg-[#171412] text-[#FAF8F4] shadow-lg'
                  : 'border-[#DDD4C5] bg-[#FAF8F4] text-[#1A1613]'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative h-56 sm:col-span-4 sm:h-auto">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full bg-[#120F0D] object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#C89248] px-2.5 py-1 font-mono text-[11px] font-bold text-[#151210]">
                    #{index + 1} · {matchPct}% MATCH
                  </div>
                </div>

                <div className="flex flex-col justify-between p-5 sm:col-span-8">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p
                          className={`font-mono text-[10px] tracking-[0.14em] uppercase ${
                            index === 0 ? 'text-[#C89248]' : 'text-[#A66B2C]'
                          }`}
                        >
                          {CATEGORY_MAP[item.categoryId].name} · {item.origin.country} ·{' '}
                          {item.production.abv}% ABV
                        </p>
                        <h4 className="mt-1 font-display text-2xl font-semibold">{item.name}</h4>
                        <p
                          className={`font-tc text-xs ${
                            index === 0 ? 'text-[#D7C8B3]' : 'text-[#6A6156]'
                          }`}
                        >
                          {item.zhName}
                        </p>
                      </div>

                      {index === 0 && (
                        <div className="hidden shrink-0 xl:block">
                          <SensoryRadar
                            size={128}
                            dark
                            series={[
                              {
                                label: item.name,
                                profile: item.sensory,
                                stroke: '#C89248',
                                fill: 'rgba(200,146,72,0.28)',
                              },
                            ]}
                          />
                        </div>
                      )}
                    </div>

                    {/* Why selected */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {reasons.slice(0, 3).map((r) => (
                        <span
                          key={r}
                          className={`px-2 py-0.5 text-[11px] ${
                            index === 0
                              ? 'border border-[#C89248]/40 bg-[#C89248]/15 text-[#F2DFC0]'
                              : 'border border-[#DDD4C5] bg-[#EFE9DD] text-[#3B342D]'
                          }`}
                        >
                          ✓ {r}
                        </span>
                      ))}
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        index === 0 ? 'text-[#D6CBB9]' : 'text-[#544B42]'
                      }`}
                    >
                      <strong className={index === 0 ? 'text-[#C89248]' : 'text-[#1A1613]'}>
                        前中後調:
                      </strong>{' '}
                      {item.tasting.topNotes.notes.slice(0, 2).join(', ')} →{' '}
                      {item.tasting.heartNotes.notes.slice(0, 2).join(', ')} →{' '}
                      {item.tasting.baseNotes.notes.slice(0, 2).join(', ')}
                    </p>
                  </div>

                  <div
                    className={`mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px] ${
                      index === 0
                        ? 'border-white/15 text-[#BFB2A0]'
                        : 'border-[#E6DEC9] text-[#6A6156]'
                    }`}
                  >
                    <div className="flex items-center gap-4 font-mono">
                      <span className="inline-flex items-center gap-1">
                        <Thermometer className="h-3.5 w-3.5 text-[#C89248]" />
                        {item.storage.servingTempC[0]}–{item.storage.servingTempC[1]}°C
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Wine className="h-3.5 w-3.5 text-[#C89248]" />
                        {item.storage.glassware.name.split('(')[0]}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-medium text-[#C89248]">
                      Open Full Dossier <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
