/** FTTH other charges from a user-supplied SharePoint Knowledge Hub page.
 * Amounts in LKR; historical crossed-out values retained for audit.
 * Source dates are policy dates, not proof of currently available tariffs.
 */
export type FtthOtherCharge = {
  id: string;
  label: string;
  amountLkr: number;
  previousAmountsLkr?: number[];
  sourceEffectiveDate: string;
  condition?: string;
  notes?: string[];
};
export const FTTH_OTHER_CHARGES = {
  title: 'Other Charges – FTTH',
  source: 'User-provided SharePoint Knowledge Hub: Other Charges – FTTH',
  sourceDateVerified: false,
  currentBillingVerified: false,
  relocation: [
    {
      id:'same-building',label:'Fibre Single Play relocation — same address / building',
      amountLkr:4000,sourceEffectiveDate:'2025-11-18',
      condition:'Applicable up to 500 m from DP'
    },
    {
      id:'different-address',label:'Fibre Single Play relocation — different address',
      amountLkr:5000,sourceEffectiveDate:'2025-11-18',
      condition:'Applicable up to 500 m from DP'
    },
    {
      id:'additional-distance',label:'Additional distance beyond 500 m from FDP (per additional 100 m)',
      amountLkr:4900,previousAmountsLkr:[2900],sourceEffectiveDate:'2022-08-01',
      condition:'Charged per additional 100 m once distance exceeds 500 m. Rounding of partial 100 m not specified in source.'
    },
  ] satisfies FtthOtherCharge[],
  support: [
    {id:'ont-reconfiguration',label:'ONT Re-Configuration Support',amountLkr:500,sourceEffectiveDate:'2023-07-06'},
    {id:'standard-wiring',label:'Re-arrangement of standard wiring setup',amountLkr:500,sourceEffectiveDate:'2023-07-06'}
  ] satisfies FtthOtherCharge[],
  reconnection: [
    {id:'soft-reconnection',label:'Soft Reconnection / Reconnection with ONT collection or materials',
     amountLkr:3000,previousAmountsLkr:[2500],sourceEffectiveDate:'2025-01-22',
     condition:'Scope wording combines soft reconnection, ONT collection after disconnection and materials/accessory requirements; verify scenario-specific billing with policy owner.'}
  ] satisfies FtthOtherCharge[],
  damageClaims: {
    effectiveFromReference:'2022-11-29',
    ont:[
      {id:'ont-complete-set',label:'FTTH ONT — Complete Set',amountLkr:5300,previousAmountsLkr:[11000,3000]},
      {id:'ont-unit-only',label:'FTTH ONT — Unit Only',amountLkr:4300,previousAmountsLkr:[10000,2500]},
      {id:'fiber-patch-cord',label:'Fibre Patch Cord',amountLkr:650,previousAmountsLkr:[500]},
      {id:'ont-adaptor',label:'ONT Power Adaptor / Charger',amountLkr:950,previousAmountsLkr:[550]},
    ],
    cordlessPhone:[
      {id:'cordless-complete-set',label:'Cordless Phone — Complete Set',amountLkr:3500},
      {id:'cordless-handset',label:'Cordless Phone — Handset',amountLkr:2000},
      {id:'cordless-base',label:'Cordless Phone — Base Unit',amountLkr:2000},
      {id:'double-rosette-cord',label:'Double Rosette Cord',amountLkr:100},
      {id:'cordless-adaptor',label:'Cordless Phone Power Adaptor / Charger',amountLkr:550}
    ],
    notes:'Applicable to customer-responsible CPE damage. Old struck-through amounts are preserved only for reference; the latest supplied values are shown separately.',
    circulars:[
      {label:'Revision of CPE Damage Claim Charges',url:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/Shared%20Documents/Forms/AllItems.aspx?id=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup/Revision%20of%20%20CPE%20Damage%20Claim%20Charges%20-%20circular.pdf&viewid=f85720f1-07a8-48b6-be78-153e3e326686&parent=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup'},
      {label:'Tariff Circular SLT/Tariff-2022/11',url:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/Shared%20Documents/Forms/AllItems.aspx?id=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup/Tariff%20Circular%20No.%20SLT_Tariff%20-%202022-11.pdf&viewid=f85720f1-07a8-48b6-be78-153e3e326686&parent=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup'}
    ]
  },
  notes:[
    'All charges transcribed from the supplied internal SharePoint page, not independently validated against current SLT billing.',
    'FTTH relocation distance wording alternates between DP and FDP in source; verify engineering policy before applying distance charges.',
    'No fault-reporting, dispatch or trouble-ticket instructions belong in this commercial charge reference.'
  ]
} as const;
