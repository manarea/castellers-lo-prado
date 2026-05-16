import { useEffect, useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoInterpolate, geoGraticule10 } from 'd3-geo';
import * as topojson from 'topojson-client';
import { fmt } from '../lib/format';
import type { Strings } from '../lib/i18n';

const SCL: [number, number] = [-70.6483, -33.4569];
const TGN: [number, number] = [1.2467, 41.1189];
const MAP_W = 1200;
const MAP_H = 600;
const KM_TOTAL = 11600;

interface WorldData {
  land: any;
  countries: any;
}

function useWorldAtlas(): WorldData | null {
  const [data, setData] = useState<WorldData | null>(null);
  useEffect(() => {
    let cancel = false;
    fetch('https://unpkg.com/world-atlas@2/countries-110m.json')
      .then((r) => r.json())
      .then((world: any) => {
        if (cancel) return;
        const land = topojson.feature(world, world.objects.land);
        const countries = topojson.feature(world, world.objects.countries);
        setData({ land, countries });
      })
      .catch(() => {
        /* silent */
      });
    return () => {
      cancel = true;
    };
  }, []);
  return data;
}

interface Props {
  progress: number;
  recaudado: number;
  meta: number;
  L: Strings;
  variant?: 'side' | 'wide' | 'bg';
}

