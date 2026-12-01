import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEnergySavings,
  filterEnergyTips,
  formatRupiah,
  validateConsultationForm,
  validateEmail,
} from './energyCalculator';
import { ENERGY_TIPS } from '../data/campaignData';

test('calculateEnergySavings returns zero savings when LED=0 and AC < 20C without phantom load', () => {
  const result = calculateEnergySavings({
    monthlyBillRp: 1_000_000,
    ledReplacedCount: 0,
    acTemperature: 'below-20',
    cutPhantomLoad: false,
  });

  assert.equal(result.monthlySavingsRp, 0);
  assert.equal(result.yearlySavingsRp, 0);
  assert.equal(result.savingsPercent, 0);
  assert.equal(result.yearlyCo2ReducedKg, 0);
  assert.equal(result.treesEquivalent, 0);
  assert.equal(result.newMonthlyBillRp, 1_000_000);
});

test('calculateEnergySavings increases savings monotonically with higher AC temperature and LED count', () => {
  const coldAc = calculateEnergySavings({
    monthlyBillRp: 1_500_000,
    ledReplacedCount: 5,
    acTemperature: 'below-20',
  });
  const midAc = calculateEnergySavings({
    monthlyBillRp: 1_500_000,
    ledReplacedCount: 5,
    acTemperature: '21-23',
  });
  const ecoAc = calculateEnergySavings({
    monthlyBillRp: 1_500_000,
    ledReplacedCount: 12,
    acTemperature: '24-26',
    cutPhantomLoad: true,
  });

  assert.ok(midAc.monthlySavingsRp > coldAc.monthlySavingsRp);
  assert.ok(ecoAc.monthlySavingsRp > midAc.monthlySavingsRp);
  assert.equal(ecoAc.yearlySavingsRp, ecoAc.monthlySavingsRp * 12);
  assert.ok(ecoAc.yearlyCo2ReducedKg > 0);
  assert.ok(ecoAc.treesEquivalent > 0);
  assert.ok(ecoAc.savingsPercent <= 55);
});

test('calculateEnergySavings caps LED savings realistically on low monthly bills', () => {
  const lowBill = calculateEnergySavings({
    monthlyBillRp: 200_000,
    ledReplacedCount: 30,
    acTemperature: '24-26',
    cutPhantomLoad: true,
  });

  assert.ok(lowBill.savingsPercent <= 55);
  assert.ok(lowBill.newMonthlyBillRp >= 90_000);
});

test('formatRupiah formats Indonesian currency accurately with dot thousand separators', () => {
  assert.equal(formatRupiah(0), 'Rp 0');
  assert.equal(formatRupiah(45000), 'Rp 45.000');
  assert.equal(formatRupiah(2450000), 'Rp 2.450.000');
});

test('filterEnergyTips returns all 6 tips for Semua and narrows accurately by category', () => {
  assert.equal(filterEnergyTips(ENERGY_TIPS, 'Semua').length, 6);
  const acTips = filterEnergyTips(ENERGY_TIPS, 'Pendingin & AC');
  assert.ok(acTips.length >= 2);
  assert.ok(acTips.every((t) => t.category === 'Pendingin & AC'));

  const lightTips = filterEnergyTips(ENERGY_TIPS, 'Pencahayaan');
  assert.ok(lightTips.length >= 2);
  assert.ok(lightTips.every((t) => t.category === 'Pencahayaan'));
});

test('validateEmail accepts valid emails and rejects empty or malformed addresses', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('bukan-email').valid, false);
  assert.equal(validateEmail('budi@ecovolt.id').valid, true);
});

test('validateConsultationForm enforces name, Indonesian WhatsApp/email, and unit bounds', () => {
  const emptyRes = validateConsultationForm({ fullName: '', contact: '', quantity: 1 });
  assert.equal(emptyRes.isValid, false);
  assert.ok(emptyRes.errors.fullName);
  assert.ok(emptyRes.errors.contact);

  const validPhone = validateConsultationForm({
    fullName: 'Rina Wijaya',
    contact: '0812-3456-7890',
    quantity: 2,
  });
  assert.equal(validPhone.isValid, true);

  const validEmail = validateConsultationForm({
    fullName: 'Budi Santoso',
    contact: 'budi@contoh.co.id',
    quantity: 4,
  });
  assert.equal(validEmail.isValid, true);

  const invalidQty = validateConsultationForm({
    fullName: 'Rina Wijaya',
    contact: '081234567890',
    quantity: 0,
  });
  assert.equal(invalidQty.isValid, false);
  assert.ok(invalidQty.errors.quantity);
});
