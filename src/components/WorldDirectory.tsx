import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Globe2, Search, Sparkles, X } from 'lucide-react';
import { ALCOHOL_MAP, ALCOHOLS, CATEGORIES, CATEGORY_MAP, CONTINENTS, WORLD_LEXICON } from '../data';
import type { AlcoholItem, CategoryId } from '../types/alcohol';

interface WorldDirectoryProps {
  onSelectAlcohol: (item: AlcoholItem) => void;
  onOpenCategoryKnowledge: (catId: CategoryId) => void;
}

interface UnifiedGlobalEntry {
  key: string;
  name: string;
  zhName: string;
  country: string;
  continent: string;
  categoryId: CategoryId;
  abv: string;
  rawMaterial: string;
  flavorSummary: string;
  hasFullDossier: boolean;
  dossierItem?: AlcoholItem;
  relatedDossierItem?: AlcoholItem;
}

export const WorldDirectory: React.FC<WorldDirectoryProps> = ({
  onSelectAlcohol,
  onOpenCategoryKnowledge,
}) => {
  const [selectedContinent, setSelectedContinent] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyDossiers, setOnlyDossiers] = useState<boolean>(false);

  const allEntries: UnifiedGlobalEntry[] = useMemo(() => {
    const featured: UnifiedGlobalEntry[] = ALCOHOLS.map((a) => ({
      key: `bottle-${a.id}`,
      name: a.name,
      zhName: a.zhName,
      country: a.origin.country,
      continent: a.origin.continent === 'Americas' ? 'North America' : a.origin.continent,
      categoryId: a.categoryId,
      abv: `${a.production.abv}%`,
      rawMaterial: a.production.baseIngredients[0],
      flavorSummary: `${a.tasting.topNotes.notes.slice(0, 2).join(', ')} · ${a.tasting.heartNotes.notes.slice(0, 2).join(', ')}`,
      hasFullDossier: true,
      dossierItem: a,
    }));

    const lexicon: UnifiedGlobalEntry[] = WORLD_LEXICON.map((entry, i) => ({
      key: `lex-${i}-${entry.name}`,
      name: entry.name,
      zhName: entry.zhName,
      country: entry.country,
      continent: entry.continent,
      categoryId: entry.categoryId,
      abv: entry.abv,
      rawMaterial: entry.rawMaterial,
      flavorSummary: entry.flavorSummary,
      hasFullDossier: false,
      relatedDossierItem: entry.featuredBottleId ? ALCOHOL_MAP[entry.featuredBottleId] : undefined,
    }));

    return [...featured, ...lexicon].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const continentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of allEntries) {
      counts[e.continent] = (counts[e.continent] || 0) + 1;
    }
    return counts;
  }, [allEntries]);

  const totalCountries = useMemo(() => {
    const set = new Set<string>();
    for (const e of allEntries) {
      e.country.split(/[&,]/).forEach((c) => {
        const cleaned = c.trim();
        if (cleaned) set.add(cleaned);
      });
    }
    return set.size;
  }, [allEntries]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allEntries.filter((e) => {
      if (onlyDossiers && !e.hasFullDossier) return false;
      if (selectedContinent !== 'all' && e.continent !== selectedContinent) return false;
      if (selectedCategory !== 'all' && e.categoryId !== selectedCategory) return false;
      if (!q) return true;
      return `${e.name} ${e.zhName} ${e.country} ${e.continent} ${e.rawMaterial} ${e.flavorSummary} ${CATEGORY_MAP[e.categoryId].name}`
        .toLowerCase()
        .includes(q);
    });
  }, [allEntries, onlyDossiers, selectedContinent, selectedCategory, searchQuery]);

  return (
    <section className="space-y-8">
      {/* Header Banner */}
      <div className="border border-[#2C251F] bg-[#171412] p-6 text-[#FAF8F4] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C89248] uppercase">
              <Globe2 className="h-3.5 w-3.5" />
              <span>Complete Global Alcohol Index · 全世界酒類完整總目錄</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              {allEntries.length} World Alcohols Across {totalCountries}+ Nations &amp; All 6 Continents
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#CFC3B2]">
              Every major spirit, wine appellation, beer style, and indigenous traditional ferment worldwide—from Scottish Islay malts and Georgian 8,000-year Qvevri clay wines to Ethiopian honey Tej, Sri Lankan coconut-blossom Arrack, Mongolian Airag, Bolivian Singani, and Goan Cashew Feni.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-5 border-t border-white/10 pt-4 sm:border-t-0 sm:pt-0">
            <div>
              <p className="font-display text-3xl font-semibold text-[#C89248] tabular-nums">
                {allEntries.length}
              </p>
              <p className="font-mono text-[10px] text-[#A89B8A] uppercase">Total Drinks</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                {ALCOHOLS.length}
              </p>
              <p className="font-mono text-[10px] text-[#A89B8A] uppercase">Full Dossiers</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                {totalCountries}+
              </p>
              <p className="font-mono text-[10px] text-[#A89B8A] uppercase">Countries</p>
            </div>
          </div>
        </div>

        {/* Continent Visual Tiles */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-6 sm:grid-cols-4 lg:grid-cols-9">
          <button
            type="button"
            onClick={() => setSelectedContinent('all')}
            className={`border px-3 py-2.5 text-left transition ${
              selectedContinent === 'all'
                ? 'border-[#C89248] bg-[#C89248] text-[#151210]'
                : 'border-white/15 bg-white/[0.03] text-[#FAF8F4] hover:border-[#C89248]'
            }`}
          >
            <p className="font-mono text-[10px] uppercase opacity-80">World</p>
            <p className="font-display text-sm font-semibold">All Earth</p>
            <p className="font-mono text-[11px] font-bold">{allEntries.length}</p>
          </button>

          {CONTINENTS.map((c) => {
            const active = selectedContinent === c.id;
            const count = continentCounts[c.id] || 0;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedContinent(c.id)}
                className={`border px-3 py-2.5 text-left transition ${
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

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 border border-[#DDD4C5] bg-[#FAF8F4] p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ANY world alcohol, country, or ingredient (e.g. Ouzo, Feni, Pulque, Pálinka, Singani, Mongolia, Ethiopia, Honey)..."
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

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as CategoryId | 'all')}
          className="border border-[#D4C9B6] bg-[#F6F2EA] px-3 py-2.5 text-xs text-[#1A1613]"
        >
          <option value="all">All 13 Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.zhName})
            </option>
          ))}
        </select>

        <label className="inline-flex cursor-pointer items-center gap-2 border border-[#D4C9B6] bg-[#F6F2EA] px-3 py-2.5 text-xs text-[#2B2520]">
          <input
            type="checkbox"
            checked={onlyDossiers}
            onChange={(e) => setOnlyDossiers(e.target.checked)}
            className="accent-[#A66B2C]"
          />
          <span>Full Dossiers Only ({ALCOHOLS.length})</span>
        </label>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-[#6A6156]">
        <p>
          Showing <strong className="font-mono text-[#1A1613]">{filtered.length}</strong> world alcohols
          {selectedContinent !== 'all' ? ` in ${selectedContinent}` : ''}.
        </p>
        <p className="font-mono text-[10px] uppercase">
          Gold Badge = Full Interactive Sommelier Dossier · Click any row to explore
        </p>
      </div>

      {/* Dense, Scannable Global Index Table / Cards */}
      <div className="overflow-x-auto border border-[#DDD4C5] bg-[#FAF8F4]">
        <table className="w-full min-w-[780px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#DDD4C5] bg-[#EFE9DD] font-mono text-[10px] tracking-wider text-[#6A6156] uppercase">
              <th className="px-4 py-3">Alcohol Name · 酒款名稱</th>
              <th className="px-4 py-3">Origin · 產國與洲別</th>
              <th className="px-4 py-3">Category · 類別</th>
              <th className="px-4 py-3">ABV</th>
              <th className="px-4 py-3">Made From · 核心原料</th>
              <th className="px-4 py-3">Flavor &amp; Character · 風味特徵</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE2D3]">
            {filtered.map((entry) => {
              const cat = CATEGORY_MAP[entry.categoryId];
              return (
                <tr
                  key={entry.key}
                  onClick={() => {
                    if (entry.dossierItem) onSelectAlcohol(entry.dossierItem);
                    else if (entry.relatedDossierItem) onSelectAlcohol(entry.relatedDossierItem);
                    else onOpenCategoryKnowledge(entry.categoryId);
                  }}
                  className="cursor-pointer transition hover:bg-[#F3EDE1]"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      {entry.hasFullDossier && (
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A66B2C]" />
                      )}
                      <div>
                        <p className="font-display text-base font-semibold text-[#1A1613]">
                          {entry.name}
                        </p>
                        <p className="font-tc text-[11px] text-[#6A6156]">{entry.zhName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-[#1A1613]">{entry.country}</p>
                    <p className="font-mono text-[10px] text-[#8C4E19]">{entry.continent}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-block border border-[#DDD4C5] bg-[#F6F2EA] px-2 py-0.5 text-[11px] text-[#3B342D]">
                      {cat.name}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[11px] font-medium tabular-nums text-[#1A1613]">
                    {entry.abv}
                  </td>
                  <td className="max-w-[180px] px-4 py-3.5 text-[#4B433B]">{entry.rawMaterial}</td>
                  <td className="max-w-[260px] px-4 py-3.5 leading-relaxed text-[#4F473E]">
                    {entry.flavorSummary}
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    {entry.dossierItem ? (
                      <span className="inline-flex items-center gap-1 bg-[#171412] px-2.5 py-1 font-mono text-[10px] text-[#C89248]">
                        Full Dossier <ArrowUpRight className="h-3 w-3" />
                      </span>
                    ) : entry.relatedDossierItem ? (
                      <span className="inline-flex items-center gap-1 border border-[#C89248]/50 px-2.5 py-1 font-mono text-[10px] text-[#8C4E19]">
                        Similar Bottle <ArrowUpRight className="h-3 w-3" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 border border-[#DDD4C5] px-2.5 py-1 font-mono text-[10px] text-[#5B5146]">
                        <BookOpen className="h-3 w-3" /> Guide
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
