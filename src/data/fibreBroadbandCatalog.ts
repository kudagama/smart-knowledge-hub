/**
 * FTTH Fibre Broadband tariff catalog.
 * Source of base rental: SLTMobitel New Connection Application Form 2026
 * (https://www.slt.lk/sites/default/files/downloads/general_downloads/New%20Connection%20Application%20Form%202026%201%20%281%29.pdf).
 * Composite effective tax rates were supplied by the user from SharePoint.
 * Do not label this blended effective rate as a flat statutory rate.
 *
 * "NEW" denotes the January 2026 advertised lineup, not verified current
 * commercial availability. Never sell a historical plan based on this list.
 */
export interface FibreBroadbandPlan {
  id: string;
  name: string;
  status: 'NEW' | 'OLD';
  type: 'UNLIMITED' | 'STARTER';
  baseRentalLkr: number | null;
  effectiveCompositeTaxRatePercent: number | null;
  indicativeTaxLkr: number | null;
  indicativeTotalLkr: number | null;
  effectiveFrom: string | null;
  rateStatus: 'REFERENCE_ONLY' | 'UNVERIFIED';
  source: string[];
  notes: string[];
}

export const FIBRE_SOURCES = {
  officialForm2026: 'https://www.slt.lk/sites/default/files/downloads/general_downloads/New%20Connection%20Application%20Form%202026%201%20%281%29.pdf',
  sharePointTaxReference: 'User-provided SharePoint fibre broadband composite-tax table',
  sharePointPackageScreenshot: 'User-provided SharePoint fibre broadband screenshot (January 2026 banner)'
} as const;

const sourceRefs = [FIBRE_SOURCES.officialForm2026, FIBRE_SOURCES.sharePointTaxReference, FIBRE_SOURCES.sharePointPackageScreenshot];

function newPlan(id: string, name: string, type: FibreBroadbandPlan['type'], base: number, rate: number): FibreBroadbandPlan {
  // Illustrative gross only: effective rates may not equal the invoice's
  // itemized service tax allocation. Never promote to an approved billing price.
  const tax = Math.round(base * rate) / 100;
  const total = Math.round((base + tax) * 100) / 100;
  return {
    id, name, type, status: 'NEW', baseRentalLkr: base,
    effectiveCompositeTaxRatePercent: rate,
    indicativeTaxLkr: tax, indicativeTotalLkr: total,
    effectiveFrom: '2026-01-01', rateStatus: 'REFERENCE_ONLY',
    source: sourceRefs,
    notes: ['January 2026 source lineup (not a live sales availability feed).',
      'Composite rate from supplied SharePoint table; derived total is an estimate, not a verified tax-inclusive invoice.',
      'Current pricing and feature entitlements require commercial approval.']
  };
}

export const FIBRE_NEW_PACKAGES: FibreBroadbandPlan[] = [
  newPlan('fiber-starter','Fiber Starter','STARTER',2690,23.05),
  newPlan('unlimited-home','Unlimited Home','UNLIMITED',5900,24.745),
  newPlan('unlimited-home-plus','Unlimited Home Plus','UNLIMITED',9900,24.238),
  newPlan('unlimited-twin','Unlimited Twin','UNLIMITED',14900,23.987),
  newPlan('unlimited-pro','Unlimited Pro','UNLIMITED',19900,23.862),
  newPlan('unlimited-edge','Unlimited Edge','UNLIMITED',29900,23.737),
  newPlan('unlimited-turbo','Unlimited Turbo','UNLIMITED',39900,23.675)
];

// Older tariff table is visible in the reference screenshot, but its exact
// package names, charges, and discontinuation decisions are not legible.
// Add individual OLD records here only after verifying the underlying source.
export const FIBRE_OLD_PACKAGES: FibreBroadbandPlan[] = [];

export const FIBRE_CATALOG_REVIEW = {
  sourceStatus: 'Reference catalog — requires tariff owner validation',
  currentAvailabilityVerified: false,
  historicalStatusVerified: false,
  effectiveFrom: '2026-01-01',
  notes: [
    'New = appeared in source material announcing the lineup from 1 January 2026.',
    'Old = historical/discontinued only after explicit official retirement confirmation.',
    'Do not infer that every package absent from the new list is discontinued.',
    'Prices are pre-tax monthly rentals in the 2026 application form.',
    'Composite rates are user-supplied; tax-inclusive totals are indicative only.',
    'Speed, FUP and quota details could not be reliably read from the supplied compressed screenshot.'
  ]
} as const;
