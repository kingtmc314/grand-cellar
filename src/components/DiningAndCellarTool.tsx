import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calculator,
  Clock,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { ALCOHOL_MAP, ALCOHOLS, CATEGORY_MAP, DINING_PAIRING_MATRIX } from '../data';
import type { AlcoholItem } from '../types/alcohol';
import { GlasswareIcon } from './GlasswareIcon';

interface DiningAndCellarToolProps {
  onSelectAlcohol: (item: AlcoholItem) => void;
}

export const DiningAndCellarTool: React.FC<DiningAndCellarToolProps> = ({
  onSelectAlcohol,
}) => {
  const [selectedDishId, setSelectedDishId] = useState<string>(DINING_PAIRING_MATRIX[0].id);

  // Cellar & Hosting Calculator state
  const [selectedBottleId, setSelectedBottleId] = useState<string>('champagne-brut');
  const [guests, setGuests] = useState<number>(6);
  const [hours, setHours] = useState<number>(3);
  const [ambientTempC, setAmbientTempC] = useState<number>(23);

  const activeDish =
    DINING_PAIRING_MATRIX.find((d) => d.id === selectedDishId) ?? DINING_PAIRING_MATRIX[0];

  const activeBottle = ALCOHOL_MAP[selectedBottleId] ?? ALCOHOLS[0];

  const hostingStats = useMemo(() => {
    const abv = activeBottle.production.abv;
    let bottleVolumeMl = 750;
    let standardPourMl = 150;
    let drinksPerGuestPerHour = 0.85;
    let styleLabel = 'Table Wine / Sake (150 ml pour)';

    if (activeBottle.categoryId === 'beer-cider' || (activeBottle.categoryId === 'cider-fruit' && abv < 9)) {
      bottleVolumeMl = activeBottle.id === 'czech-pilsner' ? 500 : 750;
      standardPourMl = activeBottle.id === 'belgian-trappist' ? 250 : 330;
      drinksPerGuestPerHour = activeBottle.id === 'belgian-trappist' ? 0.6 : 1.1;
      styleLabel =
        activeBottle.id === 'belgian-trappist'
          ? 'Strong Abbey Ale (250 ml chalice pour)'
          : 'Beer / Cider (330 ml pour)';
    } else if (abv >= 28) {
      bottleVolumeMl = 700;
      standardPourMl = 45;
      drinksPerGuestPerHour = 0.65;
      styleLabel = 'Distilled Spirit (45 ml tasting / cocktail pour)';
    } else if (
      activeBottle.categoryId === 'fortified' ||
      activeBottle.categoryId === 'bitters-amaro' ||
      activeBottle.categoryId === 'cider-fruit' ||
      activeBottle.id === 'shaoxing-huangjiu'
    ) {
      bottleVolumeMl = 750;
      standardPourMl = 90;
      drinksPerGuestPerHour = 0.7;
      styleLabel = 'Fortified / Aperitivo / Fruit Wine (90 ml pour)';
    } else if (activeBottle.categoryId === 'sake-shochu' || activeBottle.categoryId === 'shochu-soju') {
      bottleVolumeMl = 720;
      standardPourMl = 90;
      drinksPerGuestPerHour = 0.9;
      styleLabel = 'Fine Sake / Shochu (90 ml stem glass pour)';
    } else if (activeBottle.categoryId === 'sparkling') {
      bottleVolumeMl = 750;
      standardPourMl = 125;
      drinksPerGuestPerHour = 1.0;
      styleLabel = 'Champagne & Sparkling (125 ml tulip pour)';
    }

    const totalPours = Math.ceil(guests * hours * drinksPerGuestPerHour);
    const totalMl = totalPours * standardPourMl;
    const bottlesNeeded = Math.max(1, Math.ceil(totalMl / bottleVolumeMl));

    // Calculate chill time dynamically relative to ambientTempC
    const targetTemp = Math.round(
      (activeBottle.storage.servingTempC[0] + activeBottle.storage.servingTempC[1]) / 2,
    );
    const deltaT = Math.max(0, ambientTempC - targetTemp);
    // Newton's law of cooling approximation: ~7.5 min per °C in 4°C fridge, ~1.9 min per °C in ice-water bath
    const fridgeMinutes = deltaT <= 1 ? 0 : Math.round(deltaT * 7.2);
    const iceBucketMinutes = deltaT <= 1 ? 0 : Math.round(deltaT * 1.9);

    return {
      bottleVolumeMl,
      standardPourMl,
      styleLabel,
      totalPours,
      bottlesNeeded,
      targetTemp,
      fridgeMinutes,
      iceBucketMinutes,
    };
  }, [activeBottle, guests, hours, ambientTempC]);

  const dishPicks = [
    {
      badge: 'Classic Benchmark',
      badgeClass: 'bg-[#A66B2C] text-white',
      item: ALCOHOL_MAP[activeDish.classicId],
      reason: activeDish.classicReason,
    },
    {
      badge: 'Bold Sommelier Wildcard',
      badgeClass: 'bg-[#6D1D2C] text-white',
      item: ALCOHOL_MAP[activeDish.wildcardId],
      reason: activeDish.wildcardReason,
    },
    {
      badge: 'Global Cultural Match',
      badgeClass: 'bg-[#2F473E] text-white',
      item: ALCOHOL_MAP[activeDish.globalId],
      reason: activeDish.globalReason,
    },
  ];

  return (
    <div className="space-y-12">
      {/* PART A: Culinary Dining Pairing Matrix */}
      <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6 sm:p-8">
        <div className="border-b border-[#E6DEC9] pb-5">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#6D1D2C] uppercase">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span>Culinary Pairing Matrix · 料理餐酒速配矩陣</span>
          </div>
          <h3 className="mt-1 font-display text-3xl font-semibold text-[#1A1613]">
            What Are You Dining On Tonight?
          </h3>
          <p className="mt-1 text-sm text-[#5A5147]">
            Choose a cuisine or signature dish below to unlock three sommelier-verified pairings—Classic, Bold Wildcard, and Global Heritage—backed by flavor chemistry.
          </p>
        </div>

        {/* Dish selector pills */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {DINING_PAIRING_MATRIX.map((d) => {
            const active = d.id === activeDish.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDishId(d.id)}
                className={`border p-3.5 text-left transition ${
                  active
                    ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                    : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#1A1613] hover:border-[#A66B2C]'
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase ${
                    active ? 'text-[#C89248]' : 'text-[#8C4E19]'
                  }`}
                >
                  {d.cuisine}
                </p>
                <p className="mt-1 font-display text-base leading-snug font-semibold">{d.dish}</p>
                <p
                  className={`mt-0.5 font-tc text-[11px] ${
                    active ? 'text-[#CFC3B2]' : 'text-[#6A6156]'
                  }`}
                >
                  {d.zhDish}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Dish Pairing Chemistry */}
        <div className="mt-6 border border-[#E6DEC9] bg-[#EFE9DD] px-5 py-3.5 text-xs text-[#3C352E]">
          <strong className="font-mono text-[10px] tracking-wider text-[#6D1D2C] uppercase">
            Flavor Chemistry Challenge:
          </strong>{' '}
          {activeDish.keyElements}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {dishPicks.map(({ badge, badgeClass, item, reason }) => (
            <div
              key={`${activeDish.id}-${item.id}`}
              onClick={() => onSelectAlcohol(item)}
              className="group flex cursor-pointer flex-col overflow-hidden border border-[#DDD4C5] bg-[#F6F2EA] transition hover:-translate-y-0.5 hover:border-[#A66B2C]"
            >
              <div className="relative h-48 overflow-hidden bg-[#171412]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full bg-[#120F0D] object-contain p-2 transition duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase ${badgeClass}`}
                >
                  {badge}
                </span>
                <span className="absolute right-3 bottom-3 bg-[#151210]/80 px-2 py-0.5 font-mono text-[11px] text-[#FAF8F4]">
                  {item.production.abv}% ABV
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[10px] text-[#A66B2C] uppercase">
                    {CATEGORY_MAP[item.categoryId].name} · {item.origin.country}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-semibold text-[#1A1613] group-hover:text-[#8C4E19]">
                    {item.name}
                  </h4>
                  <p className="font-tc text-xs text-[#6A6156]">{item.zhName}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#463F37]">{reason}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2D9C8] pt-3 font-mono text-[11px] text-[#8C4E19]">
                  <span>
                    Serve {item.storage.servingTempC[0]}–{item.storage.servingTempC[1]}°C
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Inspect Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PART B: Cellar Chilling & Hosting Quantity Calculator */}
      <div className="grid grid-cols-1 gap-8 border border-[#2C251F] bg-[#171412] p-6 text-[#FAF8F4] sm:p-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C89248] uppercase">
              <Calculator className="h-3.5 w-3.5" />
              <span>Table & Cellar Planner · 侍酒降溫與宴客計算器</span>
            </div>
            <h3 className="mt-1 font-display text-3xl font-semibold">
              Hosting & Chilling Calculator
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#B2A594]">
              Pick any bottle from our global library to calculate exact bottle quantities, real-world fridge/ice-bucket chilling countdowns, and leftover preservation windows.
            </p>
          </div>

          <div>
            <label
              htmlFor="cellar-bottle"
              className="block font-mono text-[10px] tracking-wider text-[#C89248] uppercase"
            >
              Select Bottle · 選擇酒款
            </label>
            <select
              id="cellar-bottle"
              value={selectedBottleId}
              onChange={(e) => setSelectedBottleId(e.target.value)}
              className="mt-1.5 w-full border border-white/20 bg-[#231E1A] px-3 py-2.5 text-sm text-[#FAF8F4] focus:border-[#C89248] focus:outline-none"
            >
              {ALCOHOLS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.zhName} ({a.production.abv}%)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4 pt-1">
            <div>
              <div className="flex justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#D8CCB9]">
                  <Users className="h-3.5 w-3.5 text-[#C89248]" /> Number of Drinking Guests
                </span>
                <span className="font-mono font-semibold text-[#C89248]">{guests} guests</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-2 w-full accent-[#C89248]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#D8CCB9]">
                  <Clock className="h-3.5 w-3.5 text-[#C89248]" /> Gathering Duration
                </span>
                <span className="font-mono font-semibold text-[#C89248]">{hours} hours</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="mt-2 w-full accent-[#C89248]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#D8CCB9]">
                  <Thermometer className="h-3.5 w-3.5 text-[#C89248]" /> Current Bottle / Room Temp
                </span>
                <span className="font-mono font-semibold text-[#C89248]">{ambientTempC}°C</span>
              </div>
              <input
                type="range"
                min={16}
                max={30}
                value={ambientTempC}
                onChange={(e) => setAmbientTempC(Number(e.target.value))}
                className="mt-2 w-full accent-[#C89248]"
              />
            </div>
          </div>
        </div>

        {/* Live Computed Output Dashboard */}
        <div className="flex flex-col justify-between space-y-5 border border-white/10 bg-[#1F1A17] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3.5">
              <img
                src={activeBottle.image}
                alt={activeBottle.name}
                className="h-16 w-14 bg-[#120F0D] object-contain p-0.5"
              />
              <div>
                <p className="font-mono text-[10px] text-[#C89248] uppercase">
                  {hostingStats.styleLabel}
                </p>
                <h4 className="font-display text-2xl font-semibold">{activeBottle.name}</h4>
                <p className="font-tc text-xs text-[#C7BBAE]">{activeBottle.zhName}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectAlcohol(activeBottle)}
              className="border border-[#C89248]/50 px-3 py-1.5 font-mono text-[11px] text-[#C89248] transition hover:bg-[#C89248] hover:text-[#151210]"
            >
              View Full Dossier
            </button>
          </div>

          {/* 3 Primary Metric Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="border border-[#C89248]/35 bg-[#151210] p-4">
              <p className="font-mono text-[10px] tracking-wider text-[#A99C8B] uppercase">
                Recommended Stock
              </p>
              <p className="mt-1.5 font-display text-4xl font-semibold text-[#C89248] tabular-nums">
                {hostingStats.bottlesNeeded}{' '}
                <span className="font-sans text-sm font-normal text-[#DFD3C2]">
                  {hostingStats.bottlesNeeded === 1 ? 'bottle' : 'bottles'}
                </span>
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#8F8374]">
                ~{hostingStats.totalPours} pours ({hostingStats.standardPourMl}ml · {hostingStats.bottleVolumeMl}ml btl)
              </p>
            </div>

            <div className="border border-white/10 bg-[#151210] p-4">
              <p className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#A99C8B] uppercase">
                <Snowflake className="h-3 w-3 text-[#82B1D9]" /> Chill in Fridge (4°C)
              </p>
              <p className="mt-1.5 font-display text-4xl font-semibold text-[#FAF8F4] tabular-nums">
                {hostingStats.fridgeMinutes === 0 ? 'Ready' : `${hostingStats.fridgeMinutes}m`}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#8F8374]">
                Target: {activeBottle.storage.servingTempC[0]}–{activeBottle.storage.servingTempC[1]}°C
              </p>
            </div>

            <div className="border border-white/10 bg-[#151210] p-4">
              <p className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#A99C8B] uppercase">
                <Snowflake className="h-3 w-3 text-[#C89248]" /> Ice-Water Bucket
              </p>
              <p className="mt-1.5 font-display text-4xl font-semibold text-[#FAF8F4] tabular-nums">
                {hostingStats.iceBucketMinutes === 0 ? 'No Ice' : `${hostingStats.iceBucketMinutes}m`}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#8F8374]">
                50/50 ice + cold water bath
              </p>
            </div>
          </div>

          {/* Glassware + Leftover Cellar Guide */}
          <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-[#151210] text-[#C89248]">
                <GlasswareIcon type={activeBottle.storage.glassware.type} className="h-9 w-9" />
              </div>
              <div className="text-xs">
                <p className="font-mono text-[10px] text-[#C89248] uppercase">Glassware Prep</p>
                <p className="mt-0.5 font-medium text-[#FAF8F4]">
                  {activeBottle.storage.glassware.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#ACA090]">
                  {activeBottle.storage.servingStyle[0]}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#699A85]" />
              <div>
                <p className="font-mono text-[10px] text-[#8AC2AA] uppercase">
                  After Opening · Storage Rule ({activeBottle.storage.orientation})
                </p>
                <p className="mt-0.5 text-[#E4D9C7]">{activeBottle.storage.openedLife}</p>
                <p className="mt-0.5 text-[11px] text-[#ACA090]">
                  {activeBottle.storage.storageConditions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
