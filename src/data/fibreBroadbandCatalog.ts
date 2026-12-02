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
  type: 'UNLIMITED' | 'STARTER' | 'ANYTIME' | 'VOLUME_BASED' | 'FLASH' | 'LEGACY_SPEED';
  lifecycle?: 'INTRODUCED' | 'SALES_DISCONTINUED';
  salesDiscontinuedFrom?: string | null;
  existingCustomerContinuation?: boolean;
  downloadMbps?: number | null;
  uploadMbps?: number | null;
  dataOffering?: string | null;
  voiceOffering?: string | null;
  vpnTunnelling?: boolean | null;
  telegramTorrent?: boolean | null;
  oneTimeChangeFeeLkr?: number | null;
  staticIpIncluded?: number | null;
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
  sharePointPackageScreenshot: 'User-provided SharePoint fibre broadband screenshot (January 2026 banner)',
  sharePointFullText: 'User-provided SharePoint FTTH Broadband packages page transcription (dated references 2025-2026)'
} as const;

const sourceRefs = [FIBRE_SOURCES.officialForm2026, FIBRE_SOURCES.sharePointTaxReference, FIBRE_SOURCES.sharePointPackageScreenshot];

function newPlan(id: string, name: string, type: FibreBroadbandPlan['type'], base: number, rate: number): FibreBroadbandPlan {
  // Illustrative gross only: effective rates may not equal the invoice's
  // itemized service tax allocation. Never promote to an approved billing price.
  const tax = Math.round(base * rate) / 100;
  const total = Math.round((base + tax) * 100) / 100;
  return {
    id, name, type, status: 'NEW', lifecycle: 'INTRODUCED', baseRentalLkr: base,
    effectiveCompositeTaxRatePercent: rate,
    indicativeTaxLkr: tax, indicativeTotalLkr: total,
    effectiveFrom: '2026-01-01', rateStatus: 'REFERENCE_ONLY',
    source: [...sourceRefs, FIBRE_SOURCES.sharePointFullText],
    notes: ['January 2026 source lineup (not a live sales availability feed).',
      'Composite rate from supplied SharePoint table; derived total is an estimate, not a verified tax-inclusive invoice.',
      'Current pricing and feature entitlements require commercial approval.']
  };
}

export const FIBRE_NEW_PACKAGES: FibreBroadbandPlan[] = [
  // Starter is from the separate 2026 application form; not part of the
  // six-column January Unlimited family shown in the SharePoint page.
  newPlan('fiber-starter','Fiber Starter','STARTER',2690,23.05),
  ...([
    ['unlimited-home','Unlimited Home',5900,24.745,100,50,true,0],
    ['unlimited-home-plus','Unlimited Home Plus',9900,24.238,200,100,true,0],
    ['unlimited-twin','Unlimited Twin',14900,23.987,200,200,true,1],
    ['unlimited-pro','Unlimited Pro',19900,23.862,500,200,true,0],
    ['unlimited-edge','Unlimited Edge',29900,23.737,750,250,false,0],
    ['unlimited-turbo','Unlimited Turbo',39900,23.675,1000,300,false,0],
  ] as const).map(([id,name,rental,rate,down,up,vpn,staticIp]) => ({
    ...newPlan(id,name,'UNLIMITED',rental,rate),
    downloadMbps: down, uploadMbps: up,
    dataOffering: 'Unlimited', voiceOffering: 'Unlimited',
    vpnTunnelling: vpn, telegramTorrent: true,
    staticIpIncluded: staticIp, oneTimeChangeFeeLkr: id === 'unlimited-edge' || id === 'unlimited-turbo' ? 15000 : null,
    notes: [
      'Promote from 1 January 2026 per supplied SharePoint page; current availability should be rechecked.',
      'Download/upload speeds are published best-effort bandwidth, not a guaranteed speed.',
      ...(staticIp === 1 ? ['SharePoint explicitly lists one static IP for Unlimited Twin.'] : []),
      ...(!vpn ? ['VPN tunnelling not available according to the new 2026 package matrix.'] : []),
      ...(id === 'unlimited-edge' || id === 'unlimited-turbo' ? ['One-time package-change fee Rs. 15,000 specified for Edge/Turbo.'] : []),
      'No Extra GB or Data Add-ons for new unlimited plans, per SharePoint.',
      'Base rental and composite tax rate are reference values. Derived total is not an approved invoice.'
    ]
  }))
];

function discontinued(
  id: string, name: string, type: FibreBroadbandPlan['type'],
  date: string, base: number | null = null, notes: string[] = [],
  options: Partial<FibreBroadbandPlan> = {}
): FibreBroadbandPlan {
  return {
    id, name, type, status: 'OLD', lifecycle:'SALES_DISCONTINUED',
    salesDiscontinuedFrom: date, existingCustomerContinuation: true,
    baseRentalLkr: base, effectiveCompositeTaxRatePercent: null,
    indicativeTaxLkr: null, indicativeTotalLkr: null,
    effectiveFrom: null, rateStatus: 'UNVERIFIED',
    source: [FIBRE_SOURCES.sharePointFullText],
    notes: ['No longer available for new sales from '+date+' under the supplied SharePoint notice.',
            'Existing subscribed customers may continue on legacy terms; do not confuse sales withdrawal with immediate disconnection.',
            ...notes],
    ...options
  };
}

