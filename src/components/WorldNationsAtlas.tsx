import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Award, Globe2, Library, MapPin, Search, Sparkles, X } from 'lucide-react';
import { ALCOHOL_MAP, ALCOHOLS, CONTINENTS, WORLD_LEXICON } from '../data';
import { WORLD_COUNTRIES } from '../data/worldCountries';
import type { AlcoholItem, CategoryId } from '../types/alcohol';
import { RealWorldAtlasMap } from './RealGeoMaps';
import { WorldDirectory } from './WorldDirectory';

interface WorldNationsAtlasProps {
  onSelectAlcohol: (item: AlcoholItem) => void;
  onOpenCategoryKnowledge: (catId: CategoryId) => void;
}

export const WorldNationsAtlas: React.FC<WorldNationsAtlasProps> = ({
  onSelectAlcohol,
  onOpenCategoryKnowledge,
}) => {
  const [subView, setSubView] = useState<'nations' | 'directory'>('nations');
  const [selectedContinent, setSelectedContinent] = useState<string>('all');
  const [selectedCountryCode, setSelectedCountryCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const individualNationCount = useMemo(() => {
    const names = new Set<string>();
    WORLD_COUNTRIES.forEach((entry) => {
      entry.country
        .replace(/\([^)]*\)/g, '')
        .split(/[,&/]/)
        .forEach((part) => {
          const clean = part.trim();
          if (clean) names.add(clean);
        });
    });
    return names.size;
  }, []);

  const continentCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of WORLD_COUNTRIES) {
      map[c.continent] = (map[c.continent] || 0) + 1;
    }
    return map;
  }, []);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORLD_COUNTRIES.filter((c) => {
      if (selectedCountryCode) {
        // Clicking United Kingdom on Natural Earth highlights Scotland, England & Wales
        if (selectedCountryCode === 'GB-SCT') {
          if (c.code !== 'GB-SCT' && c.code !== 'GB-ENG' && c.code !== 'GB-WLS') return false;
        } else if (c.code !== selectedCountryCode) {
          return false;
        }
      }
      if (selectedContinent !== 'all' && c.continent !== selectedContinent) return false;
      if (!q) return true;
      return [
        c.country,
        c.zhCountry,
        c.code,
        c.continent,
        ...c.nationalDrinks,
        ...c.keyRegions,
        ...c.iconicBrands,
        c.signatureFlavor,
        c.drinkingCulture || '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [selectedContinent, selectedCountryCode, searchQuery]);

  const totalDirectory = ALCOHOLS.length + WORLD_LEXICON.length;

  return (
    <section className="space-y-8">
      {/* Sub-view Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C5] pb-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#A66B2C] uppercase">
            World Geography of Alcohol · 全球國家與酒類全書
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#1A1613] sm:text-4xl">
            Every Alcohol-Producing Nation on Earth
          </h2>
        </div>

        <div className="flex border border-[#DDD4C5] bg-[#FAF8F4] p-1">
          <button
            type="button"
            onClick={() => setSubView('nations')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition ${
              subView === 'nations'
                ? 'bg-[#171412] text-[#FAF8F4]'
                : 'text-[#5A5147] hover:text-[#1A1613]'
            }`}
          >
            <Globe2 className="h-3.5 w-3.5 text-[#C89248]" />
            <span>Countries Atlas ({individualNationCount}+ Nations)</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView('directory')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition ${
              subView === 'directory'
                ? 'bg-[#171412] text-[#FAF8F4]'
                : 'text-[#5A5147] hover:text-[#1A1613]'
            }`}
          >
            <Library className="h-3.5 w-3.5 text-[#C89248]" />
            <span>A–Z World Directory ({totalDirectory} Drinks)</span>
          </button>
        </div>
      </div>

      {subView === 'directory' ? (
        <WorldDirectory
          onSelectAlcohol={onSelectAlcohol}
          onOpenCategoryKnowledge={onOpenCategoryKnowledge}
        />
      ) : (
        <div className="space-y-7">
          {/* REAL Natural Earth 50m World Cartographic Map */}
          <RealWorldAtlasMap
            selectedContinent={selectedContinent}
            selectedCountryCode={selectedCountryCode}
            onSelectCountryCode={setSelectedCountryCode}
            onSelectAlcohol={onSelectAlcohol}
          />

          {/* Dark Continental Zoom & Filter Bar */}
          <div className="border border-[#2C251F] bg-[#171412] p-5 text-[#FAF8F4]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-2xl text-xs leading-relaxed text-[#CFC3B2] sm:text-sm">
                Explore <strong className="text-[#FAF8F4]">{WORLD_COUNTRIES.length} country profiles</strong> representing over{' '}
                <strong className="text-[#C89248]">{individualNationCount}+ drinking nations &amp; territories</strong> across all 6 inhabited continents. Select a continent below to zoom the real map.
              </p>
              <span className="font-mono text-[11px] text-[#C89248] uppercase">
                Click any nation on the map or cards below
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-9">
              <button
                type="button"
                onClick={() => {
                  setSelectedContinent('all');
                  setSelectedCountryCode(null);
                }}
                className={`border px-3 py-2 text-left transition ${
                  selectedContinent === 'all' && !selectedCountryCode
                    ? 'border-[#C89248] bg-[#C89248] text-[#151210]'
                    : 'border-white/15 bg-white/[0.03] text-[#FAF8F4] hover:border-[#C89248]'
                }`}
              >
                <p className="font-mono text-[10px] uppercase opacity-80">Global</p>
                <p className="font-display text-sm font-semibold">All Earth</p>
                <p className="font-mono text-[11px] font-bold">{WORLD_COUNTRIES.length}</p>
              </button>

              {CONTINENTS.map((c) => {
                const active = selectedContinent === c.id;
                const count = continentCounts[c.id] || 0;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedContinent(c.id);
                      setSelectedCountryCode(null);
                    }}
                    className={`border px-3 py-2 text-left transition ${
                      active
                        ? 'border-[#C89248] bg-[#C89248] text-[#151210]'
                        : 'border-white/15 bg-white/[0.03] text-[#FAF8F4] hover:border-[#C89248]'
                    }`}
                  >
                    <p className={`font-tc text-[10px] ${active ? 'text-[#151210]/80' : 'text-[#C89248]'}`}>
                      {c.zh}
                    </p>
                    <p className="truncate font-display text-sm font-semibold">{c.id}</p>
                    <p className="font-mono text-[11px] font-bold">{count}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col gap-3 border border-[#DDD4C5] bg-[#FAF8F4] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any country (e.g. France, 台灣, Finland, Kenya, Armenia, Peru), national drink (Ouzo, Tej, Feni, Arak), or brand..."
                className="w-full border border-[#D4C9B6] bg-[#F6F2EA] py-2.5 pr-9 pl-10 text-sm text-[#1A1613] focus:border-[#A66B2C] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#7A6F62] hover:text-[#1A1613]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <span className="font-mono text-xs text-[#6A6156]">
              Showing <strong className="text-[#1A1613]">{filteredCountries.length}</strong> country profiles
            </span>
          </div>

          {/* Country Profiles Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredCountries.map((c) => {
              const linkedBottles = (c.linkedBottleIds || [])
                .map((id) => ALCOHOL_MAP[id])
                .filter((x): x is AlcoholItem => Boolean(x));

              return (
                <article
                  key={c.code}
                  className="flex flex-col justify-between border border-[#DDD4C5] bg-[#FAF8F4] p-5 transition hover:border-[#A66B2C]/70"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-[#EAE2D3] pb-3">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#A66B2C] uppercase">
                          {c.continent}
                        </span>
                        <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#1A1613]">
                          {c.country}
                        </h3>
                        <p className="font-tc text-xs text-[#6A6156]">{c.zhCountry}</p>
                      </div>
                      <span className="border border-[#DDD4C5] bg-[#171412] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C89248]">
                        {c.code}
                      </span>
                    </div>

                    {/* National Drinks */}
                    <div className="mt-3.5">
                      <p className="font-mono text-[10px] tracking-wider text-[#7A6F62] uppercase">
                        National Drinks · 國酒與代表品類
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {c.nationalDrinks.map((d) => (
                          <span
                            key={d}
                            className="border border-[#A66B2C]/30 bg-[#A66B2C]/10 px-2 py-0.5 text-[11px] font-medium text-[#6F4215]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Regions & Iconic Brands */}
                    <div className="mt-3.5 space-y-2 text-xs">
                      <p className="flex items-start gap-1.5 text-[#3F3831]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6D1D2C]" />
                        <span>
                          <strong className="text-[#1A1613]">Regions:</strong> {c.keyRegions.join(' · ')}
                        </span>
                      </p>
                      <p className="flex items-start gap-1.5 text-[#3F3831]">
                        <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A66B2C]" />
                        <span>
                          <strong className="text-[#1A1613]">Iconic Houses:</strong> {c.iconicBrands.join(', ')}
                        </span>
                      </p>
                    </div>

                    {/* Flavor & Culture */}
                    <div className="mt-3.5 border-t border-[#ECE4D5] pt-3 text-xs leading-relaxed text-[#524940]">
                      <p>{c.signatureFlavor}</p>
                      {c.drinkingCulture && (
                        <p className="mt-1.5 italic text-[#6D6256]">{c.drinkingCulture}</p>
                      )}
                    </div>
                  </div>

                  {/* Linked Full Sommelier Dossiers */}
                  {linkedBottles.length > 0 && (
                    <div className="mt-4 border-t border-[#E6DEC9] pt-3">
                      <p className="mb-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-[#2F473E] uppercase">
                        <Sparkles className="h-3 w-3" /> Full Sommelier Dossiers Available:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {linkedBottles.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => onSelectAlcohol(b)}
                            className="inline-flex items-center gap-1 bg-[#171412] px-2.5 py-1 text-[11px] text-[#F2DFC0] transition hover:bg-[#A66B2C] hover:text-white"
                          >
                            <span>{b.name.split(' ').slice(0, 3).join(' ')}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
