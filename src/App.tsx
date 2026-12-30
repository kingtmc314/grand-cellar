import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Compass,
  Filter,
  GitBranch,
  Globe2,
  Map as MapIcon,
  Scale,
  Search,
  SlidersHorizontal,
  Sparkles,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import { AlcoholCard } from './components/AlcoholCard';
import { AlcoholDossierModal } from './components/AlcoholDossierModal';
import { BrandLineageExplorer } from './components/BrandLineageExplorer';
import { DiningAndCellarTool } from './components/DiningAndCellarTool';
import { FlavorMapAndCompare } from './components/FlavorMapAndCompare';
import { JapanSakeAtlas } from './components/JapanSakeAtlas';
import { KnowledgeAcademy } from './components/KnowledgeAcademy';
import { SommelierFinder } from './components/SommelierFinder';
import { WorldNationsAtlas } from './components/WorldNationsAtlas';
import {
  ALCOHOLS,
  CATEGORIES,
  CONTINENTS,
  MASTER_FAMILIES,
  NAMED_BRANDS,
  NAMED_COLLECTOR_BOTTLES,
  RAW_MATERIAL_FILTERS,
  WORLD_LEXICON,
} from './data';
import { BRAND_LINEAGES } from './data/brandLineages';
import { JAPAN_SAKE_47 } from './data/japanSake47';
import { WORLD_COUNTRIES } from './data/worldCountries';
import type { AlcoholItem, CategoryId, FamilyId } from './types/alcohol';
import { assetUrl } from './utils/assets';

type PrimaryView = 'catalog' | 'nations' | 'lineages' | 'sake47' | 'knowledge' | 'tools';
type ToolSubTab = 'finder' | 'atlas' | 'dining';
type SortMode = 'curated' | 'abv-asc' | 'abv-desc' | 'sweet-desc' | 'smoke-desc' | 'fruit-desc';

