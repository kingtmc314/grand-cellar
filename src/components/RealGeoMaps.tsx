import React, { useMemo, useState } from 'react';
import { geoGraticule10, geoMercator, geoNaturalEarth1, geoPath } from 'd3-geo';
import japanMapData from '@svg-maps/japan';
import { Compass, Layers, MapPin } from 'lucide-react';
import { ALCOHOLS, CATEGORY_MAP } from '../data';
import { JAPAN_SAKE_47, type JapanRegionId, type SakePrefecture } from '../data/japanSake47';
import { WORLD_COUNTRIES, type CountryAlcoholProfile } from '../data/worldCountries';
import type { AlcoholItem, FamilyId } from '../types/alcohol';
import {
  getWorldCountriesGeoJSON,
  NE_NAME_TO_PROFILE_CODE,
  parseCoordinates,
  type LineageMapConfig,
} from '../utils/geo';

// ============================================================================
// 1. REAL NATURAL EARTH 50m WORLD CARTOGRAPHIC ATLAS (Countries + 75 GPS Pins)
// ============================================================================

interface RealWorldAtlasMapProps {
  selectedContinent: string;
  selectedCountryCode: string | null;
  onSelectCountryCode: (code: string | null) => void;
  onSelectAlcohol: (item: AlcoholItem) => void;
}

const CONTINENT_CAMERAS: Record<string, { center: [number, number]; scale: number }> = {
  all: { center: [10, 14], scale: 168 },
  Europe: { center: [14, 52], scale: 560 },
  Asia: { center: [102, 28], scale: 360 },
  'North America': { center: [-96, 40], scale: 340 },
  'South America': { center: [-62, -20], scale: 390 },
  Caribbean: { center: [-71, 18], scale: 1180 },
  Africa: { center: [19, 2], scale: 360 },
  Oceania: { center: [145, -26], scale: 470 },
  'Middle East': { center: [40, 31], scale: 1050 },
};

const FAMILY_PIN_COLORS: Record<FamilyId, string> = {
  'distilled-grain': '#E0A34D',
  fermented: '#D94B62',
  'terroir-spirits': '#4EA37E',
  'fortified-liqueurs': '#7FA1D4',
};

const CONTINENT_FILL: Record<string, string> = {
  Europe: '#8B5A2B',
  Asia: '#7B3038',
  'North America': '#3E6A58',
  'South America': '#4B637D',
  Caribbean: '#A36629',
  Africa: '#965D28',
  Oceania: '#486F66',
  'Middle East': '#8A482F',
};

