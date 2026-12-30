import React, { useState } from 'react';
import { ArrowUpRight, Plus, Scale, X } from 'lucide-react';
import { ALCOHOLS, CATEGORY_MAP, MASTER_FAMILIES } from '../data';
import type { AlcoholItem, FamilyId, SensoryProfile } from '../types/alcohol';
import { SensoryRadar } from './SensoryRadar';

interface FlavorMapAndCompareProps {
  comparedItems: AlcoholItem[];
  onToggleCompare: (item: AlcoholItem) => void;
  onSetComparedItems: (items: AlcoholItem[]) => void;
  onSelectAlcohol: (item: AlcoholItem) => void;
}

type AxisKey = keyof SensoryProfile | 'abv';

const AXIS_OPTIONS: { key: AxisKey; label: string; low: string; high: string }[] = [
  { key: 'body', label: 'Body & Richness (酒體醇厚)', low: 'Delicate', high: 'Full / Viscous' },
  { key: 'sweetness', label: 'Sweetness (甜度)', low: 'Bone Dry', high: 'Luscious Sweet' },
  { key: 'smoke', label: 'Smoke & Peat (煙燻泥煤)', low: 'Clean', high: 'Heavy Smoke' },
  { key: 'fruitFloral', label: 'Fruit & Floral (果花香)', low: 'Savory', high: 'Aromatic' },
  { key: 'acidity', label: 'Crispness & Acidity (酸度清爽)', low: 'Plush', high: 'Razor Crisp' },
  { key: 'spice', label: 'Spice & Herbal (辛香草本)', low: 'Gentle', high: 'Intense Herb/Spice' },
  { key: 'oakTannin', label: 'Oak & Tannin (木桶單寧)', low: 'Unaged', high: 'Deep Cask/Tannin' },
  { key: 'bitterness', label: 'Bitterness & Mineral (苦韻礦物)', low: 'Smooth', high: 'Bitter / Saline' },
  { key: 'abv', label: 'Alcohol Strength (ABV %)', low: '4% Light', high: '55% Strong' },
];

const FAMILY_COLORS: Record<FamilyId, string> = {
  'distilled-grain': '#C89248',
  fermented: '#8E2538',
  'terroir-spirits': '#3B755D',
  'fortified-liqueurs': '#556987',
};

const COMPARE_PALETTE = [
  { stroke: '#C89248', fill: 'rgba(200, 146, 72, 0.22)' },
  { stroke: '#8E2538', fill: 'rgba(142, 37, 56, 0.20)' },
  { stroke: '#3B755D', fill: 'rgba(59, 117, 93, 0.20)' },
];

