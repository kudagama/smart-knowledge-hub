/** FTTH PEO TV reference policy, transcribed from user-provided SharePoint content.
 * Customer-facing charges require authorized confirmation of tax and effective dates.
 */
export const PEO_TV_POLICY = {
  source: 'User-provided SharePoint: FTTH PEOTV Packages',
  reviewedAt: '2026-12-02',
  newConnectionFee: { amountLkr: 10990, appliesTo: 'New PEO TV connection', source: 'User-supplied new connection price', taxStatus: 'Not specified', note: 'Confirm whether the amount includes taxes and when it takes effect before quoting.' },
  startupFee: { amountLkr: 10000, appliesTo: 'Existing FTTH customers', effectiveFromAsProvided: '05/17/2026', note: 'Source gives date in MM/DD/YYYY; confirm with policy owner before quoting.' },
  commitment: { months: 12 },
  earlyTermination: { amountLkr: 2500, basis: 'per additional package', note: 'Source states Rs. 2,500 per additional package. Verify applicability and calculation before quoting.' },
  additionalHdPack: { channels: 4, monthlyRentalLkr: 200, optional: true,
    channelsListed: [
      {name:'Animal Planet HD',number:130},
      {name:'TLC HD',number:131},
      {name:'Luxe TV HD',number:132},
      {name:'Fashion TV HD',number:133}
    ],
    referenceUrl: 'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/SitePages/HD-Channel-Information.aspx?Mode=Edit',
    note: 'A-la-carte bouquet charges unchanged per the supplied SharePoint reference.'
  },
  endedPromotion: { endedOn:'2021-09-30', channels:[
    {name:'HBO Signature',number:134},
    {name:'HBO Hits',number:135},
    {name:'HBO Family',number:136},
    {name:'KBS World',number:137}
  ], note:'Free promotional offer ended; do not present these as free current benefits.' },
  starSports: { monthlyRentalLkr:150, channels:[143,144], note:'Source lists Star Sports HD bouquet with two channels; confirm active availability.' },
  aLaCarte: [{channel:146,amountLkr:50},{channel:147,amountLkr:50},{channel:144,amountLkr:90},{channel:141,amountLkr:40},{channel:142,amountLkr:125},{channel:143,amountLkr:90}],
  siyathaHd: {name:'Siyatha TV HD',channel:145,freeFor:'All Smartline customers',includedInHdPack:false},
  additionalConnections: {
    maximumAdditional:2, maximumTotalIncludingPrimary:3,
    standardOneTimeLkr:4990, feeEffectiveFrom:'2022-11-01',
    secondaryIds:['IPTV<10 digit telephone number>_2','IPTV<10 digit telephone number>_3'],
    usePrimaryPhoneWhenTwoVoiceLines:true,
    deletionOrder:'Delete secondary PEO TV services before the primary service.',
    disallowedStaffPackages:true,
    disallowedViaSmartline:['Peo Uthayam'],
    obsoleteRegionalPromotion:{amountLkr:3000,status:'EXPIRED / STRUCK THROUGH'},
    chargesSubjectToTaxes:true
  },
  additionalConnectionDiscounts: [
    {discountPercent:30,packages:['PEO Silver Plus','PEO Gold','PEO Entertainment','PEO Platinum','PEO Titanium']},
    {discountPercent:15,packages:['PEO Silver','PEO Unnatham']}
  ],
  policyNotes:[
    'VOD and a-la-carte channel subscriptions incur additional charges.',
    'Additional connections are created under the primary Smartline number.',
    'Standard monthly rentals of PEO TV packages require separate published price list and government tax verification.'
  ],
  packageCatalogUrl:'https://www.slt.lk/en/personal/peo-tv/packages-and-charges'
} as const;
