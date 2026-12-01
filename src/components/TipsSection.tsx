import { useState } from 'react';
import {
  Check,
  Clock,
  Lightbulb,
  PlugZap,
  Refrigerator,
  Sun,
  Thermometer,
} from 'lucide-react';
import {
  ENERGY_TIPS,
  TIP_CATEGORIES,
  type EnergyTip,
  type TipCategory,
} from '../data/campaignData';
import { filterEnergyTips } from '../utils/energyCalculator';

const TIP_ICONS: Record<EnergyTip['iconKey'], typeof Thermometer> = {
  thermometer: Thermometer,
  plug: PlugZap,
  sun: Sun,
  refrigerator: Refrigerator,
  lightbulb: Lightbulb,
  clock: Clock,
};

export function TipsSection() {
  const [selectedCategory, setSelectedCategory] = useState<TipCategory>('Semua');
  const [appliedTipIds, setAppliedTipIds] = useState<string[]>(['ac-formula']);

  const filteredTips = filterEnergyTips(ENERGY_TIPS, selectedCategory);

  const toggleAppliedTip = (tipId: string) => {
    setAppliedTipIds((prev) =>
      prev.includes(tipId) ? prev.filter((id) => id !== tipId) : [...prev, tipId]
    );
  };

  const appliedCount = appliedTipIds.length;

  return (
    <section id="tips" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">Edukasi Efisiensi Harian</p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              6 Langkah Praktis Kurangi Konsumsi Listrik Rumah
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Pilih kategori perangkat rumah tangga di bawah untuk melihat panduan langsung dan
              tandai kebiasaan yang sudah Anda terapkan hari ini.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p
              data-testid="applied-tips-summary"
              className="font-mono text-xs font-semibold tabular-nums text-slate-600"
            >
              Kebiasaan diterapkan: <span className="text-[#065F46]">{appliedCount} / {ENERGY_TIPS.length}</span>
            </p>
            <div
              role="group"
              aria-label="Filter kategori tips hemat listrik"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white p-1.5"
            >
              {TIP_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] sm:text-sm ${
                      isActive
                        ? 'bg-[#065F46] text-white'
                        : 'text-slate-600 hover:bg-[#F4F7F5] hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div
          data-testid="tips-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredTips.map((tip) => {
            const Icon = TIP_ICONS[tip.iconKey];
            const isApplied = appliedTipIds.includes(tip.id);

            return (
              <article
                key={tip.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 ${
                  isApplied
                    ? 'border-[#047857]/50 bg-emerald-50/25'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#065F46]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-xs font-semibold tabular-nums text-amber-700">
                        {tip.savingsLabel}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">{tip.category}</span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                    <span className="mr-1.5 font-mono text-sm font-semibold text-slate-400">
                      {tip.number}
                    </span>{' '}
                    {tip.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {tip.description}
                  </p>

                  <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-700">
                    <span className="font-semibold text-slate-900">Aksi cepat: </span>
                    {tip.actionStep}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => toggleAppliedTip(tip.id)}
                    aria-pressed={isApplied}
                    className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] ${
                      isApplied
                        ? 'border-[#065F46] bg-[#065F46] text-white hover:bg-[#047857]'
                        : 'border-slate-200 bg-[#F4F7F5] text-slate-700 hover:border-[#065F46]/40 hover:text-[#065F46]'
                    }`}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isApplied ? 'Sudah Diterapkan' : `Tandai Diterapkan`}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
