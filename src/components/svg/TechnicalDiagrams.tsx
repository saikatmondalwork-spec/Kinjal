import { DiagramKind } from '../../types/portfolio';

export function DisciplineDiagram({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case 'polymer-chain':
      return (
        <svg viewBox="0 0 180 64" className="w-full h-16" fill="none">
          <path
            d="M12 36 L34 20 L56 38 L78 20 L100 38 L122 20 L144 38 L168 22"
            stroke="#25D9D0"
            strokeWidth="1.6"
          />
          {[12, 34, 56, 78, 100, 122, 144, 168].map((x, idx) => {
            const y = idx % 2 === 0 ? 37 : 20;
            const sideY = idx % 2 === 0 ? 52 : 7;
            return (
              <g key={x}>
                <line
                  x1={x}
                  y1={y}
                  x2={x}
                  y2={sideY}
                  stroke="#A1ABB4"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
                <circle cx={x} cy={y} r="3.2" fill="#1A2026" stroke="#25D9D0" strokeWidth="1.4" />
                <circle
                  cx={x}
                  cy={sideY}
                  r="2.4"
                  fill={idx % 3 === 0 ? '#FF8C42' : '#25D9D0'}
                />
              </g>
            );
          })}
        </svg>
      );

    case 'extruder-screw':
      return (
        <svg viewBox="0 0 180 64" className="w-full h-16" fill="none">
          <rect x="12" y="18" width="136" height="28" rx="2" stroke="#A1ABB4" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M148 22 L168 29 L168 35 L148 42 Z" stroke="#FF8C42" strokeWidth="1.4" />
          <path d="M22 10 L36 10 L32 18 L26 18 Z" stroke="#25D9D0" strokeWidth="1.2" />
          <path
            d="M16 42 L26 22 L38 42 L50 22 L62 42 L74 22 L86 42 L98 22 L110 42 L122 22 L134 42 L144 24"
            stroke="#25D9D0"
            strokeWidth="1.5"
          />
          <line x1="16" y1="32" x2="144" y2="32" stroke="#A1ABB4" strokeOpacity="0.35" strokeDasharray="3 3" />
        </svg>
      );

    case 'stress-strain':
      return (
        <svg viewBox="0 0 180 64" className="w-full h-16" fill="none">
          <line x1="20" y1="54" x2="168" y2="54" stroke="#A1ABB4" strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="20" y1="8" x2="20" y2="54" stroke="#A1ABB4" strokeOpacity="0.5" strokeWidth="1.2" />
          <path
            d="M20 54 C30 34, 42 16, 56 16 C68 16, 76 26, 98 25 C124 24, 140 18, 158 14"
            stroke="#25D9D0"
            strokeWidth="1.8"
          />
          <path
            d="M20 54 L48 16 L60 22"
            stroke="#FF8C42"
            strokeOpacity="0.85"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <circle cx="56" cy="16" r="2.8" fill="#FF8C42" />
          <circle cx="158" cy="14" r="2.8" fill="#25D9D0" />
        </svg>
      );

    case 'circular-loop':
      return (
        <svg viewBox="0 0 180 64" className="w-full h-16" fill="none">
          <circle cx="90" cy="32" r="22" stroke="#25D9D0" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 3" />
          <path
            d="M90 10 A22 22 0 0 1 112 32"
            stroke="#25D9D0"
            strokeWidth="1.8"
          />
          <path
            d="M112 32 A22 22 0 0 1 90 54"
            stroke="#FF8C42"
            strokeWidth="1.8"
          />
          <path
            d="M90 54 A22 22 0 0 1 68 32"
            stroke="#25D9D0"
            strokeWidth="1.8"
          />
          <path
            d="M68 32 A22 22 0 0 1 90 10"
            stroke="#F2F4F5"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <circle cx="90" cy="10" r="2.6" fill="#25D9D0" />
          <circle cx="112" cy="32" r="2.6" fill="#FF8C42" />
          <circle cx="90" cy="54" r="2.6" fill="#25D9D0" />
          <circle cx="68" cy="32" r="2.6" fill="#F2F4F5" />
        </svg>
      );

    case 'mold-cavity':
      return (
        <svg viewBox="0 0 180 64" className="w-full h-16" fill="none">
          <rect x="26" y="10" width="54" height="44" stroke="#A1ABB4" strokeOpacity="0.6" strokeWidth="1.3" />
          <rect x="100" y="10" width="54" height="44" stroke="#A1ABB4" strokeOpacity="0.6" strokeWidth="1.3" />
          <path
            d="M72 20 L80 20 L80 44 L72 44 M108 20 L100 20 L100 44 L108 44"
            stroke="#25D9D0"
            strokeWidth="1.6"
          />
          <line x1="90" y1="6" x2="90" y2="58" stroke="#FF8C42" strokeOpacity="0.7" strokeDasharray="3 3" strokeWidth="1.2" />
          <circle cx="44" cy="22" r="3" stroke="#25D9D0" strokeWidth="1.2" />
          <circle cx="44" cy="42" r="3" stroke="#25D9D0" strokeWidth="1.2" />
          <circle cx="136" cy="22" r="3" stroke="#25D9D0" strokeWidth="1.2" />
          <circle cx="136" cy="42" r="3" stroke="#25D9D0" strokeWidth="1.2" />
        </svg>
      );

    case 'composite-lamina':
      return (
        <svg viewBox="0 0 180 64" className="w-full h-16" fill="none">
          <polygon points="34,20 146,20 132,30 20,30" stroke="#25D9D0" strokeWidth="1.4" fill="#25D9D0" fillOpacity="0.06" />
          <polygon points="34,32 146,32 132,42 20,42" stroke="#FF8C42" strokeWidth="1.4" fill="#FF8C42" fillOpacity="0.06" />
          <polygon points="34,44 146,44 132,54 20,54" stroke="#A1ABB4" strokeOpacity="0.75" strokeWidth="1.2" />
          <line x1="48" y1="22" x2="120" y2="28" stroke="#25D9D0" strokeOpacity="0.5" strokeWidth="1" />
          <line x1="40" y1="36" x2="132" y2="36" stroke="#FF8C42" strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      );
  }
}

