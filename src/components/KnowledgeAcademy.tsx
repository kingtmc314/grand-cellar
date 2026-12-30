import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FlaskConical,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { ALCOHOLS, CATEGORIES, GLOBAL_FOUNDATIONS, MASTER_FAMILIES } from '../data';
import type { AlcoholItem, CategoryId } from '../types/alcohol';

interface KnowledgeAcademyProps {
  selectedCategoryId: CategoryId;
  onSelectCategoryId: (id: CategoryId) => void;
  onSelectAlcohol: (item: AlcoholItem) => void;
}

export const KnowledgeAcademy: React.FC<KnowledgeAcademyProps> = ({
  selectedCategoryId,
  onSelectCategoryId,
  onSelectAlcohol,
}) => {
  const activeCategory =
    CATEGORIES.find((c) => c.id === selectedCategoryId) ?? CATEGORIES[0];
  const matchingBottles = ALCOHOLS.filter((a) => a.categoryId === activeCategory.id);

  return (
    <section className="space-y-14">
      {/* Universal Foundations Banner */}
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD4C5] pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#A66B2C] uppercase">
              Universal Sommelier Foundations · 全球酒類核心基礎學
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#1A1613] sm:text-4xl">
              Master Principles of All Drinking Alcohol
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#5F564C]">
            Before diving into regional styles, master the four universal sciences governing every glass on Earth: fermentation vs. distillation, Top/Heart/Base aroma progression, oak chemistry, and preservation physics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {GLOBAL_FOUNDATIONS.map((f) => (
            <div
              key={f.id}
              className="border border-[#DDD4C5] bg-[#FAF8F4] p-6 transition hover:border-[#A66B2C]/60"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-[#A66B2C]">
                  CHAPTER {f.code}
                </span>
                <span className="font-tc text-xs text-[#7A6F62]">{f.zhTitle}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1A1613]">
                {f.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#574E45]">{f.summary}</p>
              <div className="mt-4 space-y-2.5 border-t border-[#E8E0D1] pt-4">
                {f.points.map((pt) => (
                  <div key={pt.label} className="text-xs leading-relaxed">
                    <span className="font-semibold text-[#1A1613]">{pt.label}: </span>
                    <span className="text-[#4F473E]">{pt.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category-by-Category Masterclass Encyclopedia */}
      <div>
        <div className="mb-6 border-b border-[#DDD4C5] pb-5">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#6D1D2C] uppercase">
            {CATEGORIES.length}-Category Encyclopedia · 各大酒類深度專論
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#1A1613] sm:text-4xl">
            Category Knowledge Monographs
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#5A5147]">
            Select any of the {CATEGORIES.length} global alcohol categories below to study its history, raw materials, production blueprint, regional sub-styles, label decoding, tasting ritual, storage science, and common myths debunked.
          </p>
        </div>

        {/* Category Selector Grouped by Master Family */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="space-y-5 lg:col-span-4 xl:col-span-3">
            {MASTER_FAMILIES.map((family) => {
              const famCats = CATEGORIES.filter((c) => c.familyId === family.id);
              return (
                <div key={family.id} className="border border-[#DDD4C5] bg-[#FAF8F4] p-3.5">
                  <p className="px-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#8C4E19] uppercase">
                    {family.name}
                  </p>
                  <p className="px-2 font-tc text-[11px] text-[#7A6F62]">{family.zhName}</p>
                  <div className="mt-2.5 space-y-1">
                    {famCats.map((cat) => {
                      const active = cat.id === activeCategory.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => onSelectCategoryId(cat.id)}
                          className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition ${
                            active
                              ? 'bg-[#171412] text-[#FAF8F4]'
                              : 'text-[#2B2520] hover:bg-[#EFE9DD]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">{cat.name}</p>
                            <p
                              className={`truncate font-tc text-[11px] ${
                                active ? 'text-[#C89248]' : 'text-[#7A6F62]'
                              }`}
                            >
                              {cat.zhName}
                            </p>
                          </div>
                          <span
                            className={`ml-2 shrink-0 font-mono text-[10px] ${
                              active ? 'text-[#E3D8C8]' : 'text-[#8D8071]'
                            }`}
                          >
                            {ALCOHOLS.filter((a) => a.categoryId === cat.id).length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </aside>

          {/* Active Category Full Monograph */}
          <article className="space-y-7 lg:col-span-8 xl:col-span-9">
            {/* Dark Hero Header */}
            <div className="grid grid-cols-1 overflow-hidden border border-[#2C251F] bg-[#171412] text-[#FAF8F4] md:grid-cols-12">
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#120F0D] md:col-span-4 md:h-auto">
                <img
                  src={activeCategory.heroImage}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-35 blur-2xl"
                />
                <img
                  src={activeCategory.heroImage}
                  alt={activeCategory.name}
                  className="relative z-[1] h-full w-full object-contain p-4 drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)]"
                />
                <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#171412]/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#171412]/70" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C89248] uppercase">
                    Category Monograph · 類別知識全書
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-0.5 font-tc text-base text-[#D7C8B3]">
                    {activeCategory.zhName}
                  </p>
                  <p className="mt-3 text-sm italic text-[#BFB2A0]">{activeCategory.tagline}</p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-xs sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[10px] text-[#9A8E7E] uppercase">Typical ABV</p>
                    <p className="mt-0.5 font-mono font-medium text-[#FAF8F4]">
                      {activeCategory.abvRange}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-[#9A8E7E] uppercase">Serving Range</p>
                    <p className="mt-0.5 font-mono font-medium text-[#FAF8F4]">
                      {activeCategory.servingTempRange}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-mono text-[10px] text-[#9A8E7E] uppercase">Key Regions</p>
                    <p className="mt-0.5 truncate text-[#C89248]">{activeCategory.keyRegions[0]}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview, History & Raw Materials */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Essence & Overview</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#332C26]">
                  {activeCategory.overview}
                </p>
                <div className="mt-4 border-t border-[#E6DEC9] pt-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A6F62] uppercase">
                    Raw Materials · 核心原料
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C443B]">
                    {activeCategory.rawMaterials}
                  </p>
                </div>
              </div>

              <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#6D1D2C] uppercase">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>History & Global Terroir</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#332C26]">
                  {activeCategory.history}
                </p>
                <div className="mt-4 border-t border-[#E6DEC9] pt-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A6F62] uppercase">
                    Benchmark Regions · 世界經典產區
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeCategory.keyRegions.map((reg) => (
                      <span
                        key={reg}
                        className="border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-1 text-[11px] text-[#2C2621]"
                      >
                        {reg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Production Craft Blueprint */}
            <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#2F473E] uppercase">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>How It Is Crafted · 釀造與蒸餾工藝流程</span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                {activeCategory.productionSteps.map((s) => (
                  <div
                    key={s.step}
                    className="flex flex-col border border-[#E6DEC9] bg-[#F6F2EA] p-4"
                  >
                    <span className="font-mono text-xs font-bold text-[#A66B2C]">
                      STEP {s.step}
                    </span>
                    <h4 className="mt-1.5 font-display text-lg font-semibold text-[#1A1613]">
                      {s.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#524A41]">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Major Sub-Styles Matrix */}
            <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>Key Sub-Styles & Classifications · 主要子流派分類</span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {activeCategory.subStyles.map((sub) => (
                  <div key={sub.name} className="border border-[#E6DEC9] bg-[#F6F2EA] p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-[#1A1613]">
                        {sub.name}
                      </h4>
                      <span className="shrink-0 font-mono text-[10px] text-[#8C4E19]">
                        {sub.origin.split('(')[0]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4E463D]">{sub.profile}</p>
                    <p className="mt-2.5 border-t border-[#E6DEC9] pt-2 font-mono text-[10px] text-[#2F473E]">
                      Signature: {sub.signature}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Label Decoding + Tasting & Storage */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Reading the Label */}
              <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:col-span-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#6D1D2C] uppercase">
                  <Tag className="h-3.5 w-3.5" />
                  <span>How to Read the Label · 酒標術語解碼</span>
                </div>
                <dl className="space-y-3">
                  {activeCategory.labelDecoding.map((item) => (
                    <div
                      key={item.term}
                      className="border-b border-[#ECE4D5] pb-3 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-mono text-xs font-semibold text-[#1A1613]">
                        {item.term}
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#554C43]">
                        {item.meaning}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Tasting Ritual & Storage Science */}
              <div className="space-y-5 lg:col-span-6">
                <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Master Tasting Method · 品飲禮儀與技巧</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#443D36]">
                    {activeCategory.tastingMethod}
                  </p>
                </div>

                <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#2F473E] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Cellar & Storage Science · 保存科學</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#443D36]">
                    {activeCategory.storageScience}
                  </p>
                </div>
              </div>
            </div>

            {/* Common Myths Debunked */}
            <div className="border border-[#DDD4C5] bg-[#EFE9DD] p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#6D1D2C] uppercase">
                <Compass className="h-3.5 w-3.5" />
                <span>Common Myths Debunked · 迷思破解</span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {activeCategory.mythsDebunked.map((m) => (
                  <div key={m.myth} className="border border-[#DDD4C5] bg-[#FAF8F4] p-4 text-xs">
                    <p className="flex items-start gap-2 font-semibold text-[#6D1D2C]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>Myth: “{m.myth}”</span>
                    </p>
                    <p className="mt-2 flex items-start gap-2 leading-relaxed text-[#2C2621]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F473E]" />
                      <span>{m.reality}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Linked Bottles in This Category */}
            <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                  Explore Featured Expressions in {activeCategory.name}
                </p>
                <span className="font-mono text-xs text-[#7A6F62]">
                  {matchingBottles.length} Reference Bottles
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matchingBottles.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onSelectAlcohol(b)}
                    className="group flex items-center gap-3.5 border border-[#E6DEC9] bg-[#F6F2EA] p-3 text-left transition hover:border-[#A66B2C]"
                  >
                    <img
                      src={b.image}
                      alt={b.name}
                      className="h-16 w-14 shrink-0 bg-[#120F0D] object-contain p-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-base font-semibold text-[#1A1613] group-hover:text-[#8C4E19]">
                        {b.name}
                      </p>
                      <p className="truncate font-tc text-[11px] text-[#6A6156]">{b.zhName}</p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-[#A66B2C]">
                        <span>{b.production.abv}% ABV · Inspect Dossier</span>
                        <ArrowRight className="h-3 w-3" />
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
