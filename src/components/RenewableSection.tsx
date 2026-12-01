import { useState } from 'react';
import { CheckCircle2, Sun, TrendingDown, Wind } from 'lucide-react';
import { RENEWABLE_OPTIONS } from '../data/campaignData';
import { RenewableSystemVisual } from './Illustrations';

export function RenewableSection() {
  const [activeTab, setActiveTab] = useState<'solar' | 'wind'>('solar');
  const activeOption = RENEWABLE_OPTIONS[activeTab];
  const solarOption = RENEWABLE_OPTIONS.solar;
  const windOption = RENEWABLE_OPTIONS.wind;

  return (
    <section id="energi-hijau" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">Transisi Sumber Energi Mandiri</p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Manfaat Energi Terbarukan: Tenaga Surya &amp; Angin
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Bandingkan cara kerja, efisiensi finansial jangka panjang (5–10 tahun), dan dampak
              ekologis antara Panel Surya Atap dan Turbin Angin Mikro untuk rumah tangga Indonesia.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih sumber energi terbarukan"
            className="inline-flex rounded-xl border border-slate-200/80 bg-white p-1.5"
          >
            <button
              type="button"
              role="tab"
              id="tab-solar"
              aria-selected={activeTab === 'solar'}
              aria-controls="panel-renewable"
              onClick={() => setActiveTab('solar')}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] ${
                activeTab === 'solar'
                  ? 'bg-[#065F46] text-white'
                  : 'text-slate-600 hover:bg-[#F4F7F5] hover:text-slate-900'
              }`}
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>Tenaga Surya</span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-wind"
              aria-selected={activeTab === 'wind'}
              aria-controls="panel-renewable"
              onClick={() => setActiveTab('wind')}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] ${
                activeTab === 'wind'
                  ? 'bg-[#065F46] text-white'
                  : 'text-slate-600 hover:bg-[#F4F7F5] hover:text-slate-900'
              }`}
            >
              <Wind className="h-4 w-4" aria-hidden="true" />
              <span>Tenaga Angin</span>
            </button>
          </div>
        </div>

        {/* Active Tab Deep-Dive Panel */}
        <div
          id="panel-renewable"
          role="tabpanel"
          aria-labelledby={activeTab === 'solar' ? 'tab-solar' : 'tab-wind'}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left: System Diagram + Narrative */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                data-testid="renewable-active-title"
                className="text-2xl font-bold tracking-tight text-slate-900"
              >
                {activeOption.name}
              </h3>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#047857]">
                ROI {activeOption.roiYears} · Umur {activeOption.lifespanYears}
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeOption.tagline}</p>

            {/* Technical Diagram */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
              <RenewableSystemVisual type={activeOption.id} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Cara Kerja Singkat
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeOption.howItWorks}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Manfaat Finansial
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeOption.financialSummary}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Dampak Ekologis
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeOption.ecologicalSummary}
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
              {activeOption.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: 5-Year & 10-Year Cost Comparison + Side-by-Side Table */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">
                  Efisiensi Biaya 5–10 Tahun
                </h3>
                <TrendingDown className="h-5 w-5 text-[#047857]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Simulasi rumah tangga daya 2.200 VA dengan konsumsi rata-rata Rp 1,5 juta/bulan
                (memperhitungkan kenaikan tarif tahunan).
              </p>

              {/* Bar Visualization for 5-Year and 10-Year */}
              <div className="mt-6 space-y-6">
                {activeOption.costComparison.map((row) => {
                  const renewableRatio = Math.round(
                    (row.renewableCostJuta / row.conventionalCostJuta) * 100
                  );
                  return (
                    <div
                      key={row.horizon}
                      className="rounded-xl border border-slate-100 bg-[#F4F7F5] p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          Horizon {row.horizon}
                        </span>
                        <span className="font-mono text-xs font-bold tabular-nums text-[#047857]">
                          Hemat Rp {row.netSavingsJuta} Juta
                        </span>
                      </div>

                      {/* Conventional Bar */}
                      <div className="mt-3">
                        <div className="mb-1 flex justify-between text-xs text-slate-600">
                          <span>Listrik Konvensional Penuh</span>
                          <span className="font-mono font-semibold tabular-nums">
                            Rp {row.conventionalCostJuta} Jt
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-slate-200">
                          <div className="h-full w-full rounded-full bg-slate-400" />
                        </div>
                      </div>

                      {/* Renewable Combined Bar */}
                      <div className="mt-3">
                        <div className="mb-1 flex justify-between text-xs text-slate-700">
                          <span>Dengan {activeOption.shortLabel}</span>
                          <span className="font-mono font-semibold tabular-nums text-[#065F46]">
                            Rp {row.renewableCostJuta} Jt
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full origin-left rounded-full bg-[#065F46] transition-transform duration-300"
                            style={{ transform: `scaleX(${renewableRatio / 100})` }}
                          />
                        </div>
                      </div>

                      <p className="mt-2.5 font-mono text-xs tabular-nums text-slate-600">
                        Kontribusi energi bersih:{' '}
                        <strong className="text-amber-700">{row.cleanContributionPercent}%</strong>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact Side-by-Side Quick Comparison */}
            <div className="border-t border-slate-200 pt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                Perbandingan Ringkas
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="pb-2 font-semibold">Parameter</th>
                      <th className="pb-2 font-semibold text-[#065F46]">Surya</th>
                      <th className="pb-2 font-semibold text-slate-800">Angin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2 font-sans text-slate-600">Reduksi Tagihan PLN</td>
                      <td className="py-2 font-semibold text-[#065F46]">
                        {solarOption.gridReductionPercent}%
                      </td>
                      <td className="py-2 font-semibold text-slate-800">
                        {windOption.gridReductionPercent}%
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-600">Estimasi ROI</td>
                      <td className="py-2 font-semibold text-[#065F46]">{solarOption.roiYears}</td>
                      <td className="py-2 font-semibold text-slate-800">{windOption.roiYears}</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-600">CO₂ Dicegah / Thn</td>
                      <td className="py-2 font-semibold text-[#065F46]">
                        {solarOption.emissionReductionKgPerYear.toLocaleString('id-ID')} kg
                      </td>
                      <td className="py-2 font-semibold text-slate-800">
                        {windOption.emissionReductionKgPerYear.toLocaleString('id-ID')} kg
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
