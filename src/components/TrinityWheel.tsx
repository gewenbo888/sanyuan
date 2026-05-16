"use client";

import { useLang } from "@/lib/lang";

export default function TrinityWheel({ size = 360 }: { size?: number }) {
  const { t } = useLang();
  const r = size / 2 - 28;
  const cx = size / 2;
  const cy = size / 2;

  // Three sector positions: top (zhen), bottom-left (shan), bottom-right (mei)
  const arms = [
    { axis: "zhen", color: "#22d3ee", glyph: "真", name: { en: "Truth",    zh: "真" }, angle: -90 },
    { axis: "shan", color: "#f5b942", glyph: "善", name: { en: "Goodness", zh: "善" }, angle: 30 },
    { axis: "mei",  color: "#f472b6", glyph: "美", name: { en: "Beauty",   zh: "美" }, angle: 150 },
  ] as const;

  function polar(angleDeg: number, radius: number) {
    const a = ((angleDeg) * Math.PI) / 180;
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)] as const;
  }

  return (
    <div className="relative inline-block">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        {/* Connecting triangle */}
        <polygon
          points={arms.map((a) => polar(a.angle, r).join(",")).join(" ")}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        {/* Center mark */}
        <circle cx={cx} cy={cy} r="4" fill="rgba(255,255,255,0.4)" />
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.4)" className="font-mono">
          {t({ en: "ALL", zh: "全" })}
        </text>

        {arms.map((arm) => {
          const [x, y] = polar(arm.angle, r);
          return (
            <g key={arm.axis}>
              {/* Spoke */}
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={arm.color} strokeOpacity="0.35" strokeWidth="1" />
              {/* Aura */}
              <circle cx={x} cy={y} r="36" fill={arm.color} fillOpacity="0.10" className="pulse-soft" />
              <circle cx={x} cy={y} r="22" fill={arm.color} fillOpacity="0.22" />
              {/* Glyph */}
              <text
                x={x}
                y={y + 9}
                textAnchor="middle"
                fontSize="28"
                fill="#06050d"
                className="font-han"
                style={{ fontWeight: 600 }}
              >
                {arm.glyph}
              </text>
              {/* Label outside */}
              <text
                x={polar(arm.angle, r + 50)[0]}
                y={polar(arm.angle, r + 50)[1] + 4}
                textAnchor="middle"
                fontSize="11"
                fill={arm.color}
                className="font-mono uppercase tracking-widest"
              >
                {t(arm.name)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
