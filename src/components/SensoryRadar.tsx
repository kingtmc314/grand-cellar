import React from 'react';
import type { SensoryProfile } from '../types/alcohol';

export interface RadarSeries {
  label: string;
  profile: SensoryProfile;
  stroke: string;
  fill: string;
}

interface SensoryRadarProps {
  series: RadarSeries[];
  size?: number;
  dark?: boolean;
}

export const SENSORY_AXES: {
  key: keyof SensoryProfile;
  label: string;
  zh: string;
}[] = [
  { key: 'sweetness', label: 'Sweet', zh: '甜度' },
  { key: 'fruitFloral', label: 'Fruit / Floral', zh: '果花香' },
  { key: 'acidity', label: 'Crisp / Acid', zh: '酸度清爽' },
  { key: 'spice', label: 'Spice / Herb', zh: '辛香草本' },
  { key: 'bitterness', label: 'Bitter / Mineral', zh: '苦韻礦物' },
  { key: 'smoke', label: 'Smoke / Peat', zh: '煙燻泥煤' },
  { key: 'oakTannin', label: 'Oak / Tannin', zh: '木桶單寧' },
  { key: 'body', label: 'Body / Rich', zh: '酒體醇厚' },
];

export const SensoryRadar: React.FC<SensoryRadarProps> = ({
  series,
  size = 320,
  dark = false,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.34;
  const levels = [25, 50, 75, 100];
  const angleStep = (Math.PI * 2) / SENSORY_AXES.length;

  const getPoint = (index: number, value: number) => {
    const angle = index * angleStep - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const gridStroke = dark ? 'rgba(255,255,255,0.12)' : 'rgba(26,22,19,0.12)';
  const axisStroke = dark ? 'rgba(255,255,255,0.16)' : 'rgba(26,22,19,0.15)';
  const textFill = dark ? '#E8DFD1' : '#2C2621';
  const subTextFill = dark ? '#A4998A' : '#756A5D';

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="max-w-full overflow-visible"
        role="img"
        aria-label="8-axis sensory flavor radar chart"
      >
        {/* Concentric octagons */}
        {levels.map((level) => {
          const pts = SENSORY_AXES.map((_, i) => {
            const p = getPoint(i, level);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={level}
              points={pts}
              fill="none"
              stroke={gridStroke}
              strokeWidth={level === 100 ? 1.2 : 0.8}
              strokeDasharray={level === 50 ? '3 3' : undefined}
            />
          );
        })}

        {/* Radial spokes */}
        {SENSORY_AXES.map((axis, i) => {
          const outer = getPoint(i, 100);
          const labelPt = getPoint(i, 124);
          const textAnchor =
            Math.abs(labelPt.x - cx) < 8
              ? 'middle'
              : labelPt.x > cx
                ? 'start'
                : 'end';
          return (
            <g key={axis.key}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke={axisStroke}
                strokeWidth={0.9}
              />
              <text
                x={labelPt.x}
                y={labelPt.y - 3}
                textAnchor={textAnchor}
                fill={textFill}
                fontSize={10.5}
                fontWeight={500}
                className="font-sans"
              >
                {axis.label}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 10}
                textAnchor={textAnchor}
                fill={subTextFill}
                fontSize={9.5}
                className="font-tc"
              >
                {axis.zh}
              </text>
            </g>
          );
        })}

        {/* Data polygons */}
        {series.map((s) => {
          const pts = SENSORY_AXES.map((axis, i) => {
            const p = getPoint(i, s.profile[axis.key]);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <g key={s.label}>
              <polygon
                points={pts}
                fill={s.fill}
                stroke={s.stroke}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              {SENSORY_AXES.map((axis, i) => {
                const p = getPoint(i, s.profile[axis.key]);
                return (
                  <circle
                    key={`${s.label}-${axis.key}`}
                    cx={p.x}
                    cy={p.y}
                    r={3.2}
                    fill={s.stroke}
                    stroke={dark ? '#151210' : '#FAF8F4'}
                    strokeWidth={1.2}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      {series.length > 1 && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs">
          {series.map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: s.stroke }}
              />
              <span className={dark ? 'text-[#E8DFD1]' : 'text-[#2C2621]'}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
