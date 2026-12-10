/**
 * ==========================================================================
 * PRICING CONFIGURATION — CrisDev
 * Single source of truth for the commercial catalog (MXN).
 *
 * CrisDev does NOT charge IVA: the published prices are final.
 * Doctoralia references are GROSS (list price + 16% IVA), so the calculator
 * compares CrisDev final vs Doctoralia with IVA.
 * Keep in sync with index.html, comparativa-doctoralia.html and llms files.
 * ==========================================================================
 */

export const TAX_RATE = 0;

export const PRICING = {
  pkg1: {
    id: 'pkg1',
    label: 'Presencia Digital',
    shortLabel: 'Solo web',
    setup: 5900,
    monthly: 0,
    annual: 0,
    hostingAnnual: 1200,
    hostingIncludedFirstYear: true
  },
  pkg2: {
    id: 'pkg2',
    label: 'Plataforma Clínica',
    shortLabel: 'Solo plataforma',
    setup: 2900,
    monthly: 599,
    annual: 5990
  },
  pkg3: {
    id: 'pkg3',
    label: 'Consultorio Inteligente',
    shortLabel: 'Web + plataforma',
    setup: 7900,
    monthly: 699,
    annual: 6990
  }
};

/**
 * Reference prices for the external market, GROSS (MXN/month, IVA included).
 * Sources: Doctoralia PRO public list prices (Dec 2026), Wix and Encuadrado estimates.
 * Doctoralia list: Starter $1,740 + IVA; Plus $2,340 + IVA; VIP $2,970 + IVA.
 */
export const MARKET_REFERENCES = {
  wix: 464,
  encuadrado: 1148.4,
  doctoraliaStarter: 2018.4,
  doctoraliaPlus: 2714.4,
  doctoraliaVip: 3445.2
};

export function round2(amount) {
  return Math.round((Number(amount) + Number.EPSILON) * 100) / 100;
}

/**
 * CrisDev does not charge IVA; this is kept as an identity helper so the
 * calculator can still express a single tax basis.
 */
export function getGross(amount) {
  return round2(Number(amount) * (1 + TAX_RATE));
}

/**
 * Returns the 3-year final cost of a CrisDev package.
 * Package 01 includes hosting for the first year, so years 2 and 3 add
 * $1,200 each. Packages 02/03 already bundle VPS hosting in their annual fee.
 * @param {'pkg1' | 'pkg2' | 'pkg3'} packageId
 * @returns {number}
 */
export function getThreeYearCost(packageId) {
  const pkg = PRICING[packageId] || PRICING.pkg3;
  if (pkg.hostingIncludedFirstYear) {
    return pkg.setup + pkg.hostingAnnual * 2;
  }
  return pkg.setup + pkg.annual * 3;
}

export function getThreeYearCostGross(packageId) {
  return getGross(getThreeYearCost(packageId));
}

export function getMonthlyGross(packageId) {
  const pkg = PRICING[packageId] || PRICING.pkg3;
  return getGross(pkg.monthly);
}

export function getAnnualGross(packageId) {
  const pkg = PRICING[packageId] || PRICING.pkg3;
  return getGross(pkg.annual);
}

export function getSetupGross(packageId) {
  const pkg = PRICING[packageId] || PRICING.pkg3;
  return getGross(pkg.setup);
}
