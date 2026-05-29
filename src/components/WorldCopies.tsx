"use client";

import { useState } from "react";
import { useLang, T, t } from "./lang";
import { rediscovery } from "./content";

// [lon, lat] for each surviving copy, indexed to rediscovery.copies order.
const COORDS: [number, number][] = [
  [11.6, 48.1], // Munich
  [10.5, 52.2], // Wolfenbüttel 1
  [10.9, 52.4], // Wolfenbüttel 2 (offset)
  [13.4, 52.5], // Berlin
  [-1.3, 51.8], // Oxford
  [-0.1, 51.5], // British Library
  [0.1, 52.2], // Cambridge
  [-0.35, 51.3], // Muban (offset London)
  [2.3, 48.9], // Paris
  [4.5, 52.2], // Leiden
  [12.5, 41.9], // Vatican
  [18.1, 59.3], // Stockholm
  [-71.1, 42.4], // Boston
  [-86.5, 39.2], // Indiana
  [-76.5, 42.4], // Cornell
  [139.7, 35.7], // Tokyo
  [30.3, 59.9], // St Petersburg
  [-4.3, 55.9], // Glasgow
];

const BEIJING: [number, number] = [116.4, 39.9];

const px = (lon: number) => lon + 180; // viewBox x in [0,360]
const py = (lat: number) => 90 - lat; // viewBox y in [0,180]

export default function WorldCopies() {
  const { lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="panel rounded-xl p-4 sm:p-6">
        <svg viewBox="0 30 360 120" className="w-full" role="img" aria-label="World map of surviving copies">
          {/* graticule */}
          {[-120, -60, 0, 60, 120].map((lon) => (
            <line key={lon} x1={px(lon)} y1={30} x2={px(lon)} y2={150} stroke="#c9a227" strokeOpacity="0.08" strokeWidth="0.3" />
          ))}
          {[60, 30, 0, -30].map((lat) => (
            <line key={lat} x1={0} y1={py(lat)} x2={360} y2={py(lat)} stroke="#c9a227" strokeOpacity="0.08" strokeWidth="0.3" />
          ))}

          {/* rough continent silhouettes (stylized) */}
          <g fill="#4f9c87" fillOpacity="0.10" stroke="#4f9c87" strokeOpacity="0.22" strokeWidth="0.4">
            {/* N. America */}
            <path d="M70 50 q20 -8 40 0 q15 8 8 26 q-6 16 -26 22 q-10 16 -22 8 q-8 -10 -2 -22 q-14 -10 -10 -28 q4 -8 4 -6 z" />
            {/* S. America */}
            <path d="M108 110 q12 -6 16 8 q4 18 -6 30 q-10 10 -14 -4 q-6 -18 4 -34 z" />
            {/* Europe + Africa */}
            <path d="M170 52 q14 -6 26 2 q10 -2 12 8 q-2 10 -10 12 q4 18 -2 38 q-8 20 -18 8 q-8 -16 -2 -34 q-12 -4 -12 -18 q-4 -10 6 -16 z" />
            {/* Asia */}
            <path d="M210 48 q40 -10 80 2 q20 6 24 22 q-8 14 -34 14 q-30 4 -56 -6 q-18 -6 -22 -20 q-2 -8 8 -12 z" />
            {/* Australia */}
            <path d="M300 116 q16 -6 24 4 q4 10 -8 16 q-16 4 -22 -8 q-2 -8 6 -12 z" />
          </g>

          {/* Beijing — the empty one */}
          <g>
            <circle cx={px(BEIJING[0])} cy={py(BEIJING[1])} r="3.4" fill="none" stroke="#c8362b" strokeWidth="0.8" strokeDasharray="1.4 1.4" />
            <text x={px(BEIJING[0])} y={py(BEIJING[1]) - 5} fontSize="4.2" fill="#e8807a" textAnchor="middle" fontFamily="JetBrains Mono">0</text>
          </g>

          {/* the 18 copies */}
          {COORDS.map(([lon, lat], i) => (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
              <circle cx={px(lon)} cy={py(lat)} r={hover === i ? 3 : 1.8} fill="#f3dd95" stroke="#c8362b" strokeWidth="0.5" />
              <circle cx={px(lon)} cy={py(lat)} r="3.4" fill="#c9a227" fillOpacity={hover === i ? 0.35 : 0.12} />
            </g>
          ))}
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gold-500/10 pt-3 text-[0.7rem]">
          <span className="font-mono text-paper-500">
            {hover !== null ? (
              <span className="text-gold-300">
                {t(rediscovery.copies[hover].lib, lang)} · {t(rediscovery.copies[hover].city, lang)}
              </span>
            ) : (
              <T v={{ en: "Hover a marker", zh: "悬停查看" }} />
            )}
          </span>
          <span className="flex items-center gap-3 text-paper-500">
            <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-full bg-gold-300" /> <T v={{ en: "surviving copy", zh: "存世" }} /></span>
            <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-full border border-lacquer-300" /> <T v={{ en: "Beijing — none", zh: "北京 · 无" }} /></span>
          </span>
        </div>
      </div>

      {/* the list */}
      <div>
        <span className="label-mono">{t(rediscovery.copiesLabel, lang)}</span>
        <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {rediscovery.copies.map((c, i) => (
            <li
              key={i}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className={`flex items-baseline gap-2 border-b border-gold-500/8 py-1 text-[0.82rem] transition ${
                hover === i ? "text-gold-200" : "text-paper-300"
              }`}
            >
              <span className="font-mono text-[0.6rem] text-lacquer-300">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">
                <T v={c.lib} />
                <span className="text-paper-500"> · <T v={c.city} /></span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