export function FlightMap({ progress, recaudado, meta, L, variant = 'wide' }: Props) {
  const t = Math.max(0, Math.min(1, progress));
  const world = useWorldAtlas();

  const projection = useMemo(() => {
    return geoNaturalEarth1().scale(220).translate([MAP_W / 2, MAP_H / 2 + 20]);
  }, []);

  const pathGen = useMemo(() => geoPath(projection), [projection]);
  const sclPx = projection(SCL)!;
  const tgnPx = projection(TGN)!;

  const { fullPath, traveled, planePos, angle, checkpoints } = useMemo(() => {
    const interp = geoInterpolate(SCL, TGN);
    const N = 80;
    const fullArcPts: Array<[number, number]> = [];
    for (let i = 0; i <= N; i += 1) {
      const pt = projection(interp(i / N));
      if (pt) fullArcPts.push(pt as [number, number]);
    }
    const traveledCount = Math.floor(N * t);
    const fullPathStr = fullArcPts
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
      .join(' ');
    const traveledStr = fullArcPts
      .slice(0, traveledCount + 1)
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
      .join(' ');
    const planePos = projection(interp(t))!;
    const ahead = projection(interp(Math.min(1, t + 0.005)))!;
    const ang = (Math.atan2(ahead[1] - planePos[1], ahead[0] - planePos[0]) * 180) / Math.PI;
    const cps = [0.25, 0.5, 0.75].map((tt) => ({
      t: tt,
      p: projection(interp(tt))! as [number, number],
    }));
    return {
      fullPath: fullPathStr,
      traveled: traveledStr,
      planePos: planePos as [number, number],
      angle: ang,
      checkpoints: cps,
    };
  }, [projection, t]);

  const graticule = useMemo(() => geoGraticule10(), []);
  const kmLeft = Math.round((1 - t) * KM_TOTAL);

  const rounded =
    variant === 'bg' ? 'rounded-none h-full w-full' : variant === 'wide' ? 'rounded-3xl' : 'rounded-[22px]';

  return (
    <div
      className={`relative overflow-hidden bg-verd-fons flight-shadow ${rounded}`}
    >
      <svg
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        preserveAspectRatio={variant === 'bg' ? 'xMidYMid slice' : 'xMidYMid meet'}
        role="img"
        aria-label="Mapa del vol Santiago de Chile cap a Tarragona"
        className="block w-full h-auto"
      >
        <defs>
          <linearGradient id="fmBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a332c" />
            <stop offset="55%" stopColor="#284c42" />
            <stop offset="100%" stopColor="#15282b" />
          </linearGradient>
          <radialGradient id="fmHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5DA69E" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#5DA69E" stopOpacity="0" />
          </radialGradient>
          <pattern id="fmDots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.6" fill="#f4ede0" opacity="0.12" />
          </pattern>
          <filter id="planeShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="0" dy="2" result="off" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.6" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width={MAP_W} height={MAP_H} fill="url(#fmBg)" />
        <rect width={MAP_W} height={MAP_H} fill="url(#fmDots)" />
        <ellipse cx={MAP_W / 2} cy={MAP_H / 2} rx={MAP_W * 0.45} ry={MAP_H * 0.55} fill="url(#fmHalo)" />

        <path d={pathGen(graticule) || ''} fill="none" stroke="#f4ede0" strokeOpacity="0.07" strokeWidth="0.6" />

        {world && (
          <>
            <path d={pathGen(world.land) || ''} fill="#5DA684" fillOpacity="0.92" stroke="#284c42" strokeWidth="0.6" />
            <path d={pathGen(world.countries) || ''} fill="none" stroke="#1a332c" strokeOpacity="0.45" strokeWidth="0.5" />
          </>
        )}

        <path d={fullPath} fill="none" stroke="#f4ede0" strokeOpacity="0.32" strokeWidth="1.6" strokeDasharray="3 6" strokeLinecap="round" />
        <path d={traveled} fill="none" stroke="#f4ede0" strokeWidth="2.4" strokeLinecap="round" />

        {checkpoints.map((cp, i) => (
          <circle
            key={i}
            cx={cp.p[0]}
            cy={cp.p[1]}
            r="3.5"
            fill={t > cp.t ? '#f4ede0' : 'transparent'}
            stroke="#f4ede0"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        ))}

        {/* origen Santiago */}
        <g>
          <circle cx={sclPx[0]} cy={sclPx[1]} r="11" fill="#5DA66C" opacity="0.3" />
          <circle cx={sclPx[0]} cy={sclPx[1]} r="6" fill="#5DA66C" />
          <circle cx={sclPx[0]} cy={sclPx[1]} r="2.4" fill="#f4ede0" />
          <text
            x={sclPx[0]}
            y={sclPx[1] + 28}
            fill="#f4ede0"
            fontSize="18"
            fontFamily="'Space Grotesk',sans-serif"
            fontWeight="600"
            textAnchor="middle"
          >
            Santiago de Chile
          </text>
          <text
            x={sclPx[0]}
            y={sclPx[1] + 46}
            fill="#f4ede0"
            opacity="0.6"
            fontSize="11"
            fontFamily="'Space Grotesk',sans-serif"
            letterSpacing="0.18em"
            textAnchor="middle"
          >
            LO PRADO · 33°27′S
          </text>
        </g>

        {/* destí Tarragona */}
        <g>
          <circle cx={tgnPx[0]} cy={tgnPx[1]} r="16" fill="#f4ede0" opacity="0.18">
            <animate attributeName="r" values="14;24;14" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0;0.3" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <circle cx={tgnPx[0]} cy={tgnPx[1]} r="8" fill="#f4ede0" />
          <circle cx={tgnPx[0]} cy={tgnPx[1]} r="3" fill="#1a332c" />
          <text
            x={tgnPx[0]}
            y={tgnPx[1] - 18}
            fill="#f4ede0"
            fontSize="22"
            fontFamily="'Instrument Serif',serif"
            fontStyle="italic"
            textAnchor="middle"
          >
            Tarragona
          </text>
          <text
            x={tgnPx[0]}
            y={tgnPx[1] - 36}
            fill="#f4ede0"
            opacity="0.6"
            fontSize="11"
            fontFamily="'Space Grotesk',sans-serif"
            letterSpacing="0.18em"
            textAnchor="middle"
          >
            CATALUNYA · 41°07′N
          </text>
        </g>

        {/* avió */}
        <g transform={`translate(${planePos[0]},${planePos[1]}) rotate(${angle})`} filter="url(#planeShadow)">
          <circle r="28" fill="#f4ede0" opacity="0.18" />
          <circle r="22" fill="#f4ede0" />
          <g stroke="#1a332c" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" fill="#f4ede0">
            <path d="M -16 0 C -16 -1.4 -14 -2 -10 -2.1 L 6 -2.2 L 16 -1.4 C 18 -1 18.5 0 18.5 0 C 18.5 0 18 1 16 1.4 L 6 2.2 L -10 2.1 C -14 2 -16 1.4 -16 0 Z" />
            <path d="M 2 -2 L -10 -10 L -6 -10.5 L 7 -2 Z" />
            <path d="M 2 2 L -10 10 L -6 10.5 L 7 2 Z" />
            <path d="M -13 -1.6 L -17 -5 L -14.5 -5.4 L -10.5 -1.6 Z" />
            <path d="M -13 1.6 L -17 5 L -14.5 5.4 L -10.5 1.6 Z" />
          </g>
        </g>

        {/* etiqueta de progrés sobre l'avió */}
        <g transform={`translate(${planePos[0]},${planePos[1] - 32})`}>
          <rect x="-62" y="-14" width="124" height="20" rx="10" fill="#1a332c" stroke="#f4ede0" strokeOpacity="0.4" strokeWidth="1" />
          <text
            textAnchor="middle"
            y="1"
            fill="#f4ede0"
            fontSize="11"
            fontFamily="'Space Grotesk',sans-serif"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            {L.flight.kmLeft((t * 100).toFixed(0), kmLeft)}
          </text>
        </g>
      </svg>

      {variant !== 'bg' && (
        <div className="absolute left-[18px] bottom-[18px] flex bg-[#1a332ce6] backdrop-blur-md rounded-[14px] border border-crema/20 overflow-hidden">
          <div className="px-[22px] py-3 flex flex-col gap-0.5 border-r border-crema/10">
            <span className="text-[10px] tracking-[0.16em] uppercase text-crema/55">{L.flight.recaptat}</span>
            <span className="font-serif text-[22px] text-crema tabular-nums">{fmt(recaudado, L)}</span>
          </div>
          <div className="px-[22px] py-3 flex flex-col gap-0.5 border-r border-crema/10">
            <span className="text-[10px] tracking-[0.16em] uppercase text-crema/55">{L.flight.meta}</span>
            <span className="font-serif text-[22px] text-crema tabular-nums">{fmt(meta, L)}</span>
          </div>
          <div className="px-[22px] py-3 flex flex-col gap-0.5">
            <span className="text-[10px] tracking-[0.16em] uppercase text-crema/55">{L.flight.falta}</span>
            <span className="font-serif text-[22px] text-crema tabular-nums">{fmt(Math.max(0, meta - recaudado), L)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
