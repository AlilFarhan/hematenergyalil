import type { EnergyTip, TipCategory } from '../data/campaignData';

export type AcTemperatureMode = 'below-20' | '21-23' | '24-26';

export interface CalculatorInput {
  monthlyBillRp: number;
  ledReplacedCount: number;
  acTemperature: AcTemperatureMode;
  cutPhantomLoad?: boolean;
}

export interface CalculatorResult {
  monthlySavingsRp: number;
  yearlySavingsRp: number;
  newMonthlyBillRp: number;
  savingsPercent: number;
  ledMonthlySavingsRp: number;
  acMonthlySavingsRp: number;
  phantomMonthlySavingsRp: number;
  yearlyKwhSaved: number;
  yearlyCo2ReducedKg: number;
  treesEquivalent: number;
}

export interface ConsultationFormInput {
  fullName: string;
  contact: string;
  quantity: number;
}

export interface ConsultationValidationResult {
  isValid: boolean;
  errors: {
    fullName?: string;
    contact?: string;
    quantity?: string;
  };
}

// Indonesia residential R1 (1300VA - 2200VA) PLN tariff & grid emission factor
export const PLN_TARIFF_PER_KWH = 1445;
export const CO2_KG_PER_KWH = 0.87;
export const CO2_KG_PER_TREE_YEAR = 21;

// Replacing 1 conventional 40-60W bulb with 9W LED (5 hrs/day, 30 days/month):
// ~0.045 kW * 150 hrs = 6.75 kWh/month -> ~Rp 9.750/month per bulb
const LED_KWH_SAVED_PER_BULB_MONTH = 6.75;

const AC_SAVINGS_RATIO: Record<AcTemperatureMode, number> = {
  'below-20': 0.0,
  '21-23': 0.12,
  '24-26': 0.22,
};

export function calculateEnergySavings(input: CalculatorInput): CalculatorResult {
  const bill = Math.max(200_000, Math.min(5_000_000, Math.round(input.monthlyBillRp)));
  const ledCount = Math.max(0, Math.min(30, Math.round(input.ledReplacedCount)));
  const acRatio = AC_SAVINGS_RATIO[input.acTemperature] ?? 0;

  const rawLedSavings = Math.round(ledCount * LED_KWH_SAVED_PER_BULB_MONTH * PLN_TARIFF_PER_KWH);
  // LED lighting realistically accounts for at most 28% of a household bill
  const ledMonthlySavingsRp = Math.min(rawLedSavings, Math.round(bill * 0.28));

  const acMonthlySavingsRp = Math.round(bill * acRatio);
  const phantomMonthlySavingsRp = input.cutPhantomLoad ? Math.round(bill * 0.07) : 0;

  // Cap total household behavioral + LED savings at 55% for realistic integrity
  const maxSavingsRp = Math.round(bill * 0.55);
  const rawTotal = ledMonthlySavingsRp + acMonthlySavingsRp + phantomMonthlySavingsRp;
  const monthlySavingsRp = Math.min(rawTotal, maxSavingsRp);

  const yearlySavingsRp = monthlySavingsRp * 12;
  const newMonthlyBillRp = Math.max(0, bill - monthlySavingsRp);
  const savingsPercent = bill > 0 ? Math.round((monthlySavingsRp / bill) * 100) : 0;

  const yearlyKwhSaved = Math.round(yearlySavingsRp / PLN_TARIFF_PER_KWH);
  const yearlyCo2ReducedKg = Math.round(yearlyKwhSaved * CO2_KG_PER_KWH);
  const treesEquivalent = Math.max(0, Math.round(yearlyCo2ReducedKg / CO2_KG_PER_TREE_YEAR));

  return {
    monthlySavingsRp,
    yearlySavingsRp,
    newMonthlyBillRp,
    savingsPercent,
    ledMonthlySavingsRp,
    acMonthlySavingsRp,
    phantomMonthlySavingsRp,
    yearlyKwhSaved,
    yearlyCo2ReducedKg,
    treesEquivalent,
  };
}

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return rounded < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}

export function filterEnergyTips(tips: EnergyTip[], category: TipCategory): EnergyTip[] {
  if (category === 'Semua') {
    return tips;
  }
  return tips.filter((tip) => tip.category === category);
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Masukkan alamat email Anda terlebih dahulu.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Format email tidak valid. Contoh: nama@domain.com' };
  }
  return { valid: true };
}

export function validateConsultationForm(
  input: ConsultationFormInput
): ConsultationValidationResult {
  const errors: ConsultationValidationResult['errors'] = {};
  const trimmedName = input.fullName.trim();
  const trimmedContact = input.contact.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Nama lengkap minimal 2 karakter.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{7,11}$/;
  const cleanPhone = trimmedContact.replace(/[\s-]/g, '');

  if (!trimmedContact) {
    errors.contact = 'Masukkan nomor WhatsApp atau alamat email aktif.';
  } else if (!emailRegex.test(trimmedContact) && !phoneRegex.test(cleanPhone)) {
    errors.contact = 'Masukkan email valid atau nomor WhatsApp Indonesia (contoh: 08123456789).';
  }

  if (!Number.isFinite(input.quantity) || input.quantity < 1 || input.quantity > 50) {
    errors.quantity = 'Jumlah unit harus antara 1 hingga 50.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
