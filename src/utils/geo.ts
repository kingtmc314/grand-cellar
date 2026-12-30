import type { FeatureCollection, Geometry } from 'geojson';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import world50m from 'world-atlas/countries-50m.json';

export interface CountryFeatureProps {
  name: string;
}

let cachedWorld50m: FeatureCollection<Geometry, CountryFeatureProps> | null = null;

/**
 * Lazily decode Natural Earth 50m TopoJSON into GeoJSON once for fast reuse
 * across the World Atlas, Brand Lineage regional maps, and Dossier GPS locators.
 */
export function getWorldCountriesGeoJSON(): FeatureCollection<Geometry, CountryFeatureProps> {
  if (cachedWorld50m) return cachedWorld50m;
  const topo = world50m as unknown as Topology<{
    countries: GeometryCollection<CountryFeatureProps>;
  }>;
  cachedWorld50m = feature(topo, topo.objects.countries) as FeatureCollection<
    Geometry,
    CountryFeatureProps
  >;
  return cachedWorld50m;
}

/**
 * Parse human-readable GPS strings like "55.635° N, 6.126° W" or "33.635° S, 69.235° W"
 * into standard GeoJSON / d3-geo [longitude, latitude] coordinates.
 */
export function parseCoordinates(coordStr: string): [number, number] | null {
  const m = coordStr.match(
    /([\d.]+)\s*°?\s*([NS])\s*,\s*([\d.]+)\s*°?\s*([EW])/i,
  );
  if (!m) return null;
  let lat = parseFloat(m[1]);
  const ns = m[2].toUpperCase();
  let lng = parseFloat(m[3]);
  const ew = m[4].toUpperCase();
  if (ns === 'S') lat = -lat;
  if (ew === 'W') lng = -lng;
  return [lng, lat];
}

/**
 * Exact mapping from Natural Earth 50m `properties.name` to our WORLD_COUNTRIES `code`.
 * Allows clicking ANY real country polygon on Earth to inspect its alcohol profile.
 */
export const NE_NAME_TO_PROFILE_CODE: Record<string, string> = {
  // Europe
  France: 'FR',
  'United Kingdom': 'GB-SCT', // Covers Scotland, England & Wales (both accessible!)
  Ireland: 'IE',
  Italy: 'IT',
  Spain: 'ES',
  Portugal: 'PT',
  Germany: 'DE',
  Belgium: 'BE',
  Czechia: 'CZ',
  Poland: 'PL',
  Netherlands: 'NL',
  Switzerland: 'CH',
  Austria: 'AT',
  Hungary: 'HU',
  Norway: 'NO',
  Denmark: 'DK',
  Sweden: 'SE',
  Finland: 'FI',
  Iceland: 'IS',
  Greece: 'GR',
  Serbia: 'RS',
  Croatia: 'HR',
  Slovenia: 'SI',
  Romania: 'RO',
  Bulgaria: 'BG',
  Slovakia: 'SK',
  Moldova: 'MD',
  Ukraine: 'UA',
  Russia: 'RU',
  Lithuania: 'LT',
  Latvia: 'LV',
  Estonia: 'LV',
  Belarus: 'BY',
  Luxembourg: 'LU',
  Malta: 'MT',
  'Bosnia and Herz.': 'BA',
  Montenegro: 'ME',
  Macedonia: 'MK',
  Albania: 'AL',
  Cyprus: 'CY',
  'N. Cyprus': 'CY',
  Turkey: 'TR',

  // Asia
  Japan: 'JP',
  China: 'CN',
  'Hong Kong': 'HK',
  Macao: 'HK',
  Taiwan: 'TW',
  'South Korea': 'KR',
  India: 'IN',
  'Sri Lanka': 'LK',
  Georgia: 'GE',
  Armenia: 'AM',
  Azerbaijan: 'AZ',
  Thailand: 'TH',
  Vietnam: 'VN',
  Philippines: 'PH',
  Indonesia: 'ID',
  Laos: 'LA',
  Cambodia: 'KH',
  Myanmar: 'MM',
  Malaysia: 'MY',
  Singapore: 'SG',
  Nepal: 'NP',
  Bhutan: 'NP',
  Mongolia: 'MN',
  Kazakhstan: 'KZ',
  Uzbekistan: 'KZ',
  Kyrgyzstan: 'KZ',

  // Middle East
  Lebanon: 'LB',
  Israel: 'IL',
  Jordan: 'JO',
  Palestine: 'JO',
  Syria: 'SY',

  // North & Central America
  'United States of America': 'US',
  Canada: 'CA',
  Mexico: 'MX',
  Guatemala: 'GT',
  Nicaragua: 'GT',
  'Costa Rica': 'CR',
  Panama: 'CR',
  Belize: 'BZ',

  // Caribbean
  Barbados: 'BB',
  Jamaica: 'JM',
  Cuba: 'CU',
  'Puerto Rico': 'CU',
  'Dominican Rep.': 'CU',
  Haiti: 'HT',
  'Trinidad and Tobago': 'HT',
  'Saint Lucia': 'LC',
  Grenada: 'LC',
  Bermuda: 'BM',
  Bahamas: 'BM',

  // South America
  Argentina: 'AR',
  Brazil: 'BR',
  Peru: 'PE',
  Chile: 'CL',
  Uruguay: 'UY',
  Bolivia: 'BO',
  Colombia: 'CO',
  Venezuela: 'VE',
  Guyana: 'GY',
  Ecuador: 'EC',
  Paraguay: 'PY',

  // Africa
  'South Africa': 'ZA',
  Egypt: 'EG',
  Algeria: 'DZ',
  Namibia: 'NA',
  Zimbabwe: 'ZW',
  Botswana: 'BW',
  Zambia: 'BW',
  Cameroon: 'CM',
  Senegal: 'CM',
  Ethiopia: 'ET',
  Eritrea: 'ET',
  Ghana: 'GH',
  Nigeria: 'GH',
  Kenya: 'KE',
  Uganda: 'KE',
  Tanzania: 'KE',
  Tunisia: 'TN',
  Morocco: 'TN',
  Mauritius: 'MU',
  Madagascar: 'MU',

  // Oceania
  Australia: 'AU',
  'New Zealand': 'NZ',
  Fiji: 'FJ',
  'Papua New Guinea': 'PG',
  Samoa: 'PG',
  'American Samoa': 'PG',
};