export function AcademicBlueprintGraphic() {
  return (
    <div className="w-full h-full bg-[#13181F] eng-grid-fine flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <svg viewBox="0 0 360 220" className="w-full max-w-[320px] h-auto" fill="none">
        {/* Outer CAD drawing frame */}
        <rect x="14" y="14" width="332" height="192" stroke="#25D9D0" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="14" y1="176" x2="346" y2="176" stroke="#25D9D0" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="220" y1="176" x2="220" y2="206" stroke="#25D9D0" strokeOpacity="0.25" strokeWidth="1" />

        {/* Dog-bone ASTM D638 orthographic profile */}
        <path
          d="M66 64 L112 64 L132 82 L228 82 L248 64 L294 64 L294 128 L248 128 L228 110 L132 110 L112 128 L66 128 Z"
          stroke="#F2F4F5"
          strokeWidth="1.6"
          fill="#25D9D0"
          fillOpacity="0.06"
        />

        {/* Centerline & dimension lines */}
        <line x1="44" y1="96" x2="316" y2="96" stroke="#FF8C42" strokeWidth="1" strokeDasharray="6 4" />
        <line x1="132" y1="42" x2="132" y2="82" stroke="#25D9D0" strokeOpacity="0.45" strokeWidth="0.9" />
        <line x1="228" y1="42" x2="228" y2="82" stroke="#25D9D0" strokeOpacity="0.45" strokeWidth="0.9" />
        <line x1="132" y1="48" x2="228" y2="48" stroke="#25D9D0" strokeWidth="1" />
        <circle cx="132" cy="48" r="2" fill="#25D9D0" />
        <circle cx="228" cy="48" r="2" fill="#25D9D0" />

        {/* Gauge marks */}
        <line x1="155" y1="82" x2="155" y2="110" stroke="#FF8C42" strokeWidth="1" strokeOpacity="0.8" />
        <line x1="205" y1="82" x2="205" y2="110" stroke="#FF8C42" strokeWidth="1" strokeOpacity="0.8" />

        <text x="150" y="42" fill="#25D9D0" fontSize="9" fontFamily="JetBrains Mono, monospace">
          GAUGE L0 · CAD SPEC
        </text>
        <text x="26" y="195" fill="#A1ABB4" fontSize="9" fontFamily="JetBrains Mono, monospace">
          ACADEMIC PROJECT TEMPLATE
        </text>
        <text x="232" y="195" fill="#FF8C42" fontSize="9" fontFamily="JetBrains Mono, monospace">
          SCALE 1:1
        </text>
      </svg>
    </div>
  );
}
