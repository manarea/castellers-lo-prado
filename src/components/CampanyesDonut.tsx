import { useState } from 'react';
import { fmtShort } from '../lib/format';
import type { Strings } from '../lib/i18n';
import type { Campanya } from '../lib/data';

function describeArc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const toXY = (a: number) => ({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  const p0 = toXY(a0);
  const p1 = toXY(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p0.x},${p0.y} A${r},${r} 0 ${large} 1 ${p1.x},${p1.y}`;
}

interface Props {
  campanyes: Campanya[];
  meta: number;
  L: Strings;
}

export function CampanyesDonut({ campanyes, meta, L }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const R_OUT = 150,
    R_IN = 100,
    CX = 180,
    CY = 180;
  const CIRC = 2 * Math.PI;
  const total = campanyes.reduce((s, c) => s + c.monto, 0);

  let acc = -Math.PI / 2;
  const slices = campanyes.map((c) => {
    const frac = c.monto / meta;
    const a0 = acc;
    const a1 = acc + frac * CIRC;
    acc = a1;
    return { ...c, nom: L.camp[c.id], a0, a1, frac };
  });
  const restFrac = Math.max(0, (meta - total) / meta);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 items-center max-w-[1480px] mx-auto mb-20">
      <div className="max-w-[380px] mx-auto lg:mx-0">
        <svg viewBox="0 0 360 360" className="w-full h-auto">
          <circle cx={CX} cy={CY} r={(R_OUT + R_IN) / 2} fill="none" stroke="#e8dfce" strokeWidth={R_OUT - R_IN} />
          {slices.map((s, i) => {
            const active = hover === null || hover === i;
            return (
              <path
                key={s.id}
                d={describeArc(CX, CY, (R_OUT + R_IN) / 2, s.a0, s.a1)}
                fill="none"
                stroke={s.color}
                strokeWidth={R_OUT - R_IN}
                opacity={active ? 1 : 0.35}
                style={{ transition: 'opacity .2s' }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
            );
          })}
          <line x1={CX} y1={CY - R_OUT - 6} x2={CX} y2={CY - R_OUT + 6} stroke="#1a332c" strokeWidth="2" />
          <text x={CX} y={CY - 18} textAnchor="middle" fontFamily="'Space Grotesk',sans-serif" fontSize="13" fill="#1a332c" letterSpacing="0.15em">
            {L.trans.donutLabel}
          </text>
          <text x={CX} y={CY + 14} textAnchor="middle" fontFamily="'Instrument Serif',serif" fontSize="40" fill="#1a332c">
            {fmtShort(hover != null ? slices[hover].monto : total, L)}
          </text>
          <text x={CX} y={CY + 38} textAnchor="middle" fontFamily="'Space Grotesk',sans-serif" fontSize="13" fill="#1a332c" opacity="0.6">
            {hover != null ? slices[hover].nom : L.trans.percentMeta(((total / meta) * 100).toFixed(1))}
          </text>
        </svg>
      </div>

      <ul className="list-none p-0 m-0 flex flex-col border-t border-tinta/10">
        {slices.map((s, i) => (
          <li
            key={s.id}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={`grid grid-cols-[16px_1fr_auto] gap-4 items-center py-[18px] px-1.5 border-b border-tinta/10 transition-colors ${
              hover === i ? 'bg-verd/5' : ''
            }`}
          >
            <span className="w-3 h-3 rounded block" style={{ background: s.color }} />
            <div>
              <div className="font-semibold text-[15px] text-verd-dark">{s.nom}</div>
              <div className="text-xs opacity-60 mt-0.5">{L.trans.percentMeta((s.frac * 100).toFixed(1))}</div>
            </div>
            <div className="font-serif text-2xl text-verd-fons tabular-nums">{fmtShort(s.monto, L)}</div>
          </li>
        ))}
        <li className="grid grid-cols-[16px_1fr_auto] gap-4 items-center py-[18px] px-1.5 border-b border-tinta/10">
          <span className="w-3 h-3 rounded block" style={{ background: 'transparent', border: '1.5px dashed #1a332c' }} />
          <div>
            <div className="font-semibold text-[15px] text-tinta opacity-70">{L.trans.falta}</div>
            <div className="text-xs opacity-60 mt-0.5">{L.trans.percentMeta((restFrac * 100).toFixed(1))}</div>
          </div>
          <div className="font-serif text-2xl text-verd-fons tabular-nums">{fmtShort(Math.max(0, meta - total), L)}</div>
        </li>
      </ul>
    </div>
  );
}
