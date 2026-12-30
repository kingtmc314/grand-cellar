import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Droplets,
  Search,
  Sparkles,
  Thermometer,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { ALCOHOL_MAP } from '../data';
import { JAPAN_REGIONS, JAPAN_SAKE_47, type JapanRegionId } from '../data/japanSake47';
import type { AlcoholItem, CategoryId } from '../types/alcohol';
import { RealJapan47Map } from './RealGeoMaps';

interface JapanSakeAtlasProps {
  onSelectAlcohol: (item: AlcoholItem) => void;
  onOpenCategoryKnowledge: (catId: CategoryId) => void;
}

const WATER_FILTERS = ['All', 'Soft 軟水', 'Medium-Hard 中硬水', 'Hard 硬水'] as const;
const STYLE_FILTERS = [
  'All',
  '淡麗辛口 Crisp & Dry',
  '芳醇旨口 Rich & Umami',
  '華麗吟釀 Floral & Fruity',
  '古法醇厚 Traditional & Bold',
] as const;

export const JapanSakeAtlas: React.FC<JapanSakeAtlasProps> = ({
  onSelectAlcohol,
  onOpenCategoryKnowledge,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<JapanRegionId | 'All'>('All');
  const [selectedPrefCode, setSelectedPrefCode] = useState<number | null>(null);
  const [waterFilter, setWaterFilter] = useState<string>('All');
  const [styleFilter, setStyleFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of JAPAN_SAKE_47) {
      counts[p.region] = (counts[p.region] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredPrefectures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JAPAN_SAKE_47.filter((p) => {
      if (selectedPrefCode !== null && p.code !== selectedPrefCode) return false;
      if (selectedRegion !== 'All' && p.region !== selectedRegion) return false;
      if (waterFilter !== 'All' && p.waterProfile !== waterFilter) return false;
      if (styleFilter !== 'All' && p.styleTag !== styleFilter) return false;
      if (!q) return true;
      return [
        p.name,
        p.kanji,
        p.region,
        p.zhRegion,
        p.waterProfile,
        p.styleTag,
        ...p.signatureRice,
        ...p.iconicBrands.map((b) => `${b.name} ${b.kanji}`),
        p.terroirNote,
        p.localPairing,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [selectedRegion, selectedPrefCode, waterFilter, styleFilter, searchQuery]);

  const activeRegionMeta =
    selectedRegion === 'All' ? null : JAPAN_REGIONS.find((r) => r.id === selectedRegion);

  return (
    <section className="space-y-8">
      {/* Dark Gallery Hero + Interactive Japan 8-Region Archipelago Map */}
      <div className="grid grid-cols-1 gap-8 border border-[#2C251F] bg-[#171412] p-6 text-[#FAF8F4] sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#C89248] uppercase">
              Complete 47-Prefecture Nihonshu Encyclopedia · 日本清酒全 47 都道府縣風土圖鑑
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold sm:text-4xl">
              From Hokkaido Snowmelt to Okinawa Coral Reefs — Every Prefecture’s Sake Identity.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CFC3B2]">
              Every one of Japan’s <strong className="text-[#FAF8F4]">47 prefectures</strong> possesses distinct mountain aquifer hardness (soft water creates silky floral Ginjo; hard Nada Miyamizu creates crisp structured Karakuchi), proprietary sake rice cultivars, and revered local kura breweries.
            </p>
          </div>

          {/* Quick Jump to Featured Japanese Bottle Dossiers */}
          <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
            <p className="font-mono text-[10px] tracking-wider text-[#A89B8A] uppercase">
              Inspect Featured Japanese Dossiers &amp; Sake Guide
            </p>
            <div className="flex flex-wrap gap-2">
              {(['junmai-daiginjo', 'imo-shochu', 'okinawa-awamori', 'japanese-umeshu'] as const).map(
                (id) => {
                  const bottle = ALCOHOL_MAP[id];
                  if (!bottle) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectAlcohol(bottle)}
                      className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-3 py-1.5 text-xs text-[#F2DFC0] transition hover:border-[#C89248] hover:text-[#C89248]"
                    >
                      <span>{bottle.zhName.split('（')[0]}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  );
                },
              )}
              <button
                type="button"
                onClick={() => onOpenCategoryKnowledge('sake-shochu')}
                className="inline-flex items-center gap-1 bg-[#C89248] px-3 py-1.5 text-xs font-semibold text-[#151210] transition hover:bg-[#DDA75D]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Sake Science Monograph
              </button>
            </div>
          </div>
        </div>

        {/* REAL 47-Prefecture Japan Geographic Boundary Map */}
        <div className="lg:col-span-6">
          <RealJapan47Map
            selectedRegion={selectedRegion}
            selectedPrefCode={selectedPrefCode}
            onSelectPrefCode={(code) => {
              setSelectedPrefCode(code);
              if (code !== null) setSelectedRegion('All');
            }}
            onSelectRegion={(reg) => {
              setSelectedRegion(reg);
              setSelectedPrefCode(null);
            }}
          />
          {activeRegionMeta && (
            <div className="mt-2 border border-white/10 bg-[#120F0D] px-4 py-2.5 text-xs text-[#DFD3C2]">
              <strong className="text-[#C89248]">
                {activeRegionMeta.name} ({activeRegionMeta.zhName}):
              </strong>{' '}
              {activeRegionMeta.summary}
            </div>
          )}
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="space-y-4 border border-[#DDD4C5] bg-[#FAF8F4] p-4 sm:p-5">
        {/* Region Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedRegion('All');
              setSelectedPrefCode(null);
            }}
            className={`border px-3 py-1 text-xs font-medium transition ${
              selectedRegion === 'All' && selectedPrefCode === null
                ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
            }`}
          >
            All 47 Prefectures · 全日本 (47)
          </button>
          {JAPAN_REGIONS.map((r) => {
            const active = selectedRegion === r.id && selectedPrefCode === null;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setSelectedRegion(r.id);
                  setSelectedPrefCode(null);
                }}
                className={`border px-2.5 py-1 text-xs transition ${
                  active
                    ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                    : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                }`}
              >
                {r.name}{' '}
                <span className={`font-tc text-[10px] ${active ? 'text-[#C89248]' : 'text-[#7D7163]'}`}>
                  {r.zhName.split('（')[0]}
                </span>{' '}
                <span className="font-mono text-[10px] opacity-75">({regionCounts[r.id]})</span>
              </button>
            );
          })}
        </div>

        {/* Search + Water + Style Controls */}
        <div className="flex flex-col gap-3 border-t border-[#EAE2D3] pt-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prefecture (山形, 新潟, 兵庫), iconic brand (十四代, 新政, 獺祭, 而今, 黑龍, 飛露喜, 鍋島, 風之森), or sake rice (山田錦, 雄町)..."
              className="w-full border border-[#D4C9B6] bg-[#F6F2EA] py-2.5 pr-9 pl-10 text-sm text-[#1A1613] focus:border-[#A66B2C] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear sake search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#7A6F62] hover:text-[#1A1613]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by water hardness"
              value={waterFilter}
              onChange={(e) => setWaterFilter(e.target.value)}
              className="border border-[#D4C9B6] bg-[#F6F2EA] px-3 py-2 text-xs text-[#1A1613]"
            >
              {WATER_FILTERS.map((w) => (
                <option key={w} value={w}>
                  {w === 'All' ? 'All Water Types · 所有水質' : w}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by sake style"
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value)}
              className="border border-[#D4C9B6] bg-[#F6F2EA] px-3 py-2 text-xs text-[#1A1613]"
            >
              {STYLE_FILTERS.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Styles · 所有風味流派' : s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#6A6156]">
        <p>
          Showing <strong className="font-mono text-[#1A1613]">{filteredPrefectures.length}</strong> of{' '}
          <strong className="font-mono text-[#1A1613]">47</strong> Japanese prefectures (JIS 01 Hokkaido → 47 Okinawa).
        </p>
        {(selectedRegion !== 'All' || selectedPrefCode !== null || waterFilter !== 'All' || styleFilter !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedRegion('All');
              setSelectedPrefCode(null);
              setWaterFilter('All');
              setStyleFilter('All');
              setSearchQuery('');
            }}
            className="font-mono text-[11px] text-[#6D1D2C] hover:underline"
          >
            Reset All 47
          </button>
        )}
      </div>

      {/* 47 Prefecture Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredPrefectures.map((pref) => (
          <article
            key={pref.code}
            className="flex flex-col justify-between border border-[#DDD4C5] bg-[#FAF8F4] p-5 transition hover:border-[#A66B2C]/80"
          >
            <div>
              {/* Top Identity Row */}
              <div className="flex items-start justify-between gap-2 border-b border-[#EAE2D3] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#A66B2C]">
                      #{String(pref.code).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] text-[#7A6F62] uppercase">
                      {pref.region} · {pref.zhRegion}
                    </span>
                  </div>
                  <h3 className="mt-0.5 flex items-baseline gap-2 font-display text-2xl font-semibold text-[#1A1613]">
                    <span>{pref.name}</span>
                    <span className="font-tc text-base font-medium text-[#6D1D2C]">
                      {pref.kanji}
                    </span>
                  </h3>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="inline-flex items-center gap-1 border border-[#3B5266]/30 bg-[#3B5266]/10 px-2 py-0.5 font-mono text-[10px] text-[#283E50]">
                    <Droplets className="h-2.5 w-2.5" />
                    {pref.waterProfile}
                  </span>
                  <span className="bg-[#171412] px-2 py-0.5 font-tc text-[10px] text-[#C89248]">
                    {pref.styleTag.split(' ')[0]}
                  </span>
                </div>
              </div>

              {/* 3 Sensory Profile Meters (辛口 / 吟釀香 / 旨味) */}
              <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-[10px]">
                {[
                  { label: '辛口 Dry', val: pref.dryness, color: '#3B5266' },
                  { label: '吟釀香 Aroma', val: pref.aroma, color: '#A66B2C' },
                  { label: '旨味 Rich', val: pref.richness, color: '#6D1D2C' },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between font-mono text-[#5B5146]">
                      <span className="font-tc">{m.label}</span>
                      <span>{m.val}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-[#EAE2D3]">
                      <div
                        className="h-full"
                        style={{ width: `${m.val}%`, backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Iconic Brands / Breweries */}
              <div className="mt-4">
                <p className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#8C4E19] uppercase">
                  <Sparkles className="h-3 w-3" /> Iconic Sake Brands · 代表銘柄
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {pref.iconicBrands.map((b) => (
                    <span
                      key={b.name}
                      className="border border-[#DDD4C5] bg-[#F6F2EA] px-2 py-0.5 text-[11px] text-[#1A1613]"
                    >
                      <strong className="font-tc">{b.kanji}</strong>{' '}
                      <span className="text-[10px] text-[#6A6156]">({b.name})</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Signature Sake Rice */}
              <p className="mt-3 text-xs text-[#4B433B]">
                <strong className="font-tc text-[#1A1613]">代表酒米:</strong>{' '}
                {pref.signatureRice.join(' · ')}
              </p>

              {/* Terroir Note */}
              <p className="mt-2 text-xs leading-relaxed text-[#574E45]">{pref.terroirNote}</p>
            </div>

            {/* Serving Temp & Local Dish Footer */}
            <div className="mt-4 space-y-1.5 border-t border-[#EAE2D3] pt-3 text-[11px] text-[#4E463D]">
              <p className="flex items-center gap-1.5 font-mono text-[#2B2520]">
                <Thermometer className="h-3.5 w-3.5 shrink-0 text-[#A66B2C]" />
                <span>Ideal Temp: {pref.idealTemp}</span>
              </p>
              <p className="flex items-start gap-1.5">
                <UtensilsCrossed className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6D1D2C]" />
                <span>{pref.localPairing}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