export const RealWorldAtlasMap: React.FC<RealWorldAtlasMapProps> = ({
  selectedContinent,
  selectedCountryCode,
  onSelectCountryCode,
  onSelectAlcohol,
}) => {
  const [mapMode, setMapMode] = useState<'countries' | 'bottles'>('countries');
  const [hoveredCountry, setHoveredCountry] = useState<{
    neName: string;
    profile: CountryAlcoholProfile | null;
  } | null>(null);
  const [hoveredBottle, setHoveredBottle] = useState<AlcoholItem | null>(null);

  const worldGeo = useMemo(() => getWorldCountriesGeoJSON(), []);
  const profileByCode = useMemo(() => {
    const m: Record<string, CountryAlcoholProfile> = {};
    for (const p of WORLD_COUNTRIES) m[p.code] = p;
    return m;
  }, []);

  const width = 940;
  const height = 470;
  const camera = CONTINENT_CAMERAS[selectedContinent] ?? CONTINENT_CAMERAS.all;

  const { pathGen, projection, graticulePath } = useMemo(() => {
    const proj =
      selectedContinent === 'all'
        ? geoNaturalEarth1().scale(camera.scale).translate([width / 2, height / 2 + 18])
        : geoMercator()
            .center(camera.center)
            .scale(camera.scale)
            .translate([width / 2, height / 2]);
    const pg = geoPath(proj);
    return {
      projection: proj,
      pathGen: pg,
      graticulePath: pg(geoGraticule10()) || '',
    };
  }, [selectedContinent, camera.center, camera.scale]);

  const bottlePins = useMemo(() => {
    return ALCOHOLS.map((item) => {
      const coords = parseCoordinates(item.origin.coordinates);
      if (!coords) return null;
      const xy = projection(coords);
      if (!xy) return null;
      return { item, x: xy[0], y: xy[1] };
    }).filter((x): x is { item: AlcoholItem; x: number; y: number } => Boolean(x));
  }, [projection]);

  return (
    <div className="border border-[#2C251F] bg-[#120F0D] p-4 text-[#FAF8F4] sm:p-6">
      {/* Map Control Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#C89248]" />
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#C89248] uppercase">
            Real Natural Earth 50m World Cartography · 真實世界產酒地理版圖
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex border border-white/15 bg-[#1B1714] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setMapMode('countries')}
              className={`px-3 py-1 font-medium transition ${
                mapMode === 'countries'
                  ? 'bg-[#C89248] text-[#151210]'
                  : 'text-[#C8BCAE] hover:text-white'
              }`}
            >
              Alcohol Nations · 產酒國
            </button>
            <button
              type="button"
              onClick={() => setMapMode('bottles')}
              className={`px-3 py-1 font-medium transition ${
                mapMode === 'bottles'
                  ? 'bg-[#C89248] text-[#151210]'
                  : 'text-[#C8BCAE] hover:text-white'
              }`}
            >
              {ALCOHOLS.length} Bottle GPS Pins · 真實產地座標
            </button>
          </div>
          {selectedCountryCode && (
            <button
              type="button"
              onClick={() => onSelectCountryCode(null)}
              className="border border-white/20 px-2.5 py-1 font-mono text-[10px] text-[#E6D6C0] hover:border-[#C89248]"
            >
              Clear Country Filter
            </button>
          )}
        </div>
      </div>

      {/* Real SVG World Map */}
      <div className="relative overflow-hidden border border-white/10 bg-[#0D0B0A]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="Real Natural Earth geographic world map of alcohol-producing countries and bottle origins"
        >
          {/* Real lat/lng graticule grid */}
          <path d={graticulePath} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={0.6} />

          {/* Real country vector paths */}
          <g>
            {worldGeo.features.map((feat, idx) => {
              const neName = feat.properties?.name || '';
              if (neName === 'Antarctica') return null;
              const code = NE_NAME_TO_PROFILE_CODE[neName];
              const profile = code ? profileByCode[code] : null;
              const isSelected = Boolean(code && selectedCountryCode === code);
              const isHovered = hoveredCountry?.neName === neName;
              const inActiveContinent =
                selectedContinent === 'all' || profile?.continent === selectedContinent;

              let fill = '#221E1A';
              if (profile) {
                if (mapMode === 'bottles') {
                  fill = '#2B251F';
                } else if (isSelected) {
                  fill = '#E5AD5B';
                } else if (isHovered) {
                  fill = '#C89248';
                } else if (inActiveContinent) {
                  fill = CONTINENT_FILL[profile.continent] || '#7B542E';
                } else {
                  fill = '#312A24';
                }
              }

              const d = pathGen(feat);
              if (!d) return null;

              return (
                <path
                  key={`${neName}-${idx}`}
                  d={d}
                  fill={fill}
                  stroke={isSelected || isHovered ? '#FAF8F4' : '#120F0D'}
                  strokeWidth={isSelected ? 1.3 : 0.55}
                  className={profile ? 'cursor-pointer transition-colors duration-150' : ''}
                  onMouseEnter={() => setHoveredCountry({ neName, profile })}
                  onMouseLeave={() => setHoveredCountry(null)}
                  onClick={() => {
                    if (profile && mapMode === 'countries') {
                      onSelectCountryCode(selectedCountryCode === profile.code ? null : profile.code);
                    }
                  }}
                />
              );
            })}
          </g>

          {/* Exact Real GPS Pins for all 75 Curated Bottles (when in Bottles mode) */}
          {mapMode === 'bottles' && (
            <g>
              {bottlePins.map(({ item, x, y }) => {
                if (x < -10 || x > width + 10 || y < -10 || y > height + 10) return null;
                const active = hoveredBottle?.id === item.id;
                const color = FAMILY_PIN_COLORS[item.familyId];
                return (
                  <g
                    key={item.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredBottle(item)}
                    onMouseLeave={() => setHoveredBottle(null)}
                    onClick={() => onSelectAlcohol(item)}
                  >
                    {active && (
                      <circle cx={x} cy={y} r={11} fill="none" stroke="#FAF8F4" strokeWidth={1.4} />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? 6.2 : 4.2}
                      fill={color}
                      stroke="#0D0B0A"
                      strokeWidth={1.2}
                    />
                  </g>
                );
              })}
            </g>
          )}
        </svg>

        {/* Live Floating Cartographic Inspector Readout */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#171412] px-4 py-2.5 text-xs">
          {mapMode === 'bottles' && hoveredBottle ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] text-[#C89248] uppercase">
                {hoveredBottle.origin.coordinates}
              </span>
              <strong className="font-display text-sm text-[#FAF8F4]">{hoveredBottle.name}</strong>
              <span className="font-tc text-[#C7BBAE]">{hoveredBottle.zhName}</span>
              <span className="font-mono text-[10px] text-[#9D9080]">
                ({hoveredBottle.origin.country} · {CATEGORY_MAP[hoveredBottle.categoryId].name} · Click pin for dossier)
              </span>
            </div>
          ) : mapMode === 'countries' && hoveredCountry ? (
            hoveredCountry.profile ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#C89248] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#151210]">
                  {hoveredCountry.profile.code}
                </span>
                <strong className="font-display text-sm text-[#FAF8F4]">
                  {hoveredCountry.neName} ({hoveredCountry.profile.zhCountry})
                </strong>
                <span className="text-[#CFC3B2]">
                  {hoveredCountry.profile.nationalDrinks.slice(0, 3).join(' · ')}
                </span>
                <span className="font-mono text-[10px] text-[#C89248]">Click to filter country</span>
              </div>
            ) : (
              <span className="text-[#8E8172]">
                {hoveredCountry.neName} — hover any highlighted territory to inspect its national drinks.
              </span>
            )
          ) : (
            <span className="text-[#A89B8A]">
              {mapMode === 'countries'
                ? 'Natural Earth 50m projection · Hover any shaded nation to inspect its spirits, or click to filter below.'
                : `Showing exact real GPS coordinates of all ${ALCOHOLS.length} curated bottles · Click any glowing pin to open its Sommelier Dossier.`}
            </span>
          )}

          {mapMode === 'bottles' && (
            <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#C7BBAE]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E0A34D]" /> Grain/Botanical
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D94B62]" /> Wine/Brew/Sake
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4EA37E]" /> Terroir Spirits
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7FA1D4]" /> Fortified/Liqueur
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. REAL JAPAN 47-PREFECTURE ADMINISTRATIVE BOUNDARY MAP (@svg-maps/japan)
// ============================================================================

export type JapanMapColorLayer = 'region' | 'water' | 'style';

interface RealJapan47MapProps {
  selectedRegion: JapanRegionId | 'All';
  selectedPrefCode: number | null;
  onSelectPrefCode: (code: number | null) => void;
  onSelectRegion: (region: JapanRegionId | 'All') => void;
}

const REGION_PALETTE: Record<JapanRegionId, string> = {
  Hokkaido: '#3F657A',
  Tohoku: '#8E4936',
  Kanto: '#9E7333',
  Chubu: '#3E6B57',
  Kansai: '#7B2D3D',
  Chugoku: '#5D567D',
  Shikoku: '#3F7570',
  'Kyushu-Okinawa': '#A3582B',
};

const WATER_PALETTE: Record<SakePrefecture['waterProfile'], string> = {
  'Soft 軟水': '#467D8E',
  'Medium-Hard 中硬水': '#A67A37',
  'Hard 硬水': '#8C2D3C',
};

const STYLE_PALETTE: Record<SakePrefecture['styleTag'], string> = {
  '淡麗辛口 Crisp & Dry': '#3D6B82',
  '華麗吟釀 Floral & Fruity': '#B56E2C',
  '芳醇旨口 Rich & Umami': '#853242',
  '古法醇厚 Traditional & Bold': '#3E6950',
};

interface SvgMapLocation {
  id: string;
  name: string;
  path: string;
}

interface SvgMapModule {
  viewBox: string;
  locations: SvgMapLocation[];
}

export const RealJapan47Map: React.FC<RealJapan47MapProps> = ({
  selectedRegion,
  selectedPrefCode,
  onSelectPrefCode,
  onSelectRegion,
}) => {
  const [layer, setLayer] = useState<JapanMapColorLayer>('region');
  const [hoveredPref, setHoveredPref] = useState<SakePrefecture | null>(null);

  const mapSpec = ((japanMapData as unknown as { default?: SvgMapModule }).default ??
    japanMapData) as SvgMapModule;

  const prefBySlug = useMemo(() => {
    const m: Record<string, SakePrefecture> = {};
    for (const p of JAPAN_SAKE_47) {
      m[p.name.toLowerCase()] = p;
    }
    return m;
  }, []);

  const getFill = (pref: SakePrefecture, isSelected: boolean, isHovered: boolean) => {
    if (isSelected) return '#E8B35B';
    if (isHovered) return '#D19945';

    const dimmed = selectedRegion !== 'All' && pref.region !== selectedRegion;
    if (dimmed) return '#27221E';

    if (layer === 'water') return WATER_PALETTE[pref.waterProfile];
    if (layer === 'style') return STYLE_PALETTE[pref.styleTag];
    return REGION_PALETTE[pref.region];
  };

  const activeInfo =
    hoveredPref ??
    (selectedPrefCode ? JAPAN_SAKE_47.find((p) => p.code === selectedPrefCode) ?? null : null);

  return (
    <div className="flex flex-col justify-between border border-white/10 bg-[#120F0D] p-4">
      {/* Layer Switcher Header */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#C89248] uppercase">
          <Layers className="h-3.5 w-3.5" />
          Real Japan 47 Prefectures · 真實行政邊界地圖
        </span>

        <div className="flex border border-white/15 bg-[#1B1714] p-0.5 text-[10px]">
          {(
            [
              { id: 'region', label: '8 Regions 區域' },
              { id: 'water', label: 'Water 水質' },
              { id: 'style', label: 'Style 風格' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLayer(opt.id)}
              className={`px-2 py-1 font-medium transition ${
                layer === opt.id ? 'bg-[#C89248] text-[#151210]' : 'text-[#BFB3A2] hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Authentic 47-Prefecture Vector SVG */}
      <div className="relative flex items-center justify-center overflow-hidden border border-white/10 bg-[#0D0B0A] py-2">
        <svg
          viewBox={mapSpec.viewBox}
          className="h-[340px] w-full max-w-[380px] select-none sm:h-[375px]"
          role="img"
          aria-label="Real geographic map of all 47 Japanese prefectures"
        >
          {/* Subtle Okinawa inset divider corner */}
          <path
            d="M 10 382 L 106 382 L 106 506"
            fill="none"
            stroke="rgba(200,146,72,0.35)"
            strokeWidth={0.9}
            strokeDasharray="3 3"
          />
          <text x="16" y="396" fill="#A89B8A" fontSize="8.5" className="font-mono">
            OKINAWA 沖繩
          </text>

          {mapSpec.locations.map((loc) => {
            const pref = prefBySlug[loc.id];
            if (!pref) return null;
            const isSelected = selectedPrefCode === pref.code;
            const isHovered = hoveredPref?.code === pref.code;
            return (
              <path
                key={loc.id}
                d={loc.path}
                fill={getFill(pref, isSelected, isHovered)}
                stroke={isSelected || isHovered ? '#FAF8F4' : '#120F0D'}
                strokeWidth={isSelected ? 1.5 : 0.7}
                className="cursor-pointer transition-colors duration-150"
                onMouseEnter={() => setHoveredPref(pref)}
                onMouseLeave={() => setHoveredPref(null)}
                onClick={() => {
                  onSelectPrefCode(selectedPrefCode === pref.code ? null : pref.code);
                }}
              />
            );
          })}
        </svg>

        {(selectedPrefCode !== null || selectedRegion !== 'All') && (
          <button
            type="button"
            onClick={() => {
              onSelectPrefCode(null);
              onSelectRegion('All');
            }}
            className="absolute top-2.5 right-2.5 border border-white/20 bg-[#171412]/90 px-2.5 py-1 font-mono text-[10px] text-[#E6D6C0] backdrop-blur-sm hover:border-[#C89248]"
          >
            Show All 47
          </button>
        )}
      </div>

      {/* Dynamic Legend + Live Prefecture Hover Card */}
      <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5">
        {layer === 'water' && (
          <div className="flex flex-wrap gap-3 text-[10px] text-[#CFC3B2]">
            {Object.entries(WATER_PALETTE).map(([k, color]) => (
              <span key={k} className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5" style={{ backgroundColor: color }} />
                {k}
              </span>
            ))}
          </div>
        )}
        {layer === 'style' && (
          <div className="flex flex-wrap gap-2.5 text-[10px] text-[#CFC3B2]">
            {Object.entries(STYLE_PALETTE).map(([k, color]) => (
              <span key={k} className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5" style={{ backgroundColor: color }} />
                {k.split(' ')[0]}
              </span>
            ))}
          </div>
        )}

        {activeInfo ? (
          <div className="text-xs leading-relaxed text-[#E3D8C8]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-[#C89248]">
                #{String(activeInfo.code).padStart(2, '0')}
              </span>
              <strong className="font-display text-sm text-[#FAF8F4]">
                {activeInfo.name} {activeInfo.kanji}
              </strong>
              <span className="border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-[#C89248]">
                {activeInfo.waterProfile}
              </span>
              <span className="font-tc text-[10px] text-[#B8AB99]">{activeInfo.styleTag}</span>
            </div>
            <p className="mt-1 text-[11px] text-[#CFC3B2]">
              <strong className="text-[#FAF8F4]">代表銘柄:</strong>{' '}
              {activeInfo.iconicBrands.map((b) => b.kanji).join(' · ')}
            </p>
          </div>
        ) : (
          <p className="text-[11px] text-[#A59887]">
            Hover any of the 47 real prefectures to inspect its water hardness &amp; legendary sake brands; click a prefecture to isolate it below.
          </p>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 3. REAL FOCUSED REGIONAL GPS MAP (For Bottle Dossiers & Brand Lineages)
// ============================================================================

interface RealOriginLocatorMapProps {
  coordinates: string;
  regionLabel: string;
  countryLabel: string;
  height?: number;
}

export const RealOriginLocatorMap: React.FC<RealOriginLocatorMapProps> = ({
  coordinates,
  regionLabel,
  countryLabel,
  height = 195,
}) => {
  const worldGeo = useMemo(() => getWorldCountriesGeoJSON(), []);
  const coords = useMemo(() => parseCoordinates(coordinates), [coordinates]);
  const width = 420;

  const { paths, pinXY, graticulePath } = useMemo(() => {
    if (!coords) return { paths: [], pinXY: null, graticulePath: '' };
    const proj = geoMercator()
      .center(coords)
      .scale(780)
      .translate([width / 2, height / 2]);
    const pg = geoPath(proj);
    const rendered = worldGeo.features
      .map((f, i) => ({ key: `${f.properties?.name || i}-${i}`, d: pg(f) }))
      .filter((x): x is { key: string; d: string } => Boolean(x.d));
    return {
      paths: rendered,
      pinXY: proj(coords),
      graticulePath: pg(geoGraticule10()) || '',
    };
  }, [worldGeo, coords, height]);

  if (!coords || !pinXY) return null;

  return (
    <div className="overflow-hidden border border-[#2C251F] bg-[#120F0D] text-[#FAF8F4]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1 text-[#C89248] uppercase">
          <MapPin className="h-3 w-3" /> Real GPS Origin Map
        </span>
        <span className="text-[#A89B8A]">{coordinates}</span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label={`Real geographic locator map for ${regionLabel}, ${countryLabel}`}
      >
        <path d={graticulePath} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={0.55} />
        <g>
          {paths.map((p) => (
            <path key={p.key} d={p.d} fill="#2A241E" stroke="#4D4237" strokeWidth={0.7} />
          ))}
        </g>

        {/* Crosshair + Glowing Origin GPS Pin */}
        <line
          x1={pinXY[0]}
          y1={0}
          x2={pinXY[0]}
          y2={height}
          stroke="rgba(200,146,72,0.28)"
          strokeDasharray="3 3"
        />
        <line
          x1={0}
          y1={pinXY[1]}
          x2={width}
          y2={pinXY[1]}
          stroke="rgba(200,146,72,0.28)"
          strokeDasharray="3 3"
        />
        <circle cx={pinXY[0]} cy={pinXY[1]} r={15} fill="rgba(200,146,72,0.18)" stroke="#C89248" strokeWidth={1} />
        <circle cx={pinXY[0]} cy={pinXY[1]} r={5.2} fill="#E5AD5B" stroke="#120F0D" strokeWidth={1.6} />

        <g transform={`translate(${pinXY[0] + 12}, ${pinXY[1] - 6})`}>
          <rect x={-3} y={-11} width={165} height={18} fill="rgba(18,15,13,0.84)" rx={2} />
          <text x={2} y={1} fill="#FAF8F4" fontSize={10} fontWeight={600}>
            {regionLabel.split(',')[0].slice(0, 26)}
          </text>
        </g>
      </svg>
    </div>
  );
};

interface RealLineageRegionalMapProps {
  config: LineageMapConfig;
  activeBranchIndex: number | null;
  onSelectBranchIndex: (idx: number | null) => void;
}

export const RealLineageRegionalMap: React.FC<RealLineageRegionalMapProps> = ({
  config,
  activeBranchIndex,
  onSelectBranchIndex,
}) => {
  const worldGeo = useMemo(() => getWorldCountriesGeoJSON(), []);
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const width = 560;
  const height = 270;

  const { paths, projectedPins, graticulePath } = useMemo(() => {
    const isGlobal = config.scale < 220;
    const proj = isGlobal
      ? geoNaturalEarth1().scale(config.scale).translate([width / 2, height / 2 + 12])
      : geoMercator().center(config.center).scale(config.scale).translate([width / 2, height / 2]);
    const pg = geoPath(proj);
    const rendered = worldGeo.features
      .filter((f) => f.properties?.name !== 'Antarctica')
      .map((f, i) => ({ key: `${f.properties?.name || i}-${i}`, d: pg(f) }))
      .filter((x): x is { key: string; d: string } => Boolean(x.d));

    const pins = config.pins
      .map((p) => {
        const xy = proj(p.coords);
        if (!xy) return null;
        return { ...p, x: xy[0], y: xy[1] };
      })
      .filter((x): x is LineageMapConfig['pins'][number] & { x: number; y: number } => Boolean(x));

    return {
      paths: rendered,
      projectedPins: pins,
      graticulePath: pg(geoGraticule10()) || '',
    };
  }, [worldGeo, config]);

  return (
    <div className="overflow-hidden border border-[#2C251F] bg-[#120F0D] text-[#FAF8F4]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#C89248] uppercase">
          <Compass className="h-3.5 w-3.5" />
          {config.caption}
        </span>
        {activeBranchIndex !== null && (
          <button
            type="button"
            onClick={() => onSelectBranchIndex(null)}
            className="text-[#E6D6C0] underline hover:text-[#C89248]"
          >
            Show All Branches
          </button>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label={config.caption}
      >
        <path d={graticulePath} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={0.55} />
        <g>
          {paths.map((p) => (
            <path key={p.key} d={p.d} fill="#2A241E" stroke="#4D4237" strokeWidth={0.65} />
          ))}
        </g>

        {projectedPins.map((pin) => {
          const isSelected = activeBranchIndex === pin.branchIndex;
          const isHovered = hoveredPin === pin.label;
          const placeLeft = pin.x > width - 150;
          return (
            <g
              key={pin.label}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredPin(pin.label)}
              onMouseLeave={() => setHoveredPin(null)}
              onClick={() =>
                onSelectBranchIndex(activeBranchIndex === pin.branchIndex ? null : pin.branchIndex)
              }
            >
              {(isSelected || isHovered) && (
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={12}
                  fill="rgba(200,146,72,0.22)"
                  stroke="#FAF8F4"
                  strokeWidth={1.2}
                />
              )}
              <circle
                cx={pin.x}
                cy={pin.y}
                r={isSelected || isHovered ? 6 : 4.8}
                fill={isSelected ? '#FAF8F4' : '#E0A34D'}
                stroke="#120F0D"
                strokeWidth={1.4}
              />
              <text
                x={pin.x + (placeLeft ? -10 : 10)}
                y={pin.y + 3}
                textAnchor={placeLeft ? 'end' : 'start'}
                fill="#FAF8F4"
                fontSize={9.5}
                fontWeight={600}
                style={{ paintOrder: 'stroke', stroke: '#120F0D', strokeWidth: 3 }}
              >
                {pin.zhLabel}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="border-t border-white/10 px-4 py-1.5 text-[11px] text-[#A89B8A]">
        Real Natural Earth 50m projection · Click any region pin to filter its lineage branch below.
      </div>
    </div>
  );
};
