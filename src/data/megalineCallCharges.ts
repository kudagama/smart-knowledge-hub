/**
 * Megaline call-charge reference transcribed from user-supplied SharePoint
 * "Megaline - Calling Charges" (published 04 Nov 2024).
 * These are historical/source-reference rates, NOT a verified current price list.
 */
const baseA=[
  {category:'Home',period:'Active hours',single:{on:1.90,off:2.90},double:{on:1.70,off:2.70},triple:{on:1.50,off:2.50}},
  {category:'Home',period:'Leisure hours',single:{on:1.50,off:2.00},double:{on:1.50,off:2.00},triple:{on:1.50,off:2.00}},
  {category:'Office',period:'Up to 3rd minute',single:{on:1.90,off:2.90},double:{on:1.70,off:2.70},triple:{on:1.50,off:2.50}},
  {category:'Office',period:'Beyond 3rd minute',single:{on:1.50,off:2.00},double:{on:1.50,off:2.00},triple:{on:1.50,off:2.00}}
] as const;
const baseB=[
  {category:'Home',period:'Active hours',single:{on:1.90,off:2.90},double:{on:1.70,off:2.70},triple:{on:1.50,off:2.50}},
  {category:'Home',period:'Leisure hours',single:{on:1.00,off:2.00},double:{on:1.00,off:2.00},triple:{on:1.00,off:2.00}},
  {category:'Office',period:'Up to 3rd minute',single:{on:1.90,off:2.90},double:{on:1.70,off:2.70},triple:{on:1.50,off:2.50}},
  {category:'Office',period:'Beyond 3rd minute',single:{on:1.00,off:2.00},double:{on:1.00,off:2.00},triple:{on:1.00,off:2.00}}
] as const;
export const MEGALINE_CALL_CHARGES = {
  name:'Megaline — Calling Charges',
  source:'User-provided SharePoint Knowledge Hub: Megaline - Calling Charges',
  sourcePublished:'2024-11-04',
  currentTariffVerified:false,
  rateUnits:'The A/B screenshot headings show charges in rupees; no further unit specification is provided.',
  planA: {
    title:'Calling Charges (A) — TRC Floor Rates',
    effectiveFrom:'2017-01-20',
    status:'2017_REFERENCE',
    homeOnNetFreeMinutes:100,
    rows:baseA
  },
  planB: {
    title:'Calling Charges (B)',
    effectiveUntil:'2017-01-19',
    status:'OLD',
    rows:baseB
  },
  timeBandsAB:{
    active:['Monday–Friday 07:00–19:00','Saturday 07:00–14:00'],
    leisure:['Monday–Friday 00:00–07:00 and 19:00–24:00','Saturday 00:00–07:00 and 14:00–24:00','Sunday & public holidays: full day']
  },
  migration: {
    feeLkr:500,
    sourceDescription:'Existing Megaline customers can migrate to the calling-charge plans A & B for Rs. 500, per the supplied 2024 page. Current eligibility and available plans require verification.',
    note:'The same source says new customers cannot select the old plan C. It does not prove that all of A/B remain open to new enrollments in 2026.'
  },
  planC: {
    title:'Calling Charges (C) — Rs. 345 rental customer',
    status:'OLD_NOT_FOR_NEW_CUSTOMERS',
    historicalRentalLkr:345,
    successfulCallStartupFeeLkr:1.50,
    billPerSecond:true,
    categories:[
      {id:'slt-local',name:'SLT–SLT Local',peak:2.80,offPeak:1.40,discount:0.50},
      {id:'slt-national',name:'SLT–SLT National',peak:4.00,offPeak:2.00,discount:0.50},
      {id:'fixed-local',name:'SLT–Other Fixed Local',peak:3.20,offPeak:1.60,discount:0.50},
      {id:'fixed-national',name:'SLT–Other Fixed National',peak:4.60,offPeak:2.30,discount:0.50},
      {id:'mobile',name:'SLT–Mobile',peak:4.60,offPeak:2.30,discount:0.50},
      {id:'dial-up',name:'Internet Dial-up Access',peak:1.40,offPeak:0.70,discount:0.25}
    ],
    discountTerms:[
      'Call charges up to Rs. 400: 100% discount on call charges (source reference).',
      'Call charges above Rs. 400: Rs. 400 discount on call charges.'
    ],
    extraServices:[
      'SLT PLUS: free for Megaline Business and Platinum; residential rental Rs. 75 (historical).',
      'CLI: free for Gold and Platinum; old-customer rental Rs. 50 (historical).',
      'SMS: free for Platinum; other-customer rental Rs. 25 (historical).'
    ],
    timeBands: {
      peak:['Monday–Friday 07:00–18:00','Saturday 07:00–14:00'],
      economy:['Monday–Friday 05:00–07:00 and 18:00–21:00','Saturday 05:00–07:00 and 14:00–21:00','Sunday & public holidays 05:00–21:00'],
      discount:['Every day 21:00–24:00 and 00:00–05:00']
    }
  },
  notes:[
    'Plan A is shown as effective from 20 January 2017; that does not establish its currently billed rate.',
    'Plan B is explicitly historical (before 20 January 2017).',
    'Plan C is a legacy plan and source says it is not selectable by new customers.',
    'No fault reporting, troubleshooting or trouble-ticket information is included.'
  ]
} as const;
