import React from 'react';
import { ArrowUpRight, Check, Plus, Thermometer } from 'lucide-react';
import { CATEGORY_MAP } from '../data';
import type { AlcoholItem } from '../types/alcohol';

interface AlcoholCardProps {
  item: AlcoholItem;
  onSelect: (item: AlcoholItem) => void;
  isCompared: boolean;
  onToggleCompare: (item: AlcoholItem, e: React.MouseEvent) => void;
  compareDisabled: boolean;
}

export const AlcoholCard: React.FC<AlcoholCardProps> = ({
  item,
  onSelect,
  isCompared,
  onToggleCompare,
  compareDisabled,
}) => {
  const category = CATEGORY_MAP[item.categoryId];

  return (
    <article
      onClick={() => onSelect(item)}
      className="group relative flex cursor-pointer flex-col overflow-hidden border border-[#DDD4C5] bg-[#FAF8F4] transition-all duration-300 hover:-translate-y-1 hover:border-[#A66B2C]/70 hover:shadow-[0_18px_40px_-20px_rgba(26,22,19,0.28)]"
    >
      {/* Gallery Photo Stage (Uncropped Real Bottle Showcase + Ambient Color Backdrop) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#120F0D]">
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover object-center opacity-35 blur-2xl saturate-125"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(200,146,72,0.12),rgba(18,15,13,0.72))]" />
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="relative z-[1] h-full w-full object-contain object-center px-3 pt-11 pb-16 drop-shadow-[0_14px_24px_rgba(0,0,0,0.68)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-[#120F0D] via-[#120F0D]/80 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 z-[3] flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 border border-white/15 bg-[#151210]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-[#EFE9DD] uppercase backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.tasting.appearance.hex }}
            />
            {category.name}
          </span>

          <button
            type="button"
            onClick={(e) => onToggleCompare(item, e)}
            disabled={!isCompared && compareDisabled}
            title={
              isCompared
                ? 'Remove from Side-by-Side Compare'
                : compareDisabled
                  ? 'Maximum 3 bottles in comparison'
                  : 'Add to Side-by-Side Compare'
            }
            className={`inline-flex items-center gap-1 border px-2 py-1 text-[10px] font-medium tracking-wider uppercase transition-colors backdrop-blur-md ${
              isCompared
                ? 'border-[#C89248] bg-[#C89248] text-[#151210]'
                : 'border-white/20 bg-[#151210]/70 text-[#EFE9DD] hover:border-[#C89248] hover:text-[#C89248] disabled:opacity-40'
            }`}
          >
            {isCompared ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
            <span>{isCompared ? 'Compared' : 'Compare'}</span>
          </button>
        </div>

        {/* Bottom image overlay metadata */}
        <div className="absolute bottom-3 left-3.5 right-3.5 z-[3] flex items-end justify-between gap-2 text-[#F6F2EA]">
          <div className="min-w-0">
            <p className="truncate font-mono text-[10px] tracking-[0.14em] text-[#C89248] uppercase">
              {item.origin.country} · {item.origin.region.split(',')[0]}
            </p>
            <p className="mt-0.5 truncate font-tc text-xs text-[#E3DACB]/90">{item.zhName}</p>
          </div>
          <span className="shrink-0 whitespace-nowrap border border-white/20 bg-[#151210]/75 px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#F6F2EA] backdrop-blur-sm">
            {item.production.abv}% ABV
          </span>
        </div>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-5">
        {item.brand && (
          <p className="mb-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#A66B2C] uppercase">
            {item.brand} {item.zhBrand ? `· ${item.zhBrand}` : ''}
          </p>
        )}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl leading-snug font-semibold text-[#1A1613] transition-colors group-hover:text-[#8C4E19]">
            {item.name}
          </h3>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#A66B2C] opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5D544A]">
          {item.shortSummary}
        </p>

        {/* 前中後調 Quick Tasting Progression Strip */}
        <div className="mt-4 space-y-1.5 border-t border-[#E6DEC9] pt-3.5 text-[11px]">
          <div className="flex items-baseline gap-2">
            <span className="w-16 shrink-0 font-mono text-[10px] tracking-wider text-[#A66B2C] uppercase">
              前調 Top
            </span>
            <span className="truncate text-[#2B2520]">
              {item.tasting.topNotes.notes.slice(0, 3).join(' · ')}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="w-16 shrink-0 font-mono text-[10px] tracking-wider text-[#6D1D2C] uppercase">
              中調 Heart
            </span>
            <span className="truncate text-[#2B2520]">
              {item.tasting.heartNotes.notes.slice(0, 3).join(' · ')}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="w-16 shrink-0 font-mono text-[10px] tracking-wider text-[#2F473E] uppercase">
              後調 Base
            </span>
            <span className="truncate text-[#2B2520]">
              {item.tasting.baseNotes.notes.slice(0, 2).join(' · ')} ({item.tasting.baseNotes.length})
            </span>
          </div>
        </div>

        {/* Footer specs */}
        <div className="mt-auto flex items-center justify-between border-t border-[#ECE4D5] pt-3.5 text-[11px] text-[#6A6156]">
          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
            <Thermometer className="h-3.5 w-3.5 text-[#A66B2C]" />
            {item.storage.servingTempC[0]}–{item.storage.servingTempC[1]}°C
          </span>
          <span className="font-mono text-[10px] tracking-wider uppercase text-[#6A6156]">
            {item.sommelier.priceRangeUSD}
          </span>
        </div>
      </div>
    </article>
  );
};