export interface LineagePin {
  label: string;
  zhLabel: string;
  coords: [number, number]; // [lng, lat]
  branchIndex: number;
}

export interface LineageMapConfig {
  center: [number, number]; // [lng, lat]
  scale: number;
  caption: string;
  pins: LineagePin[];
}

/**
 * Real geographic map views & verified GPS pins for all 10 Brand Lineage Trees.
 */
export const LINEAGE_MAP_CONFIGS: Record<string, LineageMapConfig> = {
  'scotch-regions': {
    center: [-4.4, 56.8],
    scale: 2650,
    caption: 'Scotland — Five Protected Scotch Whisky Regions (Real Coastline)',
    pins: [
      { label: 'Islay', zhLabel: '艾雷島', coords: [-6.18, 55.75], branchIndex: 0 },
      { label: 'Speyside', zhLabel: '斯貝賽', coords: [-3.22, 57.48], branchIndex: 1 },
      { label: 'Highlands & Skye', zhLabel: '高地與斯凱島', coords: [-4.95, 57.32], branchIndex: 2 },
      { label: 'Orkney', zhLabel: '奧克尼', coords: [-2.96, 58.98], branchIndex: 2 },
      { label: 'Campbeltown', zhLabel: '坎貝爾鎮', coords: [-5.61, 55.42], branchIndex: 3 },
      { label: 'Lowlands', zhLabel: '低地', coords: [-3.85, 55.92], branchIndex: 3 },
    ],
  },
  'japanese-whisky-lineage': {
    center: [138.0, 38.0],
    scale: 1200,
    caption: 'Japan — Iconic Whisky Distilleries (Hokkaido to Kyushu)',
    pins: [
      { label: 'Yamazaki', zhLabel: '山崎', coords: [135.67, 34.89], branchIndex: 0 },
      { label: 'Hakushu', zhLabel: '白州', coords: [138.30, 35.82], branchIndex: 0 },
      { label: 'Yoichi', zhLabel: '余市', coords: [140.79, 43.19], branchIndex: 1 },
      { label: 'Miyagikyo', zhLabel: '宮城峽', coords: [140.65, 38.31], branchIndex: 1 },
      { label: 'Chichibu', zhLabel: '秩父', coords: [139.08, 35.99], branchIndex: 2 },
      { label: 'Akkeshi', zhLabel: '厚岸', coords: [144.84, 43.05], branchIndex: 2 },
      { label: 'Kanosuke', zhLabel: '嘉之助', coords: [130.33, 31.63], branchIndex: 2 },
    ],
  },
  'american-whiskey-lineage': {
    center: [-85.2, 37.8],
    scale: 1800,
    caption: 'Kentucky & Tennessee — Bourbon & Whiskey Trail Heartlands',
    pins: [
      { label: 'Frankfort (Buffalo Trace)', zhLabel: '水牛足跡', coords: [-84.87, 38.22], branchIndex: 0 },
      { label: 'Bardstown (Heaven Hill)', zhLabel: '天堂山', coords: [-85.47, 37.81], branchIndex: 1 },
      { label: 'Clermont (Jim Beam)', zhLabel: '金賓', coords: [-85.65, 37.93], branchIndex: 1 },
      { label: 'Lawrenceburg (Four Roses / Wild Turkey)', zhLabel: '四玫瑰・威雀', coords: [-84.86, 38.03], branchIndex: 2 },
      { label: 'Lynchburg (Jack Daniel’s)', zhLabel: '田納西傑克丹尼', coords: [-86.37, 35.28], branchIndex: 2 },
    ],
  },
  'french-wine-lineage': {
    center: [2.2, 46.8],
    scale: 1850,
    caption: 'France — Bordeaux, Burgundy & Champagne Grand Cru Heartland',
    pins: [
      { label: 'Pauillac / Bordeaux', zhLabel: '波爾多左岸', coords: [-0.75, 45.20], branchIndex: 0 },
      { label: 'Pomerol / St-Émilion', zhLabel: '波爾多右岸', coords: [-0.18, 44.93], branchIndex: 0 },
      { label: 'Côte d’Or (Burgundy)', zhLabel: '布根地金丘', coords: [4.95, 47.18], branchIndex: 1 },
      { label: 'Chablis', zhLabel: '夏布利', coords: [3.80, 47.81], branchIndex: 1 },
      { label: 'Reims / Champagne', zhLabel: '香檳區', coords: [4.03, 49.05], branchIndex: 2 },
    ],
  },
  'world-wine-estates': {
    center: [12.0, 22.0],
    scale: 145,
    caption: 'Global Fine Wine Cult & Heritage Estates (Six Continents)',
    pins: [
      { label: 'Piedmont & Tuscany', zhLabel: '義大利巴羅洛・托斯卡尼', coords: [10.6, 43.8], branchIndex: 0 },
      { label: 'Rioja & Mosel', zhLabel: '西班牙里奧哈・德國摩澤爾', coords: [2.0, 46.2], branchIndex: 1 },
      { label: 'Napa Valley', zhLabel: '美國納帕谷', coords: [-122.4, 38.4], branchIndex: 2 },
      { label: 'Mendoza', zhLabel: '阿根廷門多薩', coords: [-69.2, -33.6], branchIndex: 2 },
      { label: 'Barossa Valley', zhLabel: '澳洲巴羅莎', coords: [138.9, -34.5], branchIndex: 2 },
      { label: 'Marlborough', zhLabel: '紐西蘭馬爾堡', coords: [173.9, -41.5], branchIndex: 2 },
    ],
  },
  'baijiu-aroma-lineage': {
    center: [110.5, 31.0],
    scale: 980,
    caption: 'China & Taiwan — Golden Triangle of Baijiu & Shaoxing Huangjiu',
    pins: [
      { label: 'Maotai (Guizhou)', zhLabel: '貴州茅台鎮（醬香）', coords: [106.38, 27.85], branchIndex: 0 },
      { label: 'Yibin & Luzhou (Sichuan)', zhLabel: '四川宜賓・瀘州（濃香）', coords: [105.0, 28.85], branchIndex: 1 },
      { label: 'Suqian (Yanghe)', zhLabel: '江蘇洋河', coords: [118.28, 33.96], branchIndex: 1 },
      { label: 'Fenyang (Shanxi)', zhLabel: '山西杏花村（清香）', coords: [111.78, 37.26], branchIndex: 2 },
      { label: 'Shaoxing (Zhejiang)', zhLabel: '浙江紹興（黃酒）', coords: [120.58, 30.03], branchIndex: 2 },
      { label: 'Kinmen (Taiwan)', zhLabel: '台灣金門（高粱）', coords: [118.32, 24.44], branchIndex: 2 },
    ],
  },
  'french-brandy-lineage': {
    center: [0.3, 46.6],
    scale: 2000,
    caption: 'Western France — Cognac, Bas-Armagnac & Normandy Calvados',
    pins: [
      { label: 'Cognac (Grande Champagne)', zhLabel: '干邑大香檳區', coords: [-0.33, 45.69], branchIndex: 0 },
      { label: 'Borderies / Fins Bois', zhLabel: '干邑邊林區', coords: [-0.42, 45.74], branchIndex: 1 },
      { label: 'Bas-Armagnac (Gascony)', zhLabel: '下雅馬邑', coords: [-0.14, 43.89], branchIndex: 1 },
      { label: 'Pays d’Auge (Normandy)', zhLabel: '諾曼第卡爾瓦多斯', coords: [0.23, 49.15], branchIndex: 1 },
    ],
  },
  'agave-nom-lineage': {
    center: [-100.5, 19.3],
    scale: 1650,
    caption: 'Mexico — Jalisco Tequila Valley, Los Altos & Oaxacan Mezcal Valleys',
    pins: [
      { label: 'Tequila Valley (NOM 1493)', zhLabel: '特基拉谷地', coords: [-103.84, 20.88], branchIndex: 0 },
      { label: 'Los Altos Highlands (NOM 1579)', zhLabel: '哈利斯科高地', coords: [-102.35, 20.71], branchIndex: 0 },
      { label: 'Oaxaca Central Valleys', zhLabel: '瓦哈卡梅茲卡爾', coords: [-96.38, 16.87], branchIndex: 1 },
      { label: 'Santa Catarina Minas (Clay Pot)', zhLabel: '陶罐古法產區', coords: [-96.61, 16.78], branchIndex: 1 },
    ],
  },
  'rum-styles-lineage': {
    center: [-68.0, 14.0],
    scale: 720,
    caption: 'Caribbean & Latin America — Rum, Rhum Agricole & Cachaça Arc',
    pins: [
      { label: 'Barbados', zhLabel: '巴貝多', coords: [-59.54, 13.19], branchIndex: 0 },
      { label: 'Jamaica', zhLabel: '牙買加', coords: [-77.61, 18.35], branchIndex: 0 },
      { label: 'Guyana (Demerara)', zhLabel: '蓋亞那', coords: [-58.16, 6.80], branchIndex: 0 },
      { label: 'Martinique (AOC)', zhLabel: '馬丁尼克', coords: [-61.17, 14.79], branchIndex: 1 },
      { label: 'Haiti (Clairin)', zhLabel: '海地', coords: [-72.33, 19.37], branchIndex: 1 },
      { label: 'Cuba', zhLabel: '古巴', coords: [-82.36, 23.11], branchIndex: 2 },
      { label: 'Guatemala / Venezuela', zhLabel: '中南美索雷拉', coords: [-66.90, 10.48], branchIndex: 2 },
    ],
  },
  'monastic-beer-liqueur-lineage': {
    center: [6.8, 47.4],
    scale: 1650,
    caption: 'Western Europe — Trappist Abbeys, French Alps & Italian Aperitivo Belt',
    pins: [
      { label: 'Westvleteren / Belgium', zhLabel: '比利時修道院', coords: [2.72, 50.89], branchIndex: 0 },
      { label: 'Rochefort & Orval', zhLabel: '羅斯福・奧瓦爾', coords: [5.22, 50.16], branchIndex: 0 },
      { label: 'Voiron (Chartreuse)', zhLabel: '阿爾卑斯夏翠絲', coords: [5.59, 45.36], branchIndex: 1 },
      { label: 'Turin & Milan (Vermouth/Campari)', zhLabel: '杜林・米蘭開胃酒', coords: [8.45, 45.26], branchIndex: 1 },
      { label: 'Venice (Spritz)', zhLabel: '威尼斯', coords: [12.32, 45.44], branchIndex: 1 },
    ],
  },
  'irish-taiwan-world-whisky': {
    center: [65.0, 22.0],
    scale: 155,
    caption: 'Ireland, Taiwan, India, Tasmania & Wales — Global Whisky Renaissance',
    pins: [
      { label: 'Midleton & Bushmills (Ireland)', zhLabel: '愛爾蘭壺式威士忌', coords: [-7.5, 53.3], branchIndex: 0 },
      { label: 'Yilan & Nantou (Taiwan)', zhLabel: '台灣宜蘭・南投', coords: [121.4, 24.4], branchIndex: 1 },
      { label: 'Bangalore & Goa (India)', zhLabel: '印度單一麥芽', coords: [76.5, 13.8], branchIndex: 2 },
      { label: 'Tasmania & Melbourne (AU)', zhLabel: '澳洲塔斯馬尼亞', coords: [146.8, -42.1], branchIndex: 2 },
      { label: 'Wales & Nordic', zhLabel: '威爾斯與北歐', coords: [5.0, 56.5], branchIndex: 2 },
    ],
  },
  'italian-spanish-german-wine': {
    center: [6.0, 45.0],
    scale: 880,
    caption: 'Italy, Spain, Germany & Austria — European Grand Cru Wine Belt',
    pins: [
      { label: 'Piedmont (Barolo)', zhLabel: '義大利巴羅洛', coords: [7.95, 44.61], branchIndex: 0 },
      { label: 'Tuscany (Bolgheri/Montalcino)', zhLabel: '托斯卡尼名莊', coords: [11.1, 43.3], branchIndex: 0 },
      { label: 'Veneto (Amarone)', zhLabel: '維內托阿瑪羅內', coords: [10.95, 45.52], branchIndex: 0 },
      { label: 'Rioja & Ribera del Duero', zhLabel: '西班牙里奧哈・杜羅河', coords: [-3.2, 42.1], branchIndex: 1 },
      { label: 'Mosel & Rheingau', zhLabel: '德國摩澤爾麗絲玲', coords: [7.1, 49.9], branchIndex: 2 },
      { label: 'Wachau (Austria)', zhLabel: '奧地利瓦豪河谷', coords: [15.45, 48.38], branchIndex: 2 },
    ],
  },
  'champagne-sparkling-lineage': {
    center: [5.2, 46.8],
    scale: 1050,
    caption: 'Champagne, England, Franciacorta & Penedès — World Sparkling Heartland',
    pins: [
      { label: 'Reims & Épernay (Grandes Marques)', zhLabel: '香檳大名莊', coords: [4.03, 49.25], branchIndex: 0 },
      { label: 'Avize / Ambonnay (Growers RM)', zhLabel: '獨立小農香檳', coords: [4.01, 48.97], branchIndex: 1 },
      { label: 'Sussex & Kent (England)', zhLabel: '英國白堊土氣泡酒', coords: [0.1, 51.0], branchIndex: 2 },
      { label: 'Franciacorta & Valdobbiadene', zhLabel: '義大利氣泡酒', coords: [10.9, 45.75], branchIndex: 2 },
      { label: 'Penedès (Corpinnat Cava)', zhLabel: '西班牙卡瓦', coords: [1.72, 41.38], branchIndex: 2 },
    ],
  },
  'world-gin-vodka-botanicals': {
    center: [45.0, 38.0],
    scale: 165,
    caption: 'Global Botanical Spirits — London, Black Forest, Poland, Norway, Kyoto & Hong Kong',
    pins: [
      { label: 'London & Islay (UK)', zhLabel: '倫敦與蘇格蘭琴酒', coords: [-1.8, 53.5], branchIndex: 0 },
      { label: 'Black Forest (Germany)', zhLabel: '德國黑森林猴王47', coords: [8.4, 48.4], branchIndex: 0 },
      { label: 'Kyoto & Osaka (Japan)', zhLabel: '日本京都季之美・六', coords: [135.75, 35.0], branchIndex: 1 },
      { label: 'Hong Kong & Singapore', zhLabel: '香港白蘭樹下・新加坡', coords: [114.17, 22.3], branchIndex: 1 },
      { label: 'Poland & Norway (Vodka/Aquavit)', zhLabel: '波蘭伏特加・挪威阿夸維特', coords: [15.5, 56.5], branchIndex: 2 },
      { label: 'Marseille / Greece / Turkey', zhLabel: '地中海茴香烈酒帶', coords: [23.5, 39.2], branchIndex: 2 },
    ],
  },
  'fortified-iberian-islands': {
    center: [-6.5, 38.5],
    scale: 880,
    caption: 'Douro Valley, Jerez, Madeira Island & Marsala — Fortified Century Belt',
    pins: [
      { label: 'Douro & Porto (Portugal)', zhLabel: '葡萄牙波特酒', coords: [-8.1, 41.15], branchIndex: 0 },
      { label: 'Jerez de la Frontera (Spain)', zhLabel: '西班牙赫雷斯雪莉', coords: [-6.13, 36.68], branchIndex: 1 },
      { label: 'Madeira Island (Atlantic)', zhLabel: '馬德拉島', coords: [-16.92, 32.65], branchIndex: 2 },
      { label: 'Marsala (Sicily, Italy)', zhLabel: '西西里瑪薩拉', coords: [12.43, 37.80], branchIndex: 2 },
    ],
  },
};
