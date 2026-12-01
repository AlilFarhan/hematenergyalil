import type { GreenProduct } from '../data/campaignData';

export function EcoVoltLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#065F46" />
      <path
        d="M21.5 7.5L11.5 19.5H18.5L15 28.5L25.5 16H18.5L21.5 7.5Z"
        fill="#84CC16"
        stroke="#ECFCCB"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroEcoHomeVisual() {
  return (
    <svg
      viewBox="0 0 560 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Ilustrasi arsitektur rumah hemat energi dengan panel surya atap, lampu LED, dan sistem AC 25 derajat"
    >
      <defs>
        <linearGradient id="skyWash" x1="0" y1="0" x2="560" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="55%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#FEFCE8" />
        </linearGradient>
        <linearGradient id="solarPanelGrad" x1="165" y1="92" x2="345" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="sunGlow" x1="468" y1="30" x2="468" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>

      {/* Canvas backdrop */}
      <rect x="0" y="0" width="560" height="360" rx="16" fill="url(#skyWash)" />

      {/* Subtle architectural grid */}
      <g stroke="#CBD5E1" strokeOpacity="0.35" strokeWidth="1">
        <line x1="0" y1="296" x2="560" y2="296" />
        <line x1="60" y1="0" x2="60" y2="360" strokeDasharray="3 6" />
        <line x1="500" y1="0" x2="500" y2="360" strokeDasharray="3 6" />
      </g>

      {/* Sun & clean geometric rays */}
      <circle cx="468" cy="72" r="34" fill="#FEF3C7" />
      <circle cx="468" cy="72" r="22" fill="url(#sunGlow)" />
      <g stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
        <line x1="468" y1="26" x2="468" y2="36" />
        <line x1="468" y1="108" x2="468" y2="118" />
        <line x1="422" y1="72" x2="432" y2="72" />
        <line x1="504" y1="72" x2="514" y2="72" />
        <line x1="436" y1="40" x2="443" y2="47" />
        <line x1="493" y1="97" x2="500" y2="104" />
        <line x1="500" y1="40" x2="493" y2="47" />
        <line x1="443" y1="97" x2="436" y2="104" />
      </g>

      {/* Solar irradiance flow dashed arcs from sun to panel */}
      <path
        d="M430 84C392 92 364 102 336 116"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M435 102C402 114 374 124 348 138"
        stroke="#84CC16"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />

      {/* Landscape trees (minimal tropical silhouette) */}
      <g>
        <rect x="64" y="252" width="7" height="44" rx="3" fill="#475569" />
        <circle cx="67" cy="238" r="24" fill="#10B981" fillOpacity="0.22" />
        <circle cx="67" cy="242" r="16" fill="#059669" fillOpacity="0.35" />

        <rect x="488" y="246" width="8" height="50" rx="3" fill="#475569" />
        <circle cx="492" cy="226" r="28" fill="#10B981" fillOpacity="0.2" />
        <circle cx="492" cy="232" r="18" fill="#047857" fillOpacity="0.35" />
      </g>

      {/* Modern tropical eco-house structure */}
      {/* Main building body */}
      <rect x="122" y="168" width="296" height="128" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      {/* Secondary right wing */}
      <rect x="314" y="196" width="104" height="100" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />

      {/* Sloped tropical roof */}
      <path
        d="M104 172L272 86L438 172H104Z"
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Rooftop Solar Panel Array mounted on slope */}
      <path
        d="M210 120L326 120L364 162L182 162L210 120Z"
        fill="url(#solarPanelGrad)"
        stroke="#064E3B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Solar cell grid lines */}
      <g stroke="#34D399" strokeOpacity="0.6" strokeWidth="1.2">
        <line x1="196" y1="141" x2="345" y2="141" />
        <line x1="236" y1="120" x2="220" y2="162" />
        <line x1="268" y1="120" x2="262" y2="162" />
        <line x1="298" y1="120" x2="306" y2="162" />
      </g>

      {/* Living room glass windows (natural daylighting) */}
      <rect x="148" y="200" width="66" height="62" rx="4" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" />
      <line x1="181" y1="200" x2="181" y2="262" stroke="#047857" strokeWidth="1.5" />
      <line x1="148" y1="231" x2="214" y2="231" stroke="#047857" strokeWidth="1.5" />

      {/* Warm LED interior ceiling glow */}
      <circle cx="264" cy="210" r="10" fill="#FEF3C7" />
      <circle cx="264" cy="210" r="5" fill="#F59E0B" />
      <path d="M254 218L244 246H284L274 218H254Z" fill="#FDE68A" fillOpacity="0.35" />

      {/* Front entrance door */}
      <rect x="242" y="232" width="44" height="64" rx="3" fill="#065F46" />
      <circle cx="277" cy="266" r="3" fill="#84CC16" />

      {/* Smart Inverter & Home Battery Box on right wing */}
      <rect x="336" y="216" width="60" height="58" rx="6" fill="#0F172A" />
      <rect x="345" y="226" width="42" height="14" rx="2" fill="#065F46" />
      <text x="366" y="236" textAnchor="middle" fill="#ECFCCB" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        2.4 kW
      </text>
      {/* Battery charge bars */}
      <rect x="346" y="248" width="8" height="16" rx="1.5" fill="#84CC16" />
      <rect x="357" y="248" width="8" height="16" rx="1.5" fill="#84CC16" />
      <rect x="368" y="248" width="8" height="16" rx="1.5" fill="#84CC16" />
      <rect x="379" y="248" width="8" height="16" rx="1.5" fill="#334155" />

      {/* Conduit line from Solar Array to Inverter */}
      <path d="M352 162V216" stroke="#84CC16" strokeWidth="2.5" strokeDasharray="4 3" />

      {/* Clean technical callouts (crisp rectangular architectural tags, no neon slop) */}
      <g>
        <rect x="28" y="42" width="154" height="52" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="42" y="62" fill="#64748B" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Produksi Panel Surya
        </text>
        <text x="42" y="81" fill="#065F46" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          +9,8 kWh / hari
        </text>
      </g>

      <g>
        <rect x="28" y="306" width="178" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="42" y="328" fill="#0F172A" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          AC Mode Eco: <tspan fill="#047857" fontFamily="JetBrains Mono, monospace">25°C</tspan>
        </text>
      </g>

      <g>
        <rect x="342" y="306" width="190" height="36" rx="8" fill="#065F46" />
        <text x="358" y="328" fill="#FFFFFF" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Efisiensi Rumah: <tspan fill="#BEF264" fontFamily="JetBrains Mono, monospace">-38% kWh</tspan>
        </text>
      </g>
    </svg>
  );
}

