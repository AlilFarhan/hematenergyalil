import { useState } from 'react';
import { Calculator, Leaf, RotateCcw, TreePine, Zap } from 'lucide-react';
import {
  calculateEnergySavings,
  formatRupiah,
  type AcTemperatureMode,
} from '../utils/energyCalculator';

const AC_OPTIONS: {
  value: AcTemperatureMode;
  label: string;
  sublabel: string;
}[] = [
  { value: 'below-20', label: '< 20°C', sublabel: 'Beban puncak' },
  { value: '21-23', label: '21–23°C', sublabel: 'Hemat moderat' },
  { value: '24-26', label: '24–26°C', sublabel: 'Optimal efisien' },
];

const DEFAULT_BILL = 1_200_000;
const DEFAULT_LEDS = 10;
const DEFAULT_AC: AcTemperatureMode = '24-26';

export function CalculatorSection() {
  const [monthlyBillRp, setMonthlyBillRp] = useState<number>(DEFAULT_BILL);
  const [ledReplacedCount, setLedReplacedCount] = useState<number>(DEFAULT_LEDS);
  const [acTemperature, setAcTemperature] = useState<AcTemperatureMode>(DEFAULT_AC);
  const [cutPhantomLoad, setCutPhantomLoad] = useState<boolean>(true);

  const result = calculateEnergySavings({
    monthlyBillRp,
    ledReplacedCount,
    acTemperature,
    cutPhantomLoad,
  });

  const handleReset = () => {
    setMonthlyBillRp(DEFAULT_BILL);
    setLedReplacedCount(DEFAULT_LEDS);
    setAcTemperature(DEFAULT_AC);
    setCutPhantomLoad(true);
  };

  // Visual bar scale capped at 55% max realistic savings -> map to 0..100% bar fill
  const progressBarScale = Math.min(100, Math.round((result.savingsPercent / 55) * 100));
  const billFillPercent = Math.round(((monthlyBillRp - 200000) / (5000000 - 200000)) * 100);
  const ledFillPercent = Math.round((ledReplacedCount / 30) * 100);

  return (
    <section
      id="kalkulator"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">Simulasi Dampak Real-Time</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Kalkulator Hemat Listrik &amp; Jejak Karbon
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Geser parameter di bawah sesuai kondisi rumah Anda untuk melihat estimasi penghematan
            biaya bulanan, tahunan, serta penurunan emisi CO₂ secara langsung.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Panel: Interactive Controls */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F4F7F5] p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-8">
              {/* Control 1: Monthly Electricity Bill */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="bill-slider"
                    className="text-sm font-bold text-slate-900 sm:text-base"
                  >
                    1. Tagihan Listrik Bulanan Saat Ini
                  </label>
                  <span
                    data-testid="bill-display"
                    className="font-mono text-lg font-bold tabular-nums text-[#065F46]"
                  >
                    {formatRupiah(monthlyBillRp)}
                  </span>
                </div>
                <input
                  id="bill-slider"
                  type="range"
                  min={200000}
                  max={5000000}
                  step={50000}
                  value={monthlyBillRp}
                  onChange={(e) => setMonthlyBillRp(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #065F46 ${billFillPercent}%, #CBD5E1 ${billFillPercent}%)`,
                  }}
                  className="ecovolt-slider mt-4"
                />
                <div className="mt-2 flex items-center justify-between font-mono text-xs tabular-nums text-slate-500">
                  <span>Rp 200.000</span>
                  <span>Rp 2.500.000</span>
                  <span>Rp 5.000.000</span>
                </div>
              </div>

              {/* Control 2: Conventional Bulbs Replaced with LED */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="led-slider"
                    className="text-sm font-bold text-slate-900 sm:text-base"
                  >
                    2. Jumlah Lampu Konvensional Diganti ke LED
                  </label>
                  <span
                    data-testid="led-display"
                    className="font-mono text-lg font-bold tabular-nums text-[#065F46]"
                  >
                    {ledReplacedCount} lampu
                  </span>
                </div>
                <input
                  id="led-slider"
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={ledReplacedCount}
                  onChange={(e) => setLedReplacedCount(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #065F46 ${ledFillPercent}%, #CBD5E1 ${ledFillPercent}%)`,
                  }}
                  className="ecovolt-slider mt-4"
                />
                <div className="mt-2 flex items-center justify-between font-mono text-xs tabular-nums text-slate-500">
                  <span>0 lampu</span>
                  <span>15 lampu</span>
                  <span>30 lampu</span>
                </div>
              </div>

              {/* Control 3: AC Temperature Setting */}
              <div>
                <p className="text-sm font-bold text-slate-900 sm:text-base">
                  3. Pengaturan Suhu AC Harian
                </p>
                <div
                  role="radiogroup"
                  aria-label="Pengaturan suhu AC harian"
                  className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
                >
                  {AC_OPTIONS.map((opt) => {
                    const isSelected = acTemperature === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setAcTemperature(opt.value)}
                        className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] ${
                          isSelected
                            ? 'border-[#065F46] bg-[#065F46] text-white'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-[#065F46]/40'
                        }`}
                      >
                        <span className="font-mono text-base font-bold tabular-nums">
                          {opt.label}
                        </span>
                        <span
                          className={`mt-0.5 text-xs ${
                            isSelected ? 'text-emerald-100' : 'text-slate-500'
                          }`}
                        >
                          {opt.sublabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bonus Control: Phantom Load Switch */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5">
                <div>
                  <label
                    htmlFor="phantom-load-checkbox"
                    className="block cursor-pointer text-sm font-semibold text-slate-900"
                  >
                    Cabut Perangkat Standby (Phantom Load)
                  </label>
                  <p className="text-xs text-slate-500">
                    Mematikan penuh TV, charger, dan dispenser saat tidak dipakai (+7% efisiensi).
                  </p>
                </div>
                <input
                  id="phantom-load-checkbox"
                  type="checkbox"
                  checked={cutPhantomLoad}
                  onChange={(e) => setCutPhantomLoad(e.target.checked)}
                  className="h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-[#065F46]"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
              <p className="text-xs text-slate-500">
                Tarif PLN R1 Rp 1.445/kWh · Faktor emisi 0,87 kg CO₂/kWh
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-white hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Simulasi</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Real-Time Results Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#065F46] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-100">
                  <Calculator className="h-4 w-4 text-[#84CC16]" aria-hidden="true" />
                  Hasil Estimasi Penghematan
                </span>
                <span
                  data-testid="savings-percent"
                  className="font-mono text-sm font-bold tabular-nums text-[#BEF264]"
                >
                  Hemat {result.savingsPercent}%
                </span>
              </div>

              {/* Primary Monthly Savings Number */}
              <div className="mt-5">
                <p className="text-xs font-medium text-emerald-100/90">
                  Estimasi Penghematan per Bulan
                </p>
                <p
                  data-testid="monthly-savings"
                  className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums text-white sm:text-4xl"
                >
                  {formatRupiah(result.monthlySavingsRp)}
                </p>
                <p className="mt-1.5 text-xs text-emerald-100/85">
                  Proyeksi tagihan baru:{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#BEF264]">
                    {formatRupiah(result.newMonthlyBillRp)}/bln
                  </span>
                </p>
              </div>

              {/* Smooth Visual Efficiency Progress Bar */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs text-emerald-100">
                  <span>Indeks Efisiensi Rumah Tangga</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {result.savingsPercent}% / 55% maks.
                  </span>
                </div>
                <div
                  className="h-3 w-full overflow-hidden rounded-full bg-emerald-950/60"
                  role="progressbar"
                  aria-label="Persentase efisiensi penghematan listrik"
                  aria-valuenow={result.savingsPercent}
                  aria-valuemin={0}
                  aria-valuemax={55}
                >
                  <div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#84CC16] to-[#F59E0B] transition-transform duration-300 ease-out"
                    style={{ transform: `scaleX(${Math.max(0.02, progressBarScale / 100)})` }}
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums text-emerald-200/90">
                  <span>LED: {formatRupiah(result.ledMonthlySavingsRp)}</span>
                  <span aria-hidden="true">·</span>
                  <span>AC: {formatRupiah(result.acMonthlySavingsRp)}</span>
                  <span aria-hidden="true">·</span>
                  <span>Standby: {formatRupiah(result.phantomMonthlySavingsRp)}</span>
                </div>
              </div>

              {/* Yearly Savings + Carbon & Trees Metrics */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 border-t border-emerald-700/80 pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-xl bg-emerald-950/35 p-4">
                  <div className="flex items-center gap-2 text-xs text-emerald-100">
                    <Zap className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                    <span>Hemat per Tahun</span>
                  </div>
                  <p
                    data-testid="yearly-savings"
                    className="mt-2 font-mono text-xl font-bold tabular-nums text-white"
                  >
                    {formatRupiah(result.yearlySavingsRp)}
                  </p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-emerald-200/85">
                    {result.yearlyKwhSaved.toLocaleString('id-ID')} kWh / tahun
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-950/35 p-4">
                  <div className="flex items-center gap-2 text-xs text-emerald-100">
                    <Leaf className="h-4 w-4 text-[#84CC16]" aria-hidden="true" />
                    <span>Pengurangan CO₂</span>
                  </div>
                  <p
                    data-testid="co2-reduction"
                    className="mt-2 font-mono text-xl font-bold tabular-nums text-white"
                  >
                    {result.yearlyCo2ReducedKg.toLocaleString('id-ID')} kg
                  </p>
                  <p className="mt-1 text-xs text-emerald-200/85">emisi karbon / tahun</p>
                </div>
              </div>

              {/* Trees Equivalent Highlight */}
              <div className="mt-3.5 flex items-center justify-between gap-4 rounded-xl bg-emerald-950/35 px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <TreePine className="h-5 w-5 shrink-0 text-[#84CC16]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-emerald-100">Setara Menanam Pohon Dewasa</p>
                    <p
                      data-testid="trees-equivalent"
                      className="font-mono text-base font-bold tabular-nums text-white"
                    >
                      {result.treesEquivalent} pohon / tahun
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct CTA to Green Tech Products */}
            <div className="mt-7 border-t border-emerald-700/80 pt-5">
              <a
                href="#produk"
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#84CC16] px-5 py-3 text-sm font-bold text-[#052E16] transition-colors duration-200 hover:bg-[#A3E635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Lihat Perangkat untuk Capai Target Ini
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
