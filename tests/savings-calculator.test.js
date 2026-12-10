/**
 * ==========================================================================
 * SAVINGS CALCULATOR UNIT TEST SUITE
 * Zero-dependency testing with node:test and node:assert
 * CrisDev prices are FINAL (no IVA); Doctoralia references are GROSS (+IVA).
 * ==========================================================================
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateSavings, formatCurrencyMXN, buildWhatsappUrl } from '../js/modules/savings-calculator.js';
import {
  PRICING,
  TAX_RATE,
  getThreeYearCost,
  getThreeYearCostGross,
  getAnnualGross,
  getSetupGross
} from '../js/config/pricing.js';

const round = (n) => Math.round(n);

describe('Pricing configuration (single source of truth)', () => {
  it('exposes the final catalog and no CrisDev IVA', () => {
    assert.equal(TAX_RATE, 0);
    assert.equal(PRICING.pkg1.setup, 5900);
    assert.equal(PRICING.pkg1.hostingAnnual, 1200);
    assert.equal(PRICING.pkg2.setup, 2900);
    assert.equal(PRICING.pkg2.monthly, 599);
    assert.equal(PRICING.pkg2.annual, 5990);
    assert.equal(PRICING.pkg3.setup, 7900);
    assert.equal(PRICING.pkg3.monthly, 699);
    assert.equal(PRICING.pkg3.annual, 6990);
  });

  it('computes final 3-year costs (Package 01 includes 2 hosting renewals)', () => {
    assert.equal(getThreeYearCost('pkg1'), 8300);
    assert.equal(getThreeYearCost('pkg2'), 20870);
    assert.equal(getThreeYearCost('pkg3'), 28870);
    assert.equal(round(getThreeYearCostGross('pkg1')), 8300);
    assert.equal(round(getThreeYearCostGross('pkg2')), 20870);
    assert.equal(round(getThreeYearCostGross('pkg3')), 28870);
    assert.equal(round(getAnnualGross('pkg2')), 5990);
    assert.equal(round(getAnnualGross('pkg3')), 6990);
    assert.equal(round(getSetupGross('pkg3')), 7900);
  });
});

describe('Savings Calculator Logic & ROI Suite (CrisDev final vs Doctoralia +IVA)', () => {
  describe('Package 01 - Solo Web', () => {
    it('calculates savings against Doctoralia Starter ($2,018.40 gross)', () => {
      const result = calculateSavings(2018.4, 'pkg1');
      assert.equal(round(result.saasTotal), 72662);
      assert.equal(round(result.crisdevTotal), 8300);
      assert.equal(round(result.netSavings), 64362);
      assert.equal(result.roiMonths, 3);
      assert.equal(result.hasSavings, true);
      assert.equal(result.isConsultative, false);
    });

    it('calculates savings against a $400/mo tool', () => {
      const result = calculateSavings(400, 'pkg1');
      assert.equal(round(result.saasTotal), 14400);
      assert.equal(round(result.netSavings), 6100);
      assert.equal(result.roiMonths, 15);
    });
  });

  describe('Package 02 - Solo Plataforma Clínica', () => {
    it('calculates the final 3-year total and savings vs Starter', () => {
      const result = calculateSavings(2018.4, 'pkg2');
      assert.equal(round(result.crisdevTotal), 20870);
      assert.equal(round(result.saasTotal), 72662);
      assert.equal(round(result.netSavings), 51792);
      assert.equal(result.roiMonths, 2);
      assert.equal(result.hasSavings, true);
    });

    it('calculates savings against Doctoralia VIP ($3,445.20 gross)', () => {
      const result = calculateSavings(3445.2, 'pkg2');
      assert.equal(round(result.saasTotal), 124027);
      assert.equal(round(result.netSavings), 103157);
      assert.equal(result.roiMonths, 1);
    });

    it('declares no savings when the package costs more than $400/mo', () => {
      const result = calculateSavings(400, 'pkg2');
      assert.equal(round(result.netSavings), -6470);
      assert.equal(result.hasSavings, false);
      assert.equal(result.isConsultative, true);
      assert.equal(result.roiMonths, 0);
    });
  });

  describe('Package 03 - Web + Consultorio Inteligente', () => {
    it('calculates the final 3-year total and savings vs Starter', () => {
      const result = calculateSavings(2018.4, 'pkg3');
      assert.equal(round(result.crisdevTotal), 28870);
      assert.equal(round(result.saasTotal), 72662);
      assert.equal(round(result.netSavings), 43792);
      assert.equal(result.roiMonths, 6);
      assert.equal(result.hasSavings, true);
      assert.equal(result.isConsultative, false);
    });

    it('enforces strict monotonic 3-year cost ordering (pkg1 < pkg2 < pkg3)', () => {
      const p1 = calculateSavings(2018.4, 'pkg1').crisdevTotal;
      const p2 = calculateSavings(2018.4, 'pkg2').crisdevTotal;
      const p3 = calculateSavings(2018.4, 'pkg3').crisdevTotal;
      assert.ok(p1 < p2 && p2 < p3, `Expected pkg1 (${p1}) < pkg2 (${p2}) < pkg3 (${p3})`);
    });

    it('calculates savings against Doctoralia VIP ($3,445.20 gross)', () => {
      const result = calculateSavings(3445.2, 'pkg3');
      assert.equal(round(result.saasTotal), 124027);
      assert.equal(round(result.netSavings), 95157);
      assert.equal(result.roiMonths, 3);
    });

    it('declares no savings against $400/mo', () => {
      const result = calculateSavings(400, 'pkg3');
      assert.equal(round(result.saasTotal), 14400);
      assert.equal(round(result.netSavings), -14470);
      assert.equal(result.hasSavings, false);
      assert.equal(result.roiMonths, 0);
    });
  });

  describe('Edge Cases', () => {
    it('handles zero or negative expenses gracefully', () => {
      const zero = calculateSavings(0, 'pkg1');
      assert.equal(zero.saasTotal, 0);
      assert.equal(round(zero.netSavings), -8300);
      assert.equal(zero.hasSavings, false);
      assert.equal(zero.roiMonths, 0);

      const negative = calculateSavings(-500, 'pkg1');
      assert.equal(negative.monthlyExpense, 0);
      assert.equal(negative.saasTotal, 0);
      assert.equal(negative.hasSavings, false);
    });

    it('parses string inputs cleanly', () => {
      const result = calculateSavings('1500', 'pkg1');
      assert.equal(result.monthlyExpense, 1500);
      assert.equal(round(result.saasTotal), 54000);
      assert.equal(round(result.netSavings), 45700);
      assert.equal(result.hasSavings, true);
    });

    it('falls back to pkg3 for unknown package ids', () => {
      const result = calculateSavings(2018.4, 'unknown');
      assert.equal(result.packageType, 'pkg3');
      assert.equal(round(result.crisdevTotal), 28870);
    });
  });

  describe('Currency Formatting & WhatsApp Generator', () => {
    it('formats positive numbers with Mexican thousand separators', () => {
      assert.equal(formatCurrencyMXN(72662), '$72,662 MXN');
      assert.equal(formatCurrencyMXN(43792, true), '+$43,792 MXN');
      assert.equal(formatCurrencyMXN(0), '$0 MXN');
    });

    it('formats negative numbers with minus sign before currency symbol', () => {
      assert.equal(formatCurrencyMXN(-14470), '-$14,470 MXN');
      assert.equal(formatCurrencyMXN(-6470), '-$6,470 MXN');
    });

    it('builds a valid WhatsApp link for Package 02 with calculated savings', () => {
      const url = buildWhatsappUrl(51792, 2018.4, 'pkg2');
      assert.ok(url.startsWith('https://wa.me/528130938884?text='));
      assert.ok(url.includes(encodeURIComponent('+$51,792 MXN')));
      assert.ok(url.includes(encodeURIComponent('Paquete 02 (Plataforma Clínica)')));
    });

    it('builds a valid WhatsApp link for Package 03 with calculated savings', () => {
      const url = buildWhatsappUrl(43792, 2018.4, 'pkg3');
      assert.ok(url.includes(encodeURIComponent('+$43,792 MXN')));
      assert.ok(url.includes(encodeURIComponent('Paquete 03 (Consultorio Inteligente)')));
    });

    it('falls back to the consultative message when there is no savings', () => {
      const url = buildWhatsappUrl(-14470, 400, 'pkg3');
      assert.ok(url.startsWith('https://wa.me/528130938884?text='));
      assert.ok(url.includes(encodeURIComponent('me asesores sobre qué paquete me conviene')));
      assert.ok(!url.includes(encodeURIComponent('+$')));
    });
  });
});
