import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Compass,
  Droplets,
  Flame,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  Thermometer,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import { ALCOHOLS, CATEGORY_MAP, REAL_PHOTO_META } from '../data';
import type { AlcoholItem, CategoryId } from '../types/alcohol';
import { GlasswareIcon } from './GlasswareIcon';
import { RealOriginLocatorMap } from './RealGeoMaps';
import { SENSORY_AXES, SensoryRadar } from './SensoryRadar';

interface AlcoholDossierModalProps {
  item: AlcoholItem | null;
  onClose: () => void;
  onSelectItem: (item: AlcoholItem) => void;
  onOpenCategoryKnowledge: (catId: CategoryId) => void;
  isCompared: boolean;
  onToggleCompare: (item: AlcoholItem) => void;
  compareDisabled: boolean;
}

type DossierTab = 'tasting' | 'dining' | 'storage' | 'craft';

export const AlcoholDossierModal: React.FC<AlcoholDossierModalProps> = ({
  item,
  onClose,
  onSelectItem,
  onOpenCategoryKnowledge,
  isCompared,
  onToggleCompare,
  compareDisabled,
}) => {
  const [activeTab, setActiveTab] = useState<DossierTab>('tasting');

  useEffect(() => {
    setActiveTab('tasting');
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const category = CATEGORY_MAP[item.categoryId];
  const sameBrandSiblings = item.brand
    ? ALCOHOLS.filter((a) => a.id !== item.id && a.brand === item.brand)
    : [];
  const related = ALCOHOLS.filter(
    (a) =>
      a.id !== item.id &&
      (!item.brand || a.brand !== item.brand) &&
      (a.categoryId === item.categoryId || a.familyId === item.familyId),
  ).slice(0, 3);

  const [minTemp, maxTemp] = item.storage.servingTempC;
  const minF = Math.round((minTemp * 9) / 5 + 32);
  const maxF = Math.round((maxTemp * 9) / 5 + 32);
  const tempLeftPct = Math.min(100, Math.max(0, (minTemp / 50) * 100));
  const tempWidthPct = Math.max(6, ((maxTemp - minTemp) / 50) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151210]/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} Sommelier Dossier`}
    >
      <div
        className="relative flex max-h-[93vh] w-full max-w-6xl flex-col overflow-hidden border border-[#C89248]/35 bg-[#F6F2EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Utility Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[#DDD4C5] bg-[#151210] px-3.5 py-2.5 text-[#F6F2EA] sm:px-5 sm:py-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 text-xs sm:gap-3">
            <span className="hidden shrink-0 font-mono tracking-[0.18em] text-[#C89248] uppercase sm:inline">
              SOMMELIER DOSSIER
            </span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCategoryKnowledge(item.categoryId);
              }}
              className="inline-flex min-w-0 items-center gap-1.5 text-[#E5DAC8] underline-offset-4 transition hover:text-[#C89248] hover:underline"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#C89248] sm:text-current" />
              <span className="truncate">
                {category.name} <span className="hidden sm:inline">({category.zhName}) </span>Guide
              </span>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => onToggleCompare(item)}
              disabled={!isCompared && compareDisabled}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-[11px] font-medium tracking-wider uppercase transition sm:px-3 ${
                isCompared
                  ? 'border-[#C89248] bg-[#C89248] text-[#151210]'
                  : 'border-white/20 text-[#EFE9DD] hover:border-[#C89248] hover:text-[#C89248] disabled:opacity-40'
              }`}
            >
              {isCompared ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span className="sm:hidden">{isCompared ? 'Compared' : 'Compare'}</span>
              <span className="hidden sm:inline">{isCompared ? 'In Comparator' : 'Compare'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier"
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-[#EFE9DD] transition hover:border-[#C89248] hover:text-[#C89248]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto">
          {/* Dark Gallery Header Stage */}
          <div className="grid grid-cols-1 border-b border-[#2C251F] bg-[#171412] text-[#F6F2EA] lg:grid-cols-12">
            {/* Bottle Photograph (Uncropped Real Photo Gallery Stage) */}
            <div className="relative flex h-[370px] items-center justify-center overflow-hidden bg-[#120F0D] sm:h-[430px] lg:col-span-5 lg:h-auto lg:min-h-[430px]">
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover object-center opacity-35 blur-2xl saturate-125"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(200,146,72,0.14),rgba(18,15,13,0.75))]" />
              <img
                src={item.image}
                alt={item.name}
                className="relative z-[1] max-h-[360px] w-full object-contain object-center px-6 pt-8 pb-16 drop-shadow-[0_18px_32px_rgba(0,0,0,0.75)] sm:max-h-[410px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-24 bg-gradient-to-t from-[#171412] via-[#171412]/60 to-transparent" />

              {REAL_PHOTO_META[item.id] && (
                <span className="absolute top-3 right-3 z-[3] border border-white/15 bg-[#151210]/80 px-2.5 py-1 font-mono text-[9.5px] tracking-wider text-[#D7C8B3] uppercase backdrop-blur-md">
                  Real Photo · 實拍 · {REAL_PHOTO_META[item.id].source}
                </span>
              )}

              {/* Appearance Swatch Floating Pill */}
              <div className="absolute bottom-4 left-4 z-[3] flex items-center gap-2.5 border border-white/15 bg-[#151210]/85 px-3 py-2 backdrop-blur-md">
                <span
                  className="h-5 w-5 rounded-full border border-white/30 shadow-inner"
                  style={{ backgroundColor: item.tasting.appearance.hex }}
                />
                <div className="text-[11px] leading-tight">
                  <div className="font-medium text-[#F6F2EA]">{item.tasting.appearance.colorName}</div>
                  <div className="text-[10px] text-[#AEA291]">{item.tasting.appearance.viscosity}</div>
                </div>
              </div>
            </div>

            {/* Identity & Master Verdict */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                {item.brand && (
                  <div className="mb-1.5 inline-flex items-center gap-2 border border-[#C89248]/45 bg-[#C89248]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#F0D3A0]">
                    <span>{item.brand}</span>
                    {item.zhBrand && <span className="font-tc text-[#E2C693]">· {item.zhBrand}</span>}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#C89248] uppercase">
                  <span>{item.origin.country}</span>
                  <span className="text-white/25">•</span>
                  <span>{item.origin.region}</span>
                  <span className="text-white/25">•</span>
                  <span>{item.sommelier.priceTier}</span>
                </div>

                <h2 className="mt-2.5 font-display text-3xl leading-tight font-semibold text-[#FAF8F4] sm:text-4xl">
                  {item.name}
                </h2>
                <p className="mt-1 font-tc text-base text-[#D7C8B3]">{item.zhName}</p>
                <p className="mt-2 text-sm italic text-[#B3A695]">{item.subtitle}</p>

                <div className="mt-5 border-l-2 border-[#C89248] bg-white/[0.03] px-4 py-3.5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#C89248] uppercase">
                    Master Sommelier Verdict · 侍酒師總評
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#EBE3D5]">
                    {item.masterVerdict}
                  </p>
                </div>
              </div>

              {/* Technical Spec Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#9A8E7E] uppercase">Strength</p>
                  <p className="mt-0.5 font-mono text-lg font-medium tabular-nums text-[#FAF8F4]">
                    {item.production.abv}% <span className="text-xs text-[#9A8E7E]">ABV</span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#9A8E7E] uppercase">Serving Temp</p>
                  <p className="mt-0.5 font-mono text-lg font-medium tabular-nums text-[#FAF8F4]">
                    {minTemp}–{maxTemp}°C
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#9A8E7E] uppercase">Maturation</p>
                  <p className="mt-0.5 text-sm font-medium text-[#FAF8F4]">{item.production.typicalAge}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#9A8E7E] uppercase">Bottle Storage</p>
                  <p className="mt-0.5 text-sm font-medium text-[#C89248]">{item.storage.orientation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section Navigation Tabs */}
          <div className="sticky top-0 z-10 flex flex-wrap border-b border-[#DDD4C5] bg-[#EFE9DD]/95 px-4 backdrop-blur-md sm:px-8">
            {(
              [
                { id: 'tasting', label: 'Taste & 前中後調', icon: Sparkles },
                { id: 'dining', label: 'Dining Pairings · 餐酒搭配', icon: UtensilsCrossed },
                { id: 'storage', label: 'Storage & Serving · 保存品飲', icon: Thermometer },
                { id: 'craft', label: 'Origin & Craft · 產地原料工藝', icon: Compass },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 border-b-2 px-4 py-3.5 text-xs font-medium tracking-wide transition sm:text-sm ${
                    active
                      ? 'border-[#A66B2C] text-[#1A1613]'
                      : 'border-transparent text-[#6A6156] hover:text-[#1A1613]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-[#A66B2C]' : 'text-[#8C8072]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Main Tab Content */}
          <div className="p-6 sm:p-8">
            {activeTab === 'tasting' && (
              <div className="space-y-8">
                {/* 前中後調 Three-Phase Progression Timeline */}
                <div>
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1A1613]">
                        Aroma & Flavor Progression
                      </h3>
                      <p className="font-tc text-xs text-[#6A6156]">
                        品飲三階段演進：前調（香氣 Nose）→ 中調（口感 Palate）→ 後調（尾韻 Finish）
                      </p>
                    </div>
                    <span className="border border-[#DDD4C5] bg-[#FAF8F4] px-3 py-1 font-mono text-[11px] text-[#5C5348]">
                      Finish Length: <strong className="text-[#A66B2C]">{item.tasting.baseNotes.length}</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {/* Top Notes — 前調 */}
                    <div className="relative border border-[#DDD4C5] bg-[#FAF8F4] p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#A66B2C] uppercase">
                          01 · Top Notes · 前調（香氣）
                        </span>
                        <span className="font-mono text-[11px] text-[#6A6156]">
                          Intensity {item.tasting.topNotes.intensity}/10
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-semibold text-[#1A1613]">
                        {item.tasting.topNotes.headline}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#4E463D]">
                        {item.tasting.topNotes.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tasting.topNotes.notes.map((n) => (
                          <span
                            key={n}
                            className="border border-[#A66B2C]/30 bg-[#A66B2C]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#7A4B1A]"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Heart Notes — 中調 */}
                    <div className="relative border border-[#DDD4C5] bg-[#FAF8F4] p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#6D1D2C] uppercase">
                          02 · Heart Notes · 中調（口感）
                        </span>
                        <span className="font-mono text-[10px] text-[#6A6156]">Palate Core</span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-semibold text-[#1A1613]">
                        {item.tasting.heartNotes.headline}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#4E463D]">
                        {item.tasting.heartNotes.description}
                      </p>
                      <p className="mt-3 border-t border-[#ECE4D5] pt-2.5 text-[11px] text-[#5B5146]">
                        <strong className="text-[#1A1613]">Texture:</strong> {item.tasting.heartNotes.texture}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tasting.heartNotes.notes.map((n) => (
                          <span
                            key={n}
                            className="border border-[#6D1D2C]/25 bg-[#6D1D2C]/8 px-2.5 py-0.5 text-[11px] font-medium text-[#6D1D2C]"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Base Notes — 後調 */}
                    <div className="relative border border-[#DDD4C5] bg-[#FAF8F4] p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#2F473E] uppercase">
                          03 · Base Notes · 後調（尾韻）
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#2F473E]">
                          {item.tasting.baseNotes.length}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-semibold text-[#1A1613]">
                        {item.tasting.baseNotes.headline}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#4E463D]">
                        {item.tasting.baseNotes.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tasting.baseNotes.notes.map((n) => (
                          <span
                            key={n}
                            className="border border-[#2F473E]/25 bg-[#2F473E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#253A32]"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sensory Radar + Precision Meters */}
                <div className="grid grid-cols-1 items-center gap-8 border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:grid-cols-12">
                  <div className="flex flex-col items-center lg:col-span-5">
                    <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#6A6156] uppercase">
                      8-Axis Sensory Fingerprint · 風味雷達圖
                    </p>
                    <SensoryRadar
                      size={300}
                      series={[
                        {
                          label: item.name,
                          profile: item.sensory,
                          stroke: '#A66B2C',
                          fill: 'rgba(166, 107, 44, 0.22)',
                        },
                      ]}
                    />
                  </div>

                  <div className="space-y-3.5 lg:col-span-7">
                    <div className="flex items-center justify-between border-b border-[#E6DEC9] pb-2.5">
                      <h4 className="font-display text-xl font-semibold text-[#1A1613]">
                        Sensory Architecture Breakdown
                      </h4>
                      <span className="font-mono text-[11px] text-[#6A6156]">Scale 0–100</span>
                    </div>

                    <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                      {SENSORY_AXES.map((axis) => {
                        const val = item.sensory[axis.key];
                        return (
                          <div key={axis.key}>
                            <div className="mb-1 flex items-center justify-between text-xs">
                              <span className="font-medium text-[#2C2621]">
                                {axis.label}{' '}
                                <span className="font-tc font-normal text-[#7A6F62]">{axis.zh}</span>
                              </span>
                              <span className="font-mono text-[11px] tabular-nums text-[#8C4E19]">
                                {val}
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden bg-[#EAE2D3]">
                              <div
                                className="h-full transition-all duration-500"
                                style={{
                                  width: `${val}%`,
                                  backgroundColor: val >= 75 ? '#6D1D2C' : val >= 45 ? '#A66B2C' : '#5E746B',
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Appearance summary box */}
                    <div className="mt-4 flex items-center gap-4 border-t border-[#E6DEC9] pt-4 text-xs text-[#4F473E]">
                      <div
                        className="h-10 w-10 shrink-0 rounded-full border border-[#C9BEA9] shadow-inner"
                        style={{ backgroundColor: item.tasting.appearance.hex }}
                      />
                      <div>
                        <p className="font-semibold text-[#1A1613]">
                          Visual Inspection: {item.tasting.appearance.colorName}
                        </p>
                        <p className="mt-0.5 text-[#645A4F]">
                          {item.tasting.appearance.clarity} · {item.tasting.appearance.viscosity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'dining' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1A1613]">
                    Culinary & Dining Pairings · 餐酒搭配指南
                  </h3>
                  <p className="mt-1 text-sm text-[#5D544A]">
                    Proven pairings engineered around flavor-bridge chemistry, fat cutting, spice cooling, and regional terroir harmony.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {item.pairings.map((p) => (
                    <div
                      key={p.dish}
                      className="flex flex-col justify-between border border-[#DDD4C5] bg-[#FAF8F4] p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] tracking-[0.14em] text-[#7A6F62] uppercase">
                            {p.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 font-mono text-[10px] uppercase ${
                              p.pairingType === 'Classic'
                                ? 'bg-[#A66B2C]/15 text-[#7A4B1A]'
                                : p.pairingType === 'Regional'
                                  ? 'bg-[#2F473E]/15 text-[#233830]'
                                  : 'bg-[#6D1D2C]/15 text-[#6D1D2C]'
                            }`}
                          >
                            {p.pairingType} Pairing
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-xl font-semibold text-[#1A1613]">
                          {p.dish}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#4C443B]">{p.harmony}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border border-[#DDD4C5] bg-[#EFE9DD] p-5">
                  <p className="font-mono text-[10px] tracking-[0.15em] text-[#8C4E19] uppercase">
                    Ideal Occasions & Cuisine Affinity
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.sommelier.occasions.map((occ) => (
                      <span
                        key={occ}
                        className="border border-[#C89248]/40 bg-[#FAF8F4] px-3 py-1 text-xs font-medium text-[#1A1613]"
                      >
                        {occ}
                      </span>
                    ))}
                    {item.sommelier.cuisines.map((c) => (
                      <span
                        key={c}
                        className="border border-[#DDD4C5] bg-[#F6F2EA] px-3 py-1 text-xs text-[#5A5046]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'storage' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Glassware Card */}
                  <div className="flex flex-col justify-between border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:col-span-5">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                        Recommended Glassware · 專屬品飲杯型
                      </span>
                      <div className="my-5 flex items-center gap-5">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#DDD4C5] bg-[#171412] text-[#C89248]">
                          <GlasswareIcon type={item.storage.glassware.type} className="h-14 w-14" />
                        </div>
                        <div>
                          <h4 className="font-display text-xl font-semibold text-[#1A1613]">
                            {item.storage.glassware.name}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#5A5147]">
                            {item.storage.glassware.why}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#E6DEC9] pt-4">
                      <p className="font-mono text-[10px] tracking-wider text-[#7A6F62] uppercase">
                        How to Serve · 推薦飲法
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#2B2520]">
                        {item.storage.servingStyle.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <Wine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A66B2C]" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Temperature & Cellar Rules */}
                  <div className="space-y-5 border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:col-span-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                          Optimal Serving Temperature · 最佳侍酒溫度
                        </span>
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#1A1613]">
                          {minTemp}–{maxTemp}°C ({minF}–{maxF}°F)
                        </span>
                      </div>

                      {/* Temperature Spectrum Bar */}
                      <div className="mt-3">
                        <div className="relative h-3 w-full overflow-hidden bg-gradient-to-r from-[#5B9BD5] via-[#C89248] to-[#9E3524]">
                          <div
                            className="absolute top-0 bottom-0 border-x-2 border-white bg-[#151210]/45 shadow"
                            style={{
                              left: `${tempLeftPct}%`,
                              width: `${tempWidthPct}%`,
                            }}
                          />
                        </div>
                        <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#7A6F62]">
                          <span>0°C Icy</span>
                          <span>10°C Chilled</span>
                          <span>18°C Cellar/Room</span>
                          <span>35°C+ Warm</span>
                          <span>50°C</span>
                        </div>
                      </div>
                    </div>

                    {/* Storage Grid */}
                    <div className="grid grid-cols-1 gap-4 border-t border-[#E6DEC9] pt-5 sm:grid-cols-2">
                      <div className="border border-[#E6DEC9] bg-[#F6F2EA] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1613]">
                          <ShieldCheck className="h-4 w-4 text-[#2F473E]" />
                          Bottle Orientation ({item.storage.orientation})
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#574E45]">
                          {item.storage.orientation === 'Upright'
                            ? 'Keep strictly UPRIGHT so high-strength spirit or cap seals never corrode natural cork.'
                            : 'Lay HORIZONTALLY so wine stays in contact with the natural cork, keeping it swollen and airtight.'}
                        </p>
                      </div>

                      <div className="border border-[#E6DEC9] bg-[#F6F2EA] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1613]">
                          <Clock className="h-4 w-4 text-[#A66B2C]" />
                          Shelf Life (Unopened vs Opened)
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#574E45]">
                          <strong className="text-[#1A1613]">Unopened:</strong> {item.storage.unopenedLife}
                          <br />
                          <strong className="text-[#1A1613]">Opened:</strong> {item.storage.openedLife}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-[#E6DEC9] pt-4 text-xs leading-relaxed text-[#4F473E]">
                      <strong className="text-[#1A1613]">Cellar Environment:</strong>{' '}
                      {item.storage.storageConditions}
                      {item.storage.decantingNote && (
                        <p className="mt-2 border-l-2 border-[#6D1D2C] pl-3 text-[#5A212C]">
                          <strong>Decanting Note:</strong> {item.storage.decantingNote}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'craft' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Origin & Terroir */}
                <div className="space-y-4 border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:col-span-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A66B2C] uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Origin & Terroir · 產地與風土</span>
                  </div>
                  <div>
                    <h4 className="font-display text-2xl font-semibold text-[#1A1613]">
                      {item.origin.region}
                    </h4>
                    <p className="mt-0.5 text-sm text-[#6A6156]">
                      {item.origin.country} · {item.origin.appellation}
                    </p>
                  </div>

                  {/* Real Natural Earth 50m GPS Origin Locator Map */}
                  <RealOriginLocatorMap
                    coordinates={item.origin.coordinates}
                    regionLabel={item.origin.region}
                    countryLabel={item.origin.country}
                  />

                  <div className="border-t border-[#E6DEC9] pt-4 text-xs leading-relaxed text-[#4B433B]">
                    <p className="font-semibold text-[#1A1613]">Terroir Influence</p>
                    <p className="mt-1">{item.origin.terroirNote}</p>
                  </div>

                  <div className="border-t border-[#E6DEC9] pt-4 text-xs leading-relaxed text-[#4B433B]">
                    <p className="font-semibold text-[#1A1613]">Historical Heritage</p>
                    <p className="mt-1">{item.origin.history}</p>
                  </div>
                </div>

                {/* Ingredients & Production Architecture */}
                <div className="space-y-4 border border-[#DDD4C5] bg-[#FAF8F4] p-6 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#6D1D2C] uppercase">
                      <Flame className="h-3.5 w-3.5" />
                      Ingredients & Craft · 原料與釀造工藝
                    </span>
                    <span className="font-mono text-[11px] text-[#6A6156]">
                      {item.production.classification}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#1A1613]">Made From (Raw Materials · 原料):</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {item.production.baseIngredients.map((ing) => (
                        <span
                          key={ing}
                          className="inline-flex items-center gap-1.5 border border-[#DDD4C5] bg-[#F6F2EA] px-2.5 py-1 text-xs text-[#2B2520]"
                        >
                          <Droplets className="h-3 w-3 text-[#A66B2C]" />
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#E6DEC9] pt-4 text-xs">
                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#A66B2C] uppercase">
                        01 · Fermentation 發酵
                      </span>
                      <p className="mt-0.5 leading-relaxed text-[#3F3831]">
                        {item.production.fermentation}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#6D1D2C] uppercase">
                        02 · Distillation / Extraction 蒸餾或壓榨
                      </span>
                      <p className="mt-0.5 leading-relaxed text-[#3F3831]">
                        {item.production.distillation}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#2F473E] uppercase">
                        03 · Maturation & Aging 熟成陳年
                      </span>
                      <p className="mt-0.5 leading-relaxed text-[#3F3831]">
                        {item.production.maturation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Same-Brand Vertical Lineup (e.g. jump straight across all 10 Macallans!) */}
            {sameBrandSiblings.length > 0 && (
              <div className="mt-8 border-t border-[#DDD4C5] pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#A66B2C] uppercase">
                    Same-House Vertical Lineup · 同品牌其他酒款 ({item.brand}{' '}
                    {item.zhBrand || ''} · {sameBrandSiblings.length + 1} Expressions)
                  </p>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {sameBrandSiblings.map((sib) => (
                    <button
                      key={sib.id}
                      type="button"
                      onClick={() => onSelectItem(sib)}
                      className="flex items-center gap-3 border border-[#C89248]/35 bg-[#FAF8F4] p-2.5 text-left transition hover:border-[#A66B2C] hover:bg-[#F3E9D8]"
                    >
                      <img
                        src={sib.image}
                        alt={sib.name}
                        className="h-14 w-12 shrink-0 bg-[#120F0D] object-contain p-0.5"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-[#1A1613]">
                          {sib.name}
                        </p>
                        <p className="truncate font-tc text-[11px] text-[#6A6156]">{sib.zhName}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#A66B2C]">
                          {sib.production.abv}% ABV · {sib.production.typicalAge}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Related Explorations */}
            {related.length > 0 && (
              <div className="mt-8 border-t border-[#DDD4C5] pt-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7A6F62] uppercase">
                  Continue Tasting — Related Expressions
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectItem(rel)}
                      className="flex items-center gap-3 border border-[#DDD4C5] bg-[#FAF8F4] p-2.5 text-left transition hover:border-[#A66B2C]"
                    >
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="h-14 w-12 shrink-0 bg-[#120F0D] object-contain p-0.5"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-[#1A1613]">
                          {rel.name}
                        </p>
                        <p className="truncate font-tc text-[11px] text-[#6A6156]">{rel.zhName}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#A66B2C]">
                          {rel.origin.country} · {rel.production.abv}%
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
