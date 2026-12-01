import { ArrowDownRight, ArrowRight, Leaf, Sun, Zap } from 'lucide-react';
import { HeroEcoHomeVisual } from './Illustrations';

const IMPACT_STATS = [
  {
    value: 'Hemat hingga 40%',
    label: 'Tagihan Listrik Rumah Tangga',
    detail: 'Kombinasi pengaturan AC 25°C, LED, dan kontrol daya pintar.',
    icon: Zap,
  },
  {
    value: 'Kurangi 1,2 Ton',
    label: 'Emisi CO₂ per Tahun',
    detail: 'Setara daya serap karbon lebih dari 55 pohon dewasa per rumah.',
    icon: Leaf,
  },
  {
    value: '100% Energi',
    label: 'Arah Transisi Terbarukan',
    detail: 'Potensi surya tropis 4,8 kWh/m² setiap hari di seluruh Indonesia.',
    icon: Sun,
  },
];

export function HeroSection() {
  return (
    <section id="beranda" className="border-b border-slate-200/80 bg-[#F4F7F5] pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & CTA */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-semibold tracking-wide text-[#047857]">
              Gerakan Transisi Energi Bersih 2026
            </p>

            <h1 className="max-w-xl text-balance text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              Hemat Listrik Hari Ini, Selamatkan Bumi Esok Hari.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Mulai langkah nyata dari rumah sendiri. Pangkas tagihan listrik bulanan dengan
              kebiasaan efisien, hitung dampak emisi karbon secara akurat, dan beralih bertahap ke
              perangkat teknologi hijau.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#kalkulator"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#065F46] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
              >
                <span>Hitung Penghematanmu</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#produk"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all duration-200 hover:border-[#065F46] hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
              >
                <span>Jelajahi Produk Hijau</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Architectural Visual & Live Energy Overview Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Arsitektur Rumah Efisien</p>
                <p className="text-sm font-bold text-slate-900">
                  Integrasi Surya Atap &amp; Beban Pintar
                </p>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#047857]">
                Target 2026
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70">
              <HeroEcoHomeVisual />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-left">
              <div>
                <p className="text-xs text-slate-500">Suhu AC Ideal</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900">
                  24–26°C
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Hemat LED</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#047857]">
                  -85% Watt
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Potensi PLTS</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-700">
                  4,8 kWh/m²
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Card Mini Impact Counter Row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-3">
          {IMPACT_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-white p-5 transition-colors duration-200 hover:border-emerald-700/30"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#065F46]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-lg font-bold tracking-tight tabular-nums text-[#065F46]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">{stat.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{stat.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