export const FlavorMapAndCompare: React.FC<FlavorMapAndCompareProps> = ({
  comparedItems,
  onToggleCompare,
  onSetComparedItems,
  onSelectAlcohol,
}) => {
  const [xAxis, setXAxis] = useState<AxisKey>('body');
  const [yAxis, setYAxis] = useState<AxisKey>('sweetness');
  const [hovered, setHovered] = useState<AlcoholItem | null>(null);
  const [pickerValue, setPickerValue] = useState<string>('');

  const getValue = (item: AlcoholItem, key: AxisKey): number => {
    if (key === 'abv') return Math.min(100, Math.round((item.production.abv / 56) * 100));
    return item.sensory[key];
  };

  const xMeta = AXIS_OPTIONS.find((a) => a.key === xAxis)!;
  const yMeta = AXIS_OPTIONS.find((a) => a.key === yAxis)!;

  const loadCuratedTrio = (ids: string[]) => {
    const found = ids
      .map((id) => ALCOHOLS.find((a) => a.id === id))
      .filter((x): x is AlcoholItem => Boolean(x));
    onSetComparedItems(found);
  };

  const width = 680;
  const height = 400;
  const padL = 56;
  const padR = 28;
  const padT = 26;
  const padB = 48;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  return (
    <div className="space-y-12">
      {/* 2D Interactive Flavor Map */}
      <div className="border border-[#DDD4C5] bg-[#171412] p-6 text-[#FAF8F4] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#C89248] uppercase">
              Interactive 2D Sensory Cartography · 全球酒類風味星圖
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold">
              Spatial Flavor Atlas ({ALCOHOLS.length} Global Expressions)
            </h3>
            <p className="mt-1 text-xs text-[#B5A998]">
              Plot all {ALCOHOLS.length} world alcohols across any two flavor dimensions. Hover a node to inspect notes, or click to add it directly to the Side-by-Side Comparator below.
            </p>
          </div>

          {/* Preset Views */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Body vs. Sweet', x: 'body' as AxisKey, y: 'sweetness' as AxisKey },
              { label: 'Smoke vs. Fruit', x: 'smoke' as AxisKey, y: 'fruitFloral' as AxisKey },
              { label: 'Oak vs. Acidity', x: 'oakTannin' as AxisKey, y: 'acidity' as AxisKey },
              { label: 'ABV vs. Spice', x: 'abv' as AxisKey, y: 'spice' as AxisKey },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setXAxis(preset.x);
                  setYAxis(preset.y);
                }}
                className={`border px-2.5 py-1 font-mono text-[10px] uppercase transition ${
                  xAxis === preset.x && yAxis === preset.y
                    ? 'border-[#C89248] bg-[#C89248] text-[#151210]'
                    : 'border-white/15 text-[#D7CBB9] hover:border-[#C89248]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Axis Selectors */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-wrap items-center gap-3 lg:col-span-8">
            <label className="flex items-center gap-2 text-xs text-[#C8BCAE]">
              <span className="font-mono text-[10px] text-[#C89248] uppercase">X-Axis</span>
              <select
                value={xAxis}
                onChange={(e) => setXAxis(e.target.value as AxisKey)}
                className="border border-white/15 bg-[#221D19] px-2.5 py-1.5 text-xs text-[#FAF8F4]"
              >
                {AXIS_OPTIONS.map((a) => (
                  <option key={a.key} value={a.key}>
                    {a.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-xs text-[#C8BCAE]">
              <span className="font-mono text-[10px] text-[#C89248] uppercase">Y-Axis</span>
              <select
                value={yAxis}
                onChange={(e) => setYAxis(e.target.value as AxisKey)}
                className="border border-white/15 bg-[#221D19] px-2.5 py-1.5 text-xs text-[#FAF8F4]"
              >
                {AXIS_OPTIONS.map((a) => (
                  <option key={a.key} value={a.key}>
                    {a.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] lg:col-span-4 lg:justify-end">
            {MASTER_FAMILIES.map((f) => (
              <span key={f.id} className="inline-flex items-center gap-1.5 text-[#C7BBAE]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: FAMILY_COLORS[f.id] }}
                />
                <span>{f.name.split(' ')[0]}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Scatter SVG + Hover Inspector */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-8">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[500px] border border-white/10 bg-[#120F0D]"
              role="img"
              aria-label="2D sensory scatter map of world alcohols"
            >
              {/* Quadrant crosshair */}
              <line
                x1={padL + plotW / 2}
                y1={padT}
                x2={padL + plotW / 2}
                y2={padT + plotH}
                stroke="rgba(255,255,255,0.12)"
                strokeDasharray="4 4"
              />
              <line
                x1={padL}
                y1={padT + plotH / 2}
                x2={padL + plotW}
                y2={padT + plotH / 2}
                stroke="rgba(255,255,255,0.12)"
                strokeDasharray="4 4"
              />

              {/* Border axes */}
              <rect
                x={padL}
                y={padT}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
              />

              {/* Axis labels */}
              <text x={padL} y={height - 14} fill="#9C8F7F" fontSize={10}>
                ← {xMeta.low}
              </text>
              <text x={padL + plotW / 2} y={height - 14} textAnchor="middle" fill="#C89248" fontSize={11}>
                {xMeta.label}
              </text>
              <text x={padL + plotW} y={height - 14} textAnchor="end" fill="#9C8F7F" fontSize={10}>
                {xMeta.high} →
              </text>

              <text
                x={16}
                y={padT + plotH / 2}
                textAnchor="middle"
                fill="#C89248"
                fontSize={11}
                transform={`rotate(-90 16 ${padT + plotH / 2})`}
              >
                {yMeta.label}
              </text>
              <text x={padL + 6} y={padT + 14} fill="#857869" fontSize={9.5}>
                ↑ {yMeta.high}
              </text>
              <text x={padL + 6} y={padT + plotH - 8} fill="#857869" fontSize={9.5}>
                ↓ {yMeta.low}
              </text>

              {/* Alcohol Dots */}
              {ALCOHOLS.map((item) => {
                const vx = getValue(item, xAxis);
                const vy = getValue(item, yAxis);
                const cx = padL + (vx / 100) * plotW;
                const cy = padT + plotH - (vy / 100) * plotH;
                const selectedIdx = comparedItems.findIndex((c) => c.id === item.id);
                const isSelected = selectedIdx >= 0;
                const isHovered = hovered?.id === item.id;
                const fill = FAMILY_COLORS[item.familyId];
                const yOffset = isSelected ? [-12, 4, 20][selectedIdx % 3] : 4;
                const shortLabel = item.name
                  .replace(/^(The|Château|Domaine de la)\s+/i, '')
                  .replace(/Year Old/i, 'YO')
                  .slice(0, 24);

                return (
                  <g
                    key={item.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHovered(item)}
                    onClick={() => {
                      setHovered(item);
                      onToggleCompare(item);
                    }}
                  >
                    {(isSelected || isHovered) && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={13}
                        fill="none"
                        stroke="#C89248"
                        strokeWidth={1.5}
                        opacity={0.85}
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isHovered || isSelected ? 7.5 : 5.5}
                      fill={fill}
                      stroke={isSelected ? '#FAF8F4' : '#151210'}
                      strokeWidth={1.6}
                    />
                    {(isHovered || isSelected) && (
                      <text
                        x={cx + (cx > width - 210 ? -16 : 16)}
                        y={cy + yOffset}
                        textAnchor={cx > width - 210 ? 'end' : 'start'}
                        fill="#FAF8F4"
                        fontSize={10.5}
                        fontWeight={600}
                        style={{ paintOrder: 'stroke', stroke: '#120F0D', strokeWidth: 3.5 }}
                      >
                        {shortLabel}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live Hover / Inspection Sidebar */}
          <div className="border border-white/10 bg-[#1E1A17] p-5 lg:col-span-4">
            {hovered ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <img
                    src={hovered.image}
                    alt={hovered.name}
                    className="h-20 w-16 shrink-0 bg-[#120F0D] object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#C89248] uppercase">
                      {CATEGORY_MAP[hovered.categoryId].name} · {hovered.production.abv}%
                    </p>
                    <h4 className="mt-0.5 font-display text-xl font-semibold text-[#FAF8F4]">
                      {hovered.name}
                    </h4>
                    <p className="font-tc text-xs text-[#C7BBAE]">{hovered.zhName}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-y border-white/10 py-3 font-mono text-[11px]">
                  <div>
                    <span className="text-[#96897A]">{xMeta.label.split(' ')[0]}: </span>
                    <strong className="text-[#C89248]">{getValue(hovered, xAxis)}</strong>
                  </div>
                  <div>
                    <span className="text-[#96897A]">{yMeta.label.split(' ')[0]}: </span>
                    <strong className="text-[#C89248]">{getValue(hovered, yAxis)}</strong>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-[#D5C9B7]">
                  <p>
                    <strong className="text-[#C89248]">前調 Top:</strong>{' '}
                    {hovered.tasting.topNotes.notes.slice(0, 3).join(' · ')}
                  </p>
                  <p>
                    <strong className="text-[#C89248]">中調 Heart:</strong>{' '}
                    {hovered.tasting.heartNotes.notes.slice(0, 3).join(' · ')}
                  </p>
                  <p>
                    <strong className="text-[#C89248]">後調 Base:</strong>{' '}
                    {hovered.tasting.baseNotes.notes.slice(0, 2).join(' · ')}
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onToggleCompare(hovered)}
                    className="flex-1 border border-[#C89248] bg-[#C89248] px-3 py-2 text-xs font-semibold text-[#151210] transition hover:bg-[#D7A259]"
                  >
                    {comparedItems.some((c) => c.id === hovered.id)
                      ? 'Remove from Compare'
                      : 'Add to Comparator'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAlcohol(hovered)}
                    className="inline-flex items-center gap-1 border border-white/20 px-3 py-2 text-xs text-[#FAF8F4] hover:border-[#C89248]"
                  >
                    Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[260px] flex-col items-center justify-center text-center text-xs text-[#A59887]">
                <Scale className="h-7 w-7 text-[#C89248]/70" />
                <p className="mt-3 font-medium text-[#FAF8F4]">Hover or click any point on the atlas</p>
                <p className="mt-1 leading-relaxed">
                  Explore how Islay single malt, Oaxacan mezcal, Mosel Riesling, and Guizhou Baijiu occupy distinct sensory territories across Earth.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side-by-Side Tasting Comparator */}
      <div className="border border-[#DDD4C5] bg-[#FAF8F4] p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6DEC9] pb-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#6D1D2C] uppercase">
              Side-by-Side Tasting Lab · 多款酒並排品評比對
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-[#1A1613]">
              Sensory Overlay Comparator ({comparedItems.length}/3)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={pickerValue}
              onChange={(e) => {
                const chosen = ALCOHOLS.find((a) => a.id === e.target.value);
                if (chosen && !comparedItems.some((c) => c.id === chosen.id) && comparedItems.length < 3) {
                  onToggleCompare(chosen);
                }
                setPickerValue('');
              }}
              disabled={comparedItems.length >= 3}
              className="border border-[#D4C9B6] bg-[#F6F2EA] px-3 py-1.5 text-xs text-[#1A1613] disabled:opacity-50"
            >
              <option value="">+ Add bottle to compare...</option>
              {ALCOHOLS.filter((a) => !comparedItems.some((c) => c.id === a.id)).map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.origin.country})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() =>
                loadCuratedTrio(['islay-single-malt', 'japanese-single-malt', 'kentucky-bourbon'])
              }
              className="border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-1.5 text-[11px] text-[#3B342D] hover:border-[#A66B2C]"
            >
              Whisky Flight
            </button>
            <button
              type="button"
              onClick={() =>
                loadCuratedTrio(['junmai-daiginjo', 'jiangxiang-baijiu', 'shaoxing-huangjiu'])
              }
              className="border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-1.5 text-[11px] text-[#3B342D] hover:border-[#A66B2C]"
            >
              East Asian Flight
            </button>
            <button
              type="button"
              onClick={() =>
                loadCuratedTrio(['ethiopian-tej', 'ceylon-arrack', 'georgian-qvevri-amber'])
              }
              className="border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-1.5 text-[11px] text-[#3B342D] hover:border-[#A66B2C]"
            >
              Ancient &amp; World Flight
            </button>
            <button
              type="button"
              onClick={() =>
                loadCuratedTrio(['bordeaux-grand-cru', 'burgundy-pinot-noir', 'mosel-riesling'])
              }
              className="border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-1.5 text-[11px] text-[#3B342D] hover:border-[#A66B2C]"
            >
              Fine Wine Flight
            </button>
          </div>
        </div>

        {comparedItems.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-display text-xl text-[#3E3730]">No bottles loaded in the comparator yet.</p>
            <p className="mt-1 text-xs text-[#6A6156]">
              Click a dot on the Flavor Atlas above, click “+ Compare” on any catalog bottle, or load a curated flight preset.
            </p>
            <button
              type="button"
              onClick={() =>
                loadCuratedTrio(['islay-single-malt', 'burgundy-pinot-noir', 'junmai-daiginjo'])
              }
              className="mt-4 inline-flex items-center gap-1.5 bg-[#171412] px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:bg-[#A66B2C]"
            >
              <Plus className="h-3.5 w-3.5" />
              Load Classic Global Trio (Scotch · Burgundy · Sake)
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Multi-Series Overlay Radar */}
            <div className="flex flex-col items-center border border-[#E6DEC9] bg-[#F6F2EA] p-5 lg:col-span-5">
              <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#6A6156] uppercase">
                Overlaid Sensory Polygons
              </p>
              <SensoryRadar
                size={310}
                series={comparedItems.map((item, idx) => ({
                  label: item.name,
                  profile: item.sensory,
                  stroke: COMPARE_PALETTE[idx % 3].stroke,
                  fill: COMPARE_PALETTE[idx % 3].fill,
                }))}
              />
            </div>

            {/* Aligned Comparison Table */}
            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DDD4C5]">
                    <th className="w-28 py-3 pr-3 font-mono text-[10px] text-[#7A6F62] uppercase">
                      Attribute
                    </th>
                    {comparedItems.map((item, idx) => (
                      <th key={item.id} className="px-3 py-3 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectAlcohol(item)}
                            className="text-left hover:underline"
                          >
                            <span
                              className="mb-1 inline-block h-2 w-8"
                              style={{ backgroundColor: COMPARE_PALETTE[idx % 3].stroke }}
                            />
                            <p className="font-display text-base font-semibold text-[#1A1613]">
                              {item.name}
                            </p>
                            <p className="font-tc text-[11px] font-normal text-[#6A6156]">
                              {item.zhName}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleCompare(item)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#7A6F62] hover:text-[#6D1D2C]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE2D3]">
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#7A6F62] uppercase">Origin / ABV</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 font-mono text-[11px] text-[#1A1613]">
                        {item.origin.country} · <strong>{item.production.abv}%</strong>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#A66B2C] uppercase">前調 Top</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 text-[#332C26]">
                        {item.tasting.topNotes.notes.slice(0, 3).join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#6D1D2C] uppercase">中調 Heart</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 text-[#332C26]">
                        {item.tasting.heartNotes.notes.slice(0, 3).join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#2F473E] uppercase">後調 Base</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 text-[#332C26]">
                        {item.tasting.baseNotes.notes.slice(0, 2).join(', ')} ({item.tasting.baseNotes.length})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#7A6F62] uppercase">Serving Temp</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 font-mono text-[11px]">
                        {item.storage.servingTempC[0]}–{item.storage.servingTempC[1]}°C · {item.storage.orientation}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#7A6F62] uppercase">Opened Life</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 text-[#4B433B]">
                        {item.storage.openedLife}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono text-[10px] text-[#7A6F62] uppercase">Top Pairing</td>
                    {comparedItems.map((item) => (
                      <td key={item.id} className="px-3 py-2.5 text-[#2C2621]">
                        {item.pairings[0]?.dish}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