export function RenewableSystemVisual({ type }: { type: 'solar' | 'wind' }) {
  if (type === 'solar') {
    return (
      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Diagram alur kerja sistem Pembangkit Listrik Tenaga Surya rumah tangga"
      >
        <rect width="460" height="220" rx="12" fill="#F8FAFC" />

        {/* Step 1: Sun + PV Panel */}
        <circle cx="64" cy="48" r="18" fill="#F59E0B" />
        <path d="M84 58L116 74" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="44" y="84" width="96" height="64" rx="6" fill="#065F46" stroke="#064E3B" strokeWidth="2" />
        <g stroke="#34D399" strokeOpacity="0.65" strokeWidth="1.2">
          <line x1="44" y1="106" x2="140" y2="106" />
          <line x1="44" y1="127" x2="140" y2="127" />
          <line x1="76" y1="84" x2="76" y2="148" />
          <line x1="108" y1="84" x2="108" y2="148" />
        </g>
        <text x="92" y="172" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
          1. Panel PV
        </text>
        <text x="92" y="188" textAnchor="middle" fill="#64748B" fontSize="10">
          Arus Searah (DC)
        </text>

        {/* Connector 1 -> 2 */}
        <path d="M144 116H188" stroke="#047857" strokeWidth="2.5" />
        <path d="M182 110L190 116L182 122" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Step 2: Smart Inverter */}
        <rect x="194" y="78" width="84" height="76" rx="8" fill="#0F172A" />
        <rect x="206" y="92" width="60" height="22" rx="3" fill="#065F46" />
        <text x="236" y="106" textAnchor="middle" fill="#BEF264" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          DC → AC
        </text>
        <path d="M214 134C222 124 230 144 238 134C246 124 252 144 258 134" stroke="#84CC16" strokeWidth="2.2" strokeLinecap="round" />
        <text x="236" y="172" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
          2. Inverter Surya
        </text>
        <text x="236" y="188" textAnchor="middle" fill="#64748B" fontSize="10">
          Konversi 220V AC
        </text>

        {/* Connector 2 -> 3 */}
        <path d="M282 116H326" stroke="#047857" strokeWidth="2.5" />
        <path d="M320 110L328 116L320 122" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Step 3: Home & Grid */}
        <path d="M336 106L378 76L420 106V150H336V106Z" fill="#ECFDF5" stroke="#065F46" strokeWidth="2" strokeLinejoin="round" />
        <rect x="366" y="116" width="24" height="34" rx="2" fill="#065F46" />
        <text x="378" y="172" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
          3. Listrik Rumah
        </text>
        <text x="378" y="188" textAnchor="middle" fill="#64748B" fontSize="10">
          Hemat 45–65% PLN
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 460 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram alur kerja sistem Turbin Angin skala rumah tangga"
    >
      <rect width="460" height="220" rx="12" fill="#F8FAFC" />

      {/* Wind flow streaks */}
      <g stroke="#047857" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round">
        <path d="M24 58H62C68 58 72 54 72 49" />
        <path d="M18 82H54" />
        <path d="M28 106H60C66 106 69 110 69 114" />
      </g>

      {/* Step 1: Wind Turbine */}
      <line x1="106" y1="84" x2="106" y2="150" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      <line x1="92" y1="150" x2="120" y2="150" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 84L100 40L111 40L106 84Z" fill="#065F46" />
      <path d="M106 84L142 104L137 113L106 84Z" fill="#047857" />
      <path d="M106 84L70 104L75 113L106 84Z" fill="#059669" />
      <circle cx="106" cy="84" r="6" fill="#84CC16" stroke="#0F172A" strokeWidth="1.5" />
      <text x="106" y="172" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
        1. Turbin Mikro
      </text>
      <text x="106" y="188" textAnchor="middle" fill="#64748B" fontSize="10">
        Energi Kinetik Angin
      </text>

      {/* Connector 1 -> 2 */}
      <path d="M148 116H188" stroke="#047857" strokeWidth="2.5" />
      <path d="M182 110L190 116L182 122" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step 2: Controller + Battery */}
      <rect x="194" y="78" width="84" height="76" rx="8" fill="#0F172A" />
      <rect x="206" y="92" width="60" height="20" rx="3" fill="#065F46" />
      <text x="236" y="105" textAnchor="middle" fill="#BEF264" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        24 JAM
      </text>
      <rect x="210" y="122" width="12" height="20" rx="2" fill="#84CC16" />
      <rect x="226" y="122" width="12" height="20" rx="2" fill="#84CC16" />
      <rect x="242" y="122" width="12" height="20" rx="2" fill="#84CC16" />
      <text x="236" y="172" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
        2. Regulator &amp; Baterai
      </text>
      <text x="236" y="188" textAnchor="middle" fill="#64748B" fontSize="10">
        Stabilisasi Daya
      </text>

      {/* Connector 2 -> 3 */}
      <path d="M282 116H326" stroke="#047857" strokeWidth="2.5" />
      <path d="M320 110L328 116L320 122" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Step 3: Home Load */}
      <path d="M336 106L378 76L420 106V150H336V106Z" fill="#ECFDF5" stroke="#065F46" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="378" cy="112" r="8" fill="#F59E0B" />
      <rect x="366" y="126" width="24" height="24" rx="2" fill="#065F46" />
      <text x="378" y="172" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
        3. Suplai Siang–Malam
      </text>
      <text x="378" y="188" textAnchor="middle" fill="#64748B" fontSize="10">
        Optimal Hibrida
      </text>
    </svg>
  );
}