// Explicitly identified in the SharePoint document as withdrawn from sales.
// Names that reappear in a different generation (e.g. Unlimited Turbo)
// must have different IDs and must never be interpreted as the same plan.
export const FIBRE_OLD_PACKAGES: FibreBroadbandPlan[] = [
  discontinued('old-any-flix-2026','Fiber Any Flix','ANYTIME','2026-01-01',null,['Legacy 2026 sales withdrawal; historical table also shows Rs. 2,150 / Rs. 1,790 without reliably labeling which rental applies.']),
  discontinued('old-any-tide-2026','Fiber Any Tide','ANYTIME','2026-01-01',null,['Legacy 2026 sales withdrawal; two historical rental columns exist and require tariff owner verification.']),
  discontinued('old-unlimited-family-2025','Unlimited Family (legacy speed plan)','LEGACY_SPEED','2026-01-01',7900,
    ['2025 speed-plan table lists 100/50 Mbps; 12 month commitment; 1000 GB FUP threshold; 2/1 Mbps post-FUP.'],{downloadMbps:100,uploadMbps:50,dataOffering:'Unlimited with 1000 GB FUP threshold'}),
  discontinued('old-unlimited-boost-2025','Unlimited Boost (legacy speed plan)','LEGACY_SPEED','2026-01-01',14900,
    ['2025 table lists 300/100 Mbps; 12 month commitment; 2000 GB FUP threshold; 5/2 Mbps post-FUP.'],{downloadMbps:300,uploadMbps:100,dataOffering:'Unlimited with 2000 GB FUP threshold'}),
  discontinued('old-unlimited-blast-2025','Unlimited Blast (legacy speed plan)','LEGACY_SPEED','2026-01-01',27900,
    ['2025 table lists 600/200 Mbps; 24 month commitment; 4000 GB FUP threshold; 5/2 Mbps post-FUP.'],{downloadMbps:600,uploadMbps:200,dataOffering:'Unlimited with 4000 GB FUP threshold'}),
  discontinued('old-unlimited-turbo-2025','Unlimited Turbo (legacy speed plan)','LEGACY_SPEED','2026-01-01',39900,
    ['Older speed-based Turbo variant from 2025 reference, 1000/300 Mbps with 5000 GB FUP. Distinct from NEW Unlimited Turbo announced January 2026.'],{downloadMbps:1000,uploadMbps:300,dataOffering:'Unlimited with 5000 GB FUP threshold'}),
  discontinued('old-unlimited-flash-10','Unlimited Flash 10','FLASH','2026-01-01',null,
    ['Daily first 10 GB at normal speed then 1 Mbps as described in legacy special plan; older source contains two rentals requiring verification.']),
  discontinued('old-unlimited-flash-25','Unlimited Flash 25','FLASH','2026-01-01',null,
    ['Daily first 25 GB at normal speed then 1 Mbps as described in legacy special plan; older source contains two rentals requiring verification.']),
  ...(['Web Family Plus','Web Family Active','Web Family Xtra','Web Booster','Web Pro','Web Master',
       'Web Champ','Web Life','Web Inspire','Web Premier'] as const).map(name =>
    discontinued('old-volume-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,'VOLUME_BASED','2025-01-01',null,
       ['Volume-based FTTH plan; historical matrix has multiple rental/quota variants. Exact variant-specific billing amounts require confirmation.'])),
  ...(['Fiber Any Blaze','Fiber Any Spike','Fiber Any Storm','Fiber Any Glam',
       'Fiber Any Delight','Fiber Any Xtreme'] as const).map(name =>
    discontinued('old-anytime-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,'ANYTIME','2025-01-31',null,
      ['Historical anytime plan. The document lists continuing subscriptions but no new sales, migrations or changes after withdrawal.'])),
  ...([['Fibre Unlimited 10','2025-01-31'],['Fibre Unlimited 25','2025-01-31'],
       ['Fibre Unlimited 50','2025-01-31']] as const).map(([name,date]) =>
    discontinued('old-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,'LEGACY_SPEED',date,null,
       ['Residential historic bandwidth-based unlimited plan. Legacy rental variants require confirmation.']))
];

export const FIBRE_CATALOG_REVIEW = {
  sourceStatus: 'Reference catalog — requires tariff owner validation',
  currentAvailabilityVerified: false,
  historicalStatusVerified: true,
  effectiveFrom: '2026-01-01',
  notes: [
    'New = appeared in source material announcing the lineup from 1 January 2026.',
    'Old = specifically marked as discontinued for NEW SALES in the supplied SharePoint page; existing customers may retain service.',
    'Unlimited Turbo exists as a new January 2026 plan AND an older speed-based plan; versioned separately.',
    'New 2026 plans have published 100/50, 200/100, 200/200, 500/200, 750/250 and 1000/300 Mbps bandwidths.',
    'Do not infer that every package absent from the new list is discontinued.',
    'Prices are pre-tax monthly rentals in the 2026 application form.',
    'Composite rates are user-supplied; tax-inclusive totals are indicative only.',
    'Speed and FUP details come from user-provided full SharePoint text. Other unverified legacy fees are intentionally omitted.'
  ]
} as const;
