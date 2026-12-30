import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Award, GitBranch, Search, Sparkles, X } from 'lucide-react';
import { NAMED_COLLECTOR_BOTTLES } from '../data';
import { BRAND_LINEAGES } from '../data/brandLineages';
import type { AlcoholItem } from '../types/alcohol';
import { LINEAGE_MAP_CONFIGS } from '../utils/geo';
import { RealLineageRegionalMap } from './RealGeoMaps';

interface BrandLineageExplorerProps {
  onSelectAlcohol: (item: AlcoholItem) => void;
}

export const BrandLineageExplorer: React.FC<BrandLineageExplorerProps> = ({
  onSelectAlcohol,
}) => {
  const [selectedTreeId, setSelectedTreeId] = useState<string>(BRAND_LINEAGES[0].id);
  const [activeBranchIndex, setActiveBranchIndex] = useState<number | null>(null);
  const [brandSearch, setBrandSearch] = useState<string>('');

  const q = brandSearch.trim().toLowerCase();

  // When searching, scan across ALL 10 global lineage trees simultaneously!
  const searchResults = useMemo(() => {
    if (!q) return null;
    return BRAND_LINEAGES.map((tree) => {
      const matchingBranches = tree.branches
        .map((branch) => {
          const branchMatches =
            `${branch.branchName} ${branch.zhBranch} ${branch.terroirOrStyle} ${branch.flavorDNA.join(' ')}`
              .toLowerCase()
              .includes(q);
          const matchingHouses = branch.houses.filter((h) =>
            `${h.name} ${h.zhName || ''} ${h.tier || ''} ${h.signature}`
              .toLowerCase()
              .includes(q),
          );
          if (branchMatches) return branch;
          if (matchingHouses.length > 0) return { ...branch, houses: matchingHouses };
          return null;
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      if (matchingBranches.length === 0) return null;
      return { ...tree, branches: matchingBranches };
    }).filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [q]);

  const activeTree =
    BRAND_LINEAGES.find((t) => t.id === selectedTreeId) ?? BRAND_LINEAGES[0];

  const totalHouses = useMemo(
    () =>
      BRAND_LINEAGES.reduce(
        (sum, t) => sum + t.branches.reduce((bSum, b) => bSum + b.houses.length, 0),
        0,
      ),
    [],
  );

  const treesToRender = searchResults ?? [activeTree];

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="border border-[#2C251F] bg-[#171412] p-6 text-[#FAF8F4] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C89248] uppercase">
              <GitBranch className="h-3.5 w-3.5" />
              <span>Appellation &amp; House Genealogies · 全球產區與品牌系譜圖鑑</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Regional Lineages, Parent Distilleries &amp; Legendary Houses
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#CFC3B2]">
              Trace how geography, parent distilleries, mash bills, Grand Cru classifications, and aroma archetypes organize the world’s greatest brands—from Scotland’s five whisky regions and Kentucky’s core bourbon families to Bordeaux’s 1855 First Growths, China’s Baijiu aroma dynasties, Mexican Tequila NOM distilleries, and authentic Trappist abbeys.
            </p>
          </div>

          <div className="flex gap-6">
            <div>
              <p className="font-display text-3xl font-semibold text-[#C89248] tabular-nums">
                {BRAND_LINEAGES.length}
              </p>
              <p className="font-mono text-[10px] text-[#A89B8A] uppercase">Lineage Trees</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                {totalHouses}+
              </p>
              <p className="font-mono text-[10px] text-[#A89B8A] uppercase">Benchmark Houses</p>
            </div>
          </div>
        </div>

        {/* Cross-Lineage Brand Search */}
        <div className="relative mt-6">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A89B8A]" />
          <input
            type="text"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Search ANY legendary brand, distillery, NOM, or estate (e.g. Lagavulin, 山崎, Pappy, DRC, 茅台, 五糧液, Fortaleza, Foursquare, Westvleteren)..."
            className="w-full border border-white/20 bg-[#221D19] py-2.5 pr-10 pl-10 text-sm text-[#FAF8F4] placeholder:text-[#96897A] focus:border-[#C89248] focus:outline-none"
          />
          {brandSearch && (
            <button
              type="button"
              onClick={() => setBrandSearch('')}
              aria-label="Clear brand search"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#A89B8A] hover:text-[#FAF8F4]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Lineage Selector Grid (hidden during active cross-tree search) */}
      {!q && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {BRAND_LINEAGES.map((tree, idx) => {
            const active = tree.id === activeTree.id;
            return (
              <button
                key={tree.id}
                type="button"
                onClick={() => {
                  setSelectedTreeId(tree.id);
                  setActiveBranchIndex(null);
                }}
                className={`border p-3.5 text-left transition ${
                  active
                    ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                    : 'border-[#DDD4C5] bg-[#FAF8F4] text-[#1A1613] hover:border-[#A66B2C]'
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase ${
                    active ? 'text-[#C89248]' : 'text-[#8C4E19]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')} · {tree.branches.length} Branches
                </p>
                <p className="mt-1 font-display text-base leading-snug font-semibold">
                  {tree.title.split(':')[0]}
                </p>
                <p
                  className={`mt-0.5 truncate font-tc text-[11px] ${
                    active ? 'text-[#CEC2B0]' : 'text-[#6A6156]'
                  }`}
                >
                  {tree.zhTitle.split('：')[0]}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Tree Visualization */}
      {treesToRender.length === 0 ? (
        <div className="border border-[#DDD4C5] bg-[#FAF8F4] py-14 text-center">
          <p className="font-display text-2xl text-[#1A1613]">
            No brand or distillery matched “{brandSearch}”
          </p>
          <p className="mt-1 text-xs text-[#6A6156]">
            Try searching in Japanese Sake 47 Prefectures for Japanese sake brands (like 十四代, 獺祭, 新政), or try another distillery name.
          </p>
          <button
            type="button"
            onClick={() => setBrandSearch('')}
            className="mt-4 bg-[#171412] px-4 py-2 text-xs text-[#FAF8F4] hover:bg-[#A66B2C]"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {treesToRender.map((tree) => {
            const mapConfig = LINEAGE_MAP_CONFIGS[tree.id];
            const displayedBranches =
              !q && activeBranchIndex !== null
                ? tree.branches.filter((_, i) => i === activeBranchIndex)
                : tree.branches;

            return (
            <div key={tree.id} className="space-y-6">
              {/* Root Node + Real Geographic Lineage Map */}
              <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
                <div className="flex flex-col justify-between border-l-4 border-[#C89248] bg-[#FAF8F4] p-6 shadow-sm lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                        Lineage Root · {tree.countryOrScope}
                      </span>
                      <span className="font-tc text-xs text-[#6A6156]">{tree.zhTitle}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#1A1613]">
                      {tree.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C443B]">
                      {tree.overview}
                    </p>
                  </div>
                  {!q && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#EAE2D3] pt-3">
                      <button
                        type="button"
                        onClick={() => setActiveBranchIndex(null)}
                        className={`border px-2.5 py-1 text-[11px] transition ${
                          activeBranchIndex === null
                            ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                            : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D]'
                        }`}
                      >
                        All Branches ({tree.branches.length})
                      </button>
                      {tree.branches.map((b, i) => (
                        <button
                          key={b.branchName}
                          type="button"
                          onClick={() => setActiveBranchIndex(activeBranchIndex === i ? null : i)}
                          className={`border px-2.5 py-1 text-[11px] transition ${
                            activeBranchIndex === i
                              ? 'border-[#A66B2C] bg-[#A66B2C] text-white'
                              : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                          }`}
                        >
                          {b.branchName.split('(')[0].trim()}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {mapConfig && (
                  <div className="lg:col-span-6">
                    <RealLineageRegionalMap
                      config={mapConfig}
                      activeBranchIndex={!q ? activeBranchIndex : null}
                      onSelectBranchIndex={setActiveBranchIndex}
                    />
                  </div>
                )}
              </div>

              {/* Branch Hierarchy Rails */}
              <div className="relative space-y-6 border-l-2 border-[#C89248]/50 pl-5 sm:ml-4 sm:pl-8">
                {displayedBranches.map((branch, bIdx) => (
                  <div
                    key={branch.branchName}
                    className="relative border border-[#DDD4C5] bg-[#FAF8F4] p-5 sm:p-6"
                  >
                    {/* Horizontal Tree Connector Node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-7 -left-[26px] hidden h-0.5 w-6 bg-[#C89248]/70 sm:block"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-[23px] -left-[37px] hidden h-3 w-3 rounded-full border-2 border-[#FAF8F4] bg-[#C89248] sm:block"
                    />

                    {/* Branch Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAE2D3] pb-4">
                      <div>
                        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#6D1D2C] uppercase">
                          Branch {String(bIdx + 1).padStart(2, '0')} · 支系
                        </span>
                        <h4 className="mt-0.5 font-display text-2xl font-semibold text-[#1A1613]">
                          {branch.branchName}
                        </h4>
                        <p className="font-tc text-xs text-[#6A6156]">{branch.zhBranch}</p>
                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#4E463D]">
                          {branch.terroirOrStyle}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {branch.flavorDNA.map((dna) => (
                          <span
                            key={dna}
                            className="inline-flex items-center gap-1 border border-[#A66B2C]/30 bg-[#A66B2C]/10 px-2.5 py-1 text-[11px] font-medium text-[#7A4B1A]"
                          >
                            <Sparkles className="h-3 w-3" />
                            {dna}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Houses / Distilleries Leaf Nodes */}
                    <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                      {branch.houses.map((house) => {
                        const houseKey = `${house.name} ${house.zhName || ''}`.toLowerCase();
                        const matchedBottles = NAMED_COLLECTOR_BOTTLES.filter((b) => {
                          if (!b.brand) return false;
                          const brandCore = b.brand
                            .toLowerCase()
                            .replace(/^(the |château |domaine de la |domaine |tenuta san guido |trappist |trappistes |brasserie d’|champagne |marchesi |fratelli |ron )/i, '')
                            .split('(')[0]
                            .trim();
                          return (
                            (brandCore.length >= 3 && houseKey.includes(brandCore)) ||
                            (b.zhBrand && houseKey.includes(b.zhBrand.split('（')[0].toLowerCase()))
                          );
                        });

                        return (
                        <div
                          key={house.name}
                          className="flex flex-col justify-between border border-[#E6DEC9] bg-[#F6F2EA] p-4 transition hover:border-[#A66B2C]"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h5 className="font-display text-lg leading-snug font-semibold text-[#1A1613]">
                                {house.name}
                              </h5>
                              {house.founded && (
                                <span className="shrink-0 font-mono text-[10px] text-[#8C4E19]">
                                  Est. {house.founded}
                                </span>
                              )}
                            </div>
                            {house.zhName && (
                              <p className="mt-0.5 font-tc text-xs text-[#6A6156]">{house.zhName}</p>
                            )}
                            {house.tier && (
                              <span className="mt-2 inline-flex items-center gap-1 bg-[#171412] px-2 py-0.5 font-mono text-[10px] text-[#C89248]">
                                <Award className="h-2.5 w-2.5" />
                                {house.tier}
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="mt-3 border-t border-[#E6DEC9] pt-2.5 text-xs leading-relaxed text-[#474038]">
                              {house.signature}
                            </p>
                            {matchedBottles.length > 0 && (
                              <div className="mt-3 border-t border-[#E6DEC9] pt-2.5">
                                <p className="mb-1.5 font-mono text-[9.5px] font-semibold tracking-wider text-[#8C4E19] uppercase">
                                  Bottlings in Vault ({matchedBottles.length}) · 點擊品鑑型號:
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {matchedBottles.map((b) => (
                                    <button
                                      key={b.id}
                                      type="button"
                                      onClick={() => onSelectAlcohol(b)}
                                      className="inline-flex items-center gap-1 bg-[#171412] px-2 py-0.5 text-[10.5px] text-[#F2DFC0] transition hover:bg-[#A66B2C] hover:text-white"
                                    >
                                      <span>
                                        {b.name
                                          .replace(b.brand || '', '')
                                          .replace(/^[\s–-]+/, '')
                                          .slice(0, 24) || b.name}
                                      </span>
                                      <ArrowUpRight className="h-2.5 w-2.5" />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