export function App() {
  const [view, setView] = useState<PrimaryView>('catalog');
  const [toolTab, setToolTab] = useState<ToolSubTab>('finder');
  const [selectedFamily, setSelectedFamily] = useState<FamilyId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedContinent, setSelectedContinent] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [catalogScope, setCatalogScope] = useState<'all' | 'named' | 'archetypes'>('all');
  const [visibleLimit, setVisibleLimit] = useState<number>(24);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<SortMode>('curated');
  const [knowledgeCategory, setKnowledgeCategory] = useState<CategoryId>('whisky');

  const [activeDossier, setActiveDossier] = useState<AlcoholItem | null>(null);
  const [comparedItems, setComparedItems] = useState<AlcoholItem[]>([
    ALCOHOLS[0], // The Macallan 12 Double Cask
    ALCOHOLS[1], // The Macallan 12 Sherry Oak
    ALCOHOLS[3], // The Macallan 18 Sherry Oak
  ]);

  const toggleCompare = (item: AlcoholItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setComparedItems((prev) => {
      const exists = prev.some((x) => x.id === item.id);
      if (exists) return prev.filter((x) => x.id !== item.id);
      if (prev.length >= 3) return prev;
      return [...prev, item];
    });
  };

  const openCategoryKnowledge = (catId: CategoryId) => {
    setKnowledgeCategory(catId);
    setView('knowledge');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openComparatorTool = () => {
    setView('tools');
    setToolTab('atlas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const visibleCategories = useMemo(() => {
    if (selectedFamily === 'all') return CATEGORIES;
    return CATEGORIES.filter((c) => c.familyId === selectedFamily);
  }, [selectedFamily]);

  const continentCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const a of ALCOHOLS) {
      const c = a.origin.continent === 'Americas' ? 'North America' : a.origin.continent;
      map[c] = (map[c] || 0) + 1;
    }
    return map;
  }, []);

  const filteredAlcohols = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const materialSpec = RAW_MATERIAL_FILTERS.find((m) => m.id === selectedMaterial);

    const list = ALCOHOLS.filter((item) => {
      if (catalogScope === 'named' && !item.brand) return false;
      if (catalogScope === 'archetypes' && item.brand) return false;
      if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false;
      if (selectedFamily !== 'all' && item.familyId !== selectedFamily) return false;
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) return false;

      if (selectedContinent !== 'all') {
        const c = item.origin.continent === 'Americas' ? 'North America' : item.origin.continent;
        if (c !== selectedContinent) return false;
      }

      if (materialSpec && materialSpec.id !== 'all') {
        const ingText = `${item.production.baseIngredients.join(' ')} ${item.name}`.toLowerCase();
        const matchesMat = materialSpec.keywords.some((kw) => ingText.includes(kw));
        if (!matchesMat) return false;
      }

      if (!q) return true;

      const haystack = [
        item.brand || '',
        item.zhBrand || '',
        item.name,
        item.zhName,
        item.subtitle,
        item.shortSummary,
        item.origin.country,
        item.origin.region,
        item.origin.continent,
        ...item.tasting.topNotes.notes,
        ...item.tasting.heartNotes.notes,
        ...item.tasting.baseNotes.notes,
        ...item.production.baseIngredients,
        ...item.pairings.map((p) => p.dish),
        ...item.sommelier.flavorFamilies,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortMode === 'curated') return list;
    return [...list].sort((a, b) => {
      switch (sortMode) {
        case 'abv-asc':
          return a.production.abv - b.production.abv;
        case 'abv-desc':
          return b.production.abv - a.production.abv;
        case 'sweet-desc':
          return b.sensory.sweetness - a.sensory.sweetness;
        case 'smoke-desc':
          return b.sensory.smoke - a.sensory.smoke;
        case 'fruit-desc':
          return b.sensory.fruitFloral - a.sensory.fruitFloral;
        default:
          return 0;
      }
    });
  }, [selectedFamily, selectedCategory, selectedContinent, selectedMaterial, selectedBrand, catalogScope, searchQuery, sortMode]);

  const totalCountries = useMemo(() => {
    const s = new Set<string>();
    WORLD_COUNTRIES.forEach((entry) =>
      entry.country
        .replace(/\([^)]*\)/g, '')
        .split(/[,&/]/)
        .forEach((c) => {
          const t = c.trim();
          if (t) s.add(t);
        }),
    );
    return s.size;
  }, []);

  const totalGlobalEntries = ALCOHOLS.length + WORLD_LEXICON.length;

  const hasActiveFilters =
    selectedFamily !== 'all' ||
    selectedCategory !== 'all' ||
    selectedContinent !== 'all' ||
    selectedMaterial !== 'all' ||
    selectedBrand !== 'all' ||
    catalogScope !== 'all' ||
    Boolean(searchQuery);

  const clearAllFilters = () => {
    setSelectedFamily('all');
    setSelectedCategory('all');
    setSelectedContinent('all');
    setSelectedMaterial('all');
    setSelectedBrand('all');
    setCatalogScope('all');
    setSearchQuery('');
    setVisibleLimit(24);
  };

  const visibleAlcohols = filteredAlcohols.slice(0, visibleLimit);

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1A1613]">
      {/* Sticky Luxury Editorial Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#DDD4C5] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Masthead */}
          <button
            type="button"
            onClick={() => {
              setView('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center border border-[#C89248]/60 bg-[#171412] text-[#C89248]">
              <Wine className="h-4 w-4" />
            </div>
            <div>
              <span className="block font-display text-lg leading-none font-bold tracking-[0.06em] text-[#1A1613]">
                GRAND CELLAR
              </span>
              <span className="mt-0.5 block font-mono text-[9px] tracking-[0.16em] text-[#7D7163] uppercase">
                World Alcohol Atlas · 全球酒典
              </span>
            </div>
          </button>

          {/* Primary Navigation — All 6 Master Encyclopedias */}
          <nav className="flex flex-wrap items-center gap-1" aria-label="Primary navigation">
            {(
              [
                { id: 'catalog', label: 'Catalog', zh: '圖鑑', icon: Wine },
                { id: 'nations', label: 'All Nations', zh: '全球國家', icon: Globe2 },
                { id: 'lineages', label: 'Brand Lineages', zh: '品牌系譜', icon: GitBranch },
                { id: 'sake47', label: 'Japan 47 Sake', zh: '清酒47縣', icon: MapIcon },
                { id: 'knowledge', label: 'Academy', zh: '酒類知識', icon: BookOpen },
                { id: 'tools', label: 'Tools', zh: '選酒工具', icon: Sparkles },
              ] as const
            ).map((nav) => {
              const Icon = nav.icon;
              const active = view === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => {
                    setView(nav.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
                    active
                      ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                      : 'border-transparent text-[#4F473E] hover:border-[#DDD4C5] hover:bg-[#EFE9DD] hover:text-[#1A1613]'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#C89248]' : 'text-[#8C4E19]'}`} />
                  <span>{nav.label}</span>
                  <span
                    className={`hidden font-tc text-[10px] xl:inline ${
                      active ? 'text-[#C89248]' : 'text-[#8A7D6F]'
                    }`}
                  >
                    {nav.zh}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Editorial Hero Showcase (Catalog View) */}
      {view === 'catalog' && (
        <section className="relative overflow-hidden border-b border-[#2C251F] bg-[#151210] text-[#FAF8F4]">
          <div className="absolute inset-0">
            <img
              src={assetUrl('/images/hero-cellar.jpg')}
              alt="Grand Cellar global tasting library"
              className="h-full w-full object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151210] via-[#151210]/85 to-[#151210]/45" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#C89248] uppercase">
                The Complete Global Sommelier Atlas · 全世界酒類、產區品牌系譜與日本 47 縣清酒全書
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-6xl">
                Every Great Spirit, Wine, Brew &amp; Regional Heritage on Earth — Decoded.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D8CCB9] sm:text-base">
                Explore <strong className="text-[#FAF8F4]">{ALCOHOLS.length} full Sommelier Dossiers</strong>,{' '}
                <strong className="text-[#FAF8F4]">{totalCountries}+ countries worldwide</strong>,{' '}
                <strong className="text-[#FAF8F4]">{BRAND_LINEAGES.length} regional brand genealogies</strong>, and{' '}
                <strong className="text-[#FAF8F4]">all {JAPAN_SAKE_47.length} Japanese sake prefectures</strong>—complete with{' '}
                <span className="font-tc text-[#E9C386]">前調・中調・後調</span> tasting timelines, 8-axis sensory radars, dining pairings, and storage science.
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setView('tools');
                    setToolTab('finder');
                  }}
                  className="inline-flex items-center gap-2 bg-[#C89248] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#151210] uppercase transition hover:bg-[#DAA65D]"
                >
                  <Sparkles className="h-4 w-4" />
                  Sommelier Finder · 智能選酒
                </button>
                <button
                  type="button"
                  onClick={() => setView('nations')}
                  className="inline-flex items-center gap-2 border border-[#C89248]/50 bg-white/5 px-4 py-2.5 text-xs font-medium tracking-wider text-[#F2DFC0] uppercase backdrop-blur-sm transition hover:bg-[#C89248] hover:text-[#151210]"
                >
                  <Globe2 className="h-4 w-4" />
                  {totalCountries}+ Nations · 全球國家
                </button>
                <button
                  type="button"
                  onClick={() => setView('lineages')}
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-medium tracking-wider text-[#FAF8F4] uppercase backdrop-blur-sm transition hover:border-[#C89248] hover:text-[#C89248]"
                >
                  <GitBranch className="h-4 w-4" />
                  Brand Lineages · 品牌系譜
                </button>
                <button
                  type="button"
                  onClick={() => setView('sake47')}
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-medium tracking-wider text-[#FAF8F4] uppercase backdrop-blur-sm transition hover:border-[#C89248] hover:text-[#C89248]"
                >
                  <MapIcon className="h-4 w-4" />
                  Japan 47 Sake · 清酒 47 縣
                </button>
              </div>
            </div>

            {/* Live Editorial Metrics Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-5 lg:max-w-4xl">
              <div>
                <p className="font-display text-3xl font-semibold text-[#C89248] tabular-nums">
                  {totalCountries}+
                </p>
                <p className="font-mono text-[10px] tracking-wider text-[#B6A997] uppercase">
                  World Nations · 全球國家
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                  {ALCOHOLS.length}
                </p>
                <p className="font-mono text-[10px] tracking-wider text-[#B6A997] uppercase">
                  Full Dossiers · 深度檔案
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                  {totalGlobalEntries}+
                </p>
                <p className="font-mono text-[10px] tracking-wider text-[#B6A997] uppercase">
                  Directory Styles · 全球酒款
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                  {BRAND_LINEAGES.length}
                </p>
                <p className="font-mono text-[10px] tracking-wider text-[#B6A997] uppercase">
                  Brand Lineages · 產區系譜
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#FAF8F4] tabular-nums">
                  {JAPAN_SAKE_47.length}
                </p>
                <p className="font-mono text-[10px] tracking-wider text-[#B6A997] uppercase">
                  Sake Prefectures · 全日本
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* ================= VIEW 1: WORLD CATALOG ================= */}
        {view === 'catalog' && (
          <div className="space-y-7">
            {/* Master Family Taxonomy Filter Cards */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#8C4E19] uppercase">
                  I. Taxonomy by Production Family · 依釀造工藝大類篩選
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="font-mono text-[11px] font-medium text-[#6D1D2C] hover:underline"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFamily('all');
                    setSelectedCategory('all');
                  }}
                  className={`border p-3.5 text-left transition ${
                    selectedFamily === 'all'
                      ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                      : 'border-[#DDD4C5] bg-[#FAF8F4] text-[#1A1613] hover:border-[#A66B2C]'
                  }`}
                >
                  <p
                    className={`font-mono text-[10px] uppercase ${
                      selectedFamily === 'all' ? 'text-[#C89248]' : 'text-[#8C4E19]'
                    }`}
                  >
                    All Families · {ALCOHOLS.length}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold">Complete World Atlas</p>
                  <p
                    className={`font-tc text-[11px] ${
                      selectedFamily === 'all' ? 'text-[#CEC2B0]' : 'text-[#6A6156]'
                    }`}
                  >
                    全球全酒類總覽
                  </p>
                </button>

                {MASTER_FAMILIES.map((fam) => {
                  const active = selectedFamily === fam.id;
                  const count = ALCOHOLS.filter((a) => a.familyId === fam.id).length;
                  return (
                    <button
                      key={fam.id}
                      type="button"
                      onClick={() => {
                        setSelectedFamily(fam.id);
                        setSelectedCategory('all');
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
                        {count} Expressions
                      </p>
                      <p className="mt-1 font-display text-base leading-snug font-semibold">
                        {fam.name}
                      </p>
                      <p
                        className={`mt-0.5 truncate font-tc text-[11px] ${
                          active ? 'text-[#CEC2B0]' : 'text-[#6A6156]'
                        }`}
                      >
                        {fam.zhName}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Pills + Continent Bar + Raw Material + Search & Sort */}
            <div className="space-y-4 border border-[#DDD4C5] bg-[#FAF8F4] p-4 sm:p-5">
              {/* Iconic Houses & Brand Verticals Quick Strip */}
              <div className="flex flex-wrap items-center gap-1.5 border-b border-[#EAE2D3] pb-3.5">
                <span className="mr-1 font-mono text-[10px] font-semibold tracking-wider text-[#8C4E19] uppercase">
                  Houses &amp; Verticals · 名莊品牌:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCatalogScope('all');
                    setSelectedBrand('all');
                  }}
                  className={`border px-2.5 py-1 text-xs font-medium transition ${
                    catalogScope === 'all' && selectedBrand === 'all'
                      ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                      : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                  }`}
                >
                  All ({ALCOHOLS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCatalogScope('named');
                    setSelectedBrand('all');
                  }}
                  className={`border px-2.5 py-1 text-xs font-medium transition ${
                    catalogScope === 'named' && selectedBrand === 'all'
                      ? 'border-[#A66B2C] bg-[#A66B2C] text-white'
                      : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                  }`}
                >
                  Named Bottlings · 實名名酒 ({NAMED_COLLECTOR_BOTTLES.length})
                </button>
                {NAMED_BRANDS.slice(0, 10).map((b) => {
                  const active = selectedBrand === b.brand;
                  return (
                    <button
                      key={b.brand}
                      type="button"
                      onClick={() => {
                        setSelectedBrand(active ? 'all' : b.brand);
                        setCatalogScope('all');
                      }}
                      className={`border px-2.5 py-1 text-xs transition ${
                        active
                          ? 'border-[#6D1D2C] bg-[#6D1D2C] text-white'
                          : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                      }`}
                    >
                      {b.brand}{' '}
                      <span className={`font-tc text-[10px] ${active ? 'text-white/85' : 'text-[#7D7163]'}`}>
                        {b.zhBrand}
                      </span>{' '}
                      <span className="font-mono text-[10px] opacity-80">({b.count})</span>
                    </button>
                  );
                })}
                <select
                  aria-label="Filter by exact brand or house"
                  value={selectedBrand}
                  onChange={(e) => {
                    setSelectedBrand(e.target.value);
                    setCatalogScope('all');
                  }}
                  className="border border-[#D4C9B6] bg-[#F6F2EA] px-2.5 py-1 text-xs text-[#1A1613]"
                >
                  <option value="all">All {NAMED_BRANDS.length} Brands / Houses...</option>
                  {NAMED_BRANDS.map((b) => (
                    <option key={b.brand} value={b.brand}>
                      {b.brand} — {b.zhBrand} ({b.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* World Region / Continent Strip */}
              <div className="flex flex-wrap items-center gap-1.5 border-b border-[#EAE2D3] pb-3.5">
                <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#7A6F62] uppercase">
                  <Globe2 className="h-3 w-3 text-[#A66B2C]" /> World Regions:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedContinent('all')}
                  className={`border px-2.5 py-1 text-xs font-medium transition ${
                    selectedContinent === 'all'
                      ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                      : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                  }`}
                >
                  All 6 Continents ({ALCOHOLS.length})
                </button>
                {CONTINENTS.map((cont) => {
                  const active = selectedContinent === cont.id;
                  const count = continentCounts[cont.id] || 0;
                  return (
                    <button
                      key={cont.id}
                      type="button"
                      onClick={() => setSelectedContinent(cont.id)}
                      className={`border px-2.5 py-1 text-xs transition ${
                        active
                          ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                          : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                      }`}
                    >
                      {cont.id}{' '}
                      <span className={`font-tc text-[10px] ${active ? 'text-[#C89248]' : 'text-[#7D7163]'}`}>
                        {cont.zh}
                      </span>{' '}
                      <span className="font-mono text-[10px] opacity-75">({count})</span>
                    </button>
                  );
                })}
              </div>

              {/* 13 Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#7A6F62] uppercase">
                  <Filter className="h-3 w-3" /> Categories:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`border px-2.5 py-1 text-xs font-medium transition ${
                    selectedCategory === 'all'
                      ? 'border-[#A66B2C] bg-[#A66B2C] text-white'
                      : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                  }`}
                >
                  All
                </button>
                {visibleCategories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`border px-2.5 py-1 text-xs transition ${
                        active
                          ? 'border-[#A66B2C] bg-[#A66B2C] text-white'
                          : 'border-[#DDD4C5] bg-[#F6F2EA] text-[#3B342D] hover:border-[#A66B2C]'
                      }`}
                    >
                      {cat.name}{' '}
                      <span className={`font-tc text-[10px] ${active ? 'text-white/85' : 'text-[#7D7163]'}`}>
                        {cat.zhName.split('（')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search, Raw Material & Sort Controls */}
              <div className="flex flex-col gap-3 border-t border-[#EAE2D3] pt-4 lg:flex-row lg:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search bottle, country (Ethiopia, Georgia, Peru, Taiwan...), aroma (peat, yuzu, honey, truffle), or dish..."
                    className="w-full border border-[#D4C9B6] bg-[#F6F2EA] py-2.5 pr-9 pl-10 text-sm text-[#1A1613] placeholder:text-[#8E8273] focus:border-[#A66B2C] focus:outline-none"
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

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    aria-label="Filter by raw material"
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="border border-[#D4C9B6] bg-[#F6F2EA] px-2.5 py-2 text-xs text-[#1A1613]"
                  >
                    {RAW_MATERIAL_FILTERS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>

                  <label className="inline-flex items-center gap-1.5 text-xs text-[#6A6156]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#A66B2C]" />
                    <select
                      aria-label="Sort bottles"
                      value={sortMode}
                      onChange={(e) => setSortMode(e.target.value as SortMode)}
                      className="border border-[#D4C9B6] bg-[#F6F2EA] px-2.5 py-2 text-xs text-[#1A1613]"
                    >
                      <option value="curated">Master Curated Order</option>
                      <option value="abv-asc">ABV: Lightest → Strongest</option>
                      <option value="abv-desc">ABV: Strongest → Lightest</option>
                      <option value="sweet-desc">Sweetest First</option>
                      <option value="smoke-desc">Smokiest / Peatiest First</option>
                      <option value="fruit-desc">Most Fruity &amp; Floral</option>
                    </select>
                  </label>

                  {selectedCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => openCategoryKnowledge(selectedCategory)}
                      className="inline-flex items-center gap-1.5 border border-[#6D1D2C] bg-[#6D1D2C] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#822536]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Read Guide
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Results Counter + Quick Encyclopedia Links */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6A6156]">
              <p>
                Showing <strong className="font-mono text-[#1A1613]">{filteredAlcohols.length}</strong> of{' '}
                <strong className="font-mono text-[#1A1613]">{ALCOHOLS.length}</strong> full Sommelier Dossiers — click any bottle for{' '}
                <span className="font-tc">前調・中調・後調</span>, pairings &amp; storage rules.
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setView('nations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#8C4E19] underline-offset-4 hover:underline"
                >
                  {totalCountries}+ Nations Atlas →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView('sake47');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#6D1D2C] underline-offset-4 hover:underline"
                >
                  Japan 47 Sake Map →
                </button>
              </div>
            </div>

            {/* Vertical Brand Comparison Banner (when inspecting a multi-expression brand like The Macallan!) */}
            {selectedBrand !== 'all' && filteredAlcohols.length >= 2 && (
              <div className="flex flex-wrap items-center justify-between gap-4 border border-[#C89248] bg-[#171412] px-5 py-4 text-[#FAF8F4]">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#C89248] uppercase">
                    Brand Vertical Range · 品牌垂直年份與桶型系列
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold">
                    {selectedBrand} — {filteredAlcohols.length} Distinct Expressions Loaded
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setComparedItems(filteredAlcohols.slice(0, 3));
                    openComparatorTool();
                  }}
                  className="inline-flex items-center gap-2 bg-[#C89248] px-4 py-2 font-mono text-xs font-semibold text-[#151210] transition hover:bg-[#DAA65D]"
                >
                  <Scale className="h-4 w-4" />
                  Compare Top 3 in Radar · 並排雷達比對
                </button>
              </div>
            )}

            {/* Product Gallery Grid */}
            {filteredAlcohols.length === 0 ? (
              <div className="border border-[#DDD4C5] bg-[#FAF8F4] py-16 text-center">
                <p className="font-display text-2xl text-[#1A1613]">
                  No bottles matched your current filter combination
                </p>
                <p className="mt-1 text-xs text-[#6A6156]">
                  Try clearing a continent or raw-material filter, or explore our All Nations Atlas &amp; World Directory.
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="bg-[#171412] px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#A66B2C]"
                  >
                    Reset Catalog Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('nations')}
                    className="border border-[#A66B2C] px-4 py-2 text-xs font-medium text-[#8C4E19] hover:bg-[#A66B2C] hover:text-white"
                  >
                    Open All Nations &amp; Directory
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleAlcohols.map((item) => (
                    <AlcoholCard
                      key={item.id}
                      item={item}
                      onSelect={setActiveDossier}
                      isCompared={comparedItems.some((c) => c.id === item.id)}
                      onToggleCompare={toggleCompare}
                      compareDisabled={comparedItems.length >= 3}
                    />
                  ))}
                </div>

                {filteredAlcohols.length > visibleLimit && (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((n) => n + 24)}
                      className="border border-[#171412] bg-[#171412] px-6 py-2.5 font-mono text-xs font-medium tracking-wider text-[#FAF8F4] uppercase transition hover:bg-[#A66B2C] hover:border-[#A66B2C]"
                    >
                      Load More Bottles ({filteredAlcohols.length - visibleLimit} remaining)
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleLimit(filteredAlcohols.length)}
                      className="border border-[#D4C9B6] bg-[#FAF8F4] px-5 py-2.5 font-mono text-xs text-[#4F473E] uppercase transition hover:border-[#A66B2C] hover:text-[#1A1613]"
                    >
                      Show All {filteredAlcohols.length}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================= VIEW 2: ALL NATIONS & 164-DRINK WORLD DIRECTORY ================= */}
        {view === 'nations' && (
          <WorldNationsAtlas
            onSelectAlcohol={setActiveDossier}
            onOpenCategoryKnowledge={openCategoryKnowledge}
          />
        )}

        {/* ================= VIEW 3: REGIONAL BRAND LINEAGES ================= */}
        {view === 'lineages' && <BrandLineageExplorer onSelectAlcohol={setActiveDossier} />}

        {/* ================= VIEW 4: JAPAN 47 SAKE PREFECTURES ================= */}
        {view === 'sake47' && (
          <JapanSakeAtlas
            onSelectAlcohol={setActiveDossier}
            onOpenCategoryKnowledge={openCategoryKnowledge}
          />
        )}

        {/* ================= VIEW 5: KNOWLEDGE ACADEMY ================= */}
        {view === 'knowledge' && (
          <KnowledgeAcademy
            selectedCategoryId={knowledgeCategory}
            onSelectCategoryId={setKnowledgeCategory}
            onSelectAlcohol={setActiveDossier}
          />
        )}

        {/* ================= VIEW 6: INTERACTIVE MASTER TOOLS ================= */}
        {view === 'tools' && (
          <div className="space-y-8">
            <div className="border-b border-[#DDD4C5] pb-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#A66B2C] uppercase">
                Interactive Sommelier Workshop · 互動選酒與餐酒工具室
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#1A1613] sm:text-4xl">
                Choose the Right Pour for Any Purpose
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5A5147]">
                Three purpose-built interactive instruments spanning all {ALCOHOLS.length} global bottles to match occasions, compare flavor architectures visually, pair cuisine scientifically, and plan exact cellar chilling and bottle counts.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'finder',
                      title: '1. Master Sommelier Finder',
                      zh: '場合與口味智能選酒顧問',
                      desc: `Input occasion, dish, sweetness, body & smoke to rank your top 3 pours from all ${ALCOHOLS.length} bottles.`,
                      icon: Sparkles,
                    },
                    {
                      id: 'atlas',
                      title: '2. 2D Flavor Atlas & Comparator',
                      zh: '全球風味星圖與多酒並排雷達比對',
                      desc: `Plot all ${ALCOHOLS.length} world alcohols on custom sensory axes and overlay up to 3 bottles side-by-side.`,
                      icon: Compass,
                    },
                    {
                      id: 'dining',
                      title: '3. Dining Matrix & Cellar Planner',
                      zh: '料理餐酒速配與宴客冰鎮計算器',
                      desc: 'Explore Classic, Wildcard & Global dish pairings plus chill timers & bottle counts.',
                      icon: UtensilsCrossed,
                    },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = toolTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setToolTab(t.id)}
                      className={`border p-4 text-left transition ${
                        active
                          ? 'border-[#171412] bg-[#171412] text-[#FAF8F4]'
                          : 'border-[#DDD4C5] bg-[#FAF8F4] text-[#1A1613] hover:border-[#A66B2C]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={`h-4 w-4 ${active ? 'text-[#C89248]' : 'text-[#A66B2C]'}`} />
                        <span
                          className={`font-tc text-[11px] ${
                            active ? 'text-[#C89248]' : 'text-[#7A6F62]'
                          }`}
                        >
                          {t.zh}
                        </span>
                      </div>
                      <p className="mt-2 font-display text-lg font-semibold">{t.title}</p>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          active ? 'text-[#C9BDA9]' : 'text-[#5F554B]'
                        }`}
                      >
                        {t.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {toolTab === 'finder' && <SommelierFinder onSelectAlcohol={setActiveDossier} />}
            {toolTab === 'atlas' && (
              <FlavorMapAndCompare
                comparedItems={comparedItems}
                onToggleCompare={toggleCompare}
                onSetComparedItems={setComparedItems}
                onSelectAlcohol={setActiveDossier}
              />
            )}
            {toolTab === 'dining' && <DiningAndCellarTool onSelectAlcohol={setActiveDossier} />}
          </div>
        )}
      </main>

      {/* Floating Comparison Dock (shown only on Catalog view; mobile-safe inset-x-3!) */}
      {comparedItems.length > 0 && view === 'catalog' && (
        <div className="fixed inset-x-3 bottom-3 z-30 flex items-center gap-2.5 border border-[#C89248] bg-[#171412]/95 px-3.5 py-2.5 text-[#FAF8F4] shadow-2xl backdrop-blur-md sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md sm:gap-3 sm:px-4 sm:py-3">
          <Scale className="h-4 w-4 shrink-0 text-[#C89248]" />
          <div className="min-w-0 flex-1 text-xs">
            <span className="block font-mono text-[10px] tracking-wider text-[#C89248] uppercase">
              Comparator ({comparedItems.length}/3)
            </span>
            <p className="truncate text-[11px] text-[#E3D8C8]">
              {comparedItems
                .map((c) =>
                  c.name
                    .replace(/^(The|Château|Domaine de la)\s+/i, '')
                    .replace(/Year Old/i, 'YO')
                    .slice(0, 22),
                )
                .join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={openComparatorTool}
            className="shrink-0 whitespace-nowrap bg-[#C89248] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#151210] transition hover:bg-[#DBA65D]"
          >
            Compare Radar
          </button>
          <button
            type="button"
            onClick={() => setComparedItems([])}
            aria-label="Clear comparator"
            className="shrink-0 p-1 text-[#9E9180] transition hover:text-[#FAF8F4]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Editorial Footer */}
      <footer className="mt-16 border-t border-[#DDD4C5] bg-[#151210] py-10 text-[#BFB3A2]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-xl font-semibold tracking-wider text-[#FAF8F4]">
              GRAND CELLAR
            </p>
            <p className="mt-1 text-xs text-[#9D9080]">
              Global Alcohol &amp; Spirits Encyclopedia · {totalCountries}+ Nations · {CATEGORIES.length} Categories · {ALCOHOLS.length} Dossiers · {BRAND_LINEAGES.length} Brand Lineages · All {JAPAN_SAKE_47.length} Japanese Sake Prefectures.
            </p>
          </div>
          <p className="max-w-sm text-[11px] leading-relaxed text-[#8C7F70]">
            Curated for culinary education, sensory appreciation, and responsible hospitality. Enjoy fine spirits, wines, and brews mindfully and in moderation.
          </p>
        </div>
      </footer>

      {/* Sommelier Dossier Inspection Modal */}
      <AlcoholDossierModal
        item={activeDossier}
        onClose={() => setActiveDossier(null)}
        onSelectItem={setActiveDossier}
        onOpenCategoryKnowledge={openCategoryKnowledge}
        isCompared={activeDossier ? comparedItems.some((c) => c.id === activeDossier.id) : false}
        onToggleCompare={(it) => toggleCompare(it)}
        compareDisabled={comparedItems.length >= 3}
      />
    </div>
  );
}

export default App;