export function ProductIllustration({
  visualKey,
  className = 'w-full h-44',
}: {
  visualKey: GreenProduct['visualKey'];
  className?: string;
}) {
  switch (visualKey) {
    case 'led-bulb':
      return (
        <svg viewBox="0 0 280 180" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="180" fill="#ECFDF5" />
          <circle cx="140" cy="76" r="52" fill="#FEF3C7" fillOpacity="0.85" />
          {/* Bulb globe */}
          <path
            d="M140 30C114 30 96 49 96 73C96 89 105 102 116 112V124H164V112C175 102 184 89 184 73C184 49 166 30 140 30Z"
            fill="#FFFFFF"
            stroke="#065F46"
            strokeWidth="2.4"
          />
          {/* LED inner filament glow */}
          <path d="M126 74L140 54L154 74" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="54" x2="140" y2="108" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          {/* E27 Base */}
          <rect x="119" y="124" width="42" height="22" rx="4" fill="#334155" />
          <line x1="119" y1="131" x2="161" y2="131" stroke="#94A3B8" strokeWidth="2" />
          <line x1="119" y1="138" x2="161" y2="138" stroke="#94A3B8" strokeWidth="2" />
          <path d="M128 146H152L147 154H133L128 146Z" fill="#0F172A" />
          {/* Wi-Fi arcs */}
          <path d="M196 46C205 53 205 65 196 72" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M204 39C217 50 217 68 204 79" stroke="#84CC16" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'smart-plug':
      return (
        <svg viewBox="0 0 280 180" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="180" fill="#F1F5F9" />
          {/* Outer body */}
          <rect x="78" y="34" width="124" height="114" rx="24" fill="#FFFFFF" stroke="#065F46" strokeWidth="2.4" />
          {/* Socket recessed circle */}
          <circle cx="140" cy="86" r="34" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          {/* Two pin holes */}
          <circle cx="126" cy="86" r="6" fill="#0F172A" />
          <circle cx="154" cy="86" r="6" fill="#0F172A" />
          {/* Grounding clips */}
          <rect x="137" y="52" width="6" height="9" rx="1.5" fill="#94A3B8" />
          <rect x="137" y="111" width="6" height="9" rx="1.5" fill="#94A3B8" />
          {/* Energy monitor mini display */}
          <rect x="108" y="124" width="64" height="16" rx="4" fill="#065F46" />
          <text x="140" y="135" textAnchor="middle" fill="#BEF264" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            0.0 W ECO
          </text>
        </svg>
      );

    case 'solar-kit':
      return (
        <svg viewBox="0 0 280 180" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="180" fill="#FEFCE8" />
          {/* Sun */}
          <circle cx="232" cy="40" r="16" fill="#F59E0B" />
          {/* Monocrystalline Solar Panel */}
          <rect x="34" y="42" width="136" height="92" rx="6" fill="#064E3B" stroke="#0F172A" strokeWidth="2.4" />
          <g stroke="#34D399" strokeOpacity="0.65" strokeWidth="1.2">
            <line x1="34" y1="73" x2="170" y2="73" />
            <line x1="34" y1="104" x2="170" y2="104" />
            <line x1="68" y1="42" x2="68" y2="134" />
            <line x1="102" y1="42" x2="102" y2="134" />
            <line x1="136" y1="42" x2="136" y2="134" />
          </g>
          {/* Cable to Inverter */}
          <path d="M170 112H192" stroke="#065F46" strokeWidth="2.5" />
          {/* Pure Sine Wave Inverter */}
          <rect x="192" y="76" width="58" height="66" rx="8" fill="#0F172A" />
          <rect x="200" y="86" width="42" height="18" rx="3" fill="#065F46" />
          <text x="221" y="98" textAnchor="middle" fill="#ECFCCB" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            100Wp
          </text>
          <path d="M204 124C210 116 216 132 222 124C228 116 234 132 238 124" stroke="#84CC16" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ir-thermostat':
      return (
        <svg viewBox="0 0 280 180" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="180" fill="#ECFDF5" />
          {/* Sleek circular smart IR hub */}
          <circle cx="140" cy="92" r="56" fill="#0F172A" stroke="#065F46" strokeWidth="4" />
          <circle cx="140" cy="92" r="44" fill="#064E3B" />
          {/* Temperature arc */}
          <path
            d="M106 112A40 40 0 1 1 174 112"
            stroke="#84CC16"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <text x="140" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            25°C
          </text>
          <text x="140" y="114" textAnchor="middle" fill="#BEF264" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            MODE HEMAT
          </text>
          {/* IR signal waves at top */}
          <path d="M126 24C135 19 145 19 154 24" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M118 16C132 9 148 9 162 16" stroke="#84CC16" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}
