/** FTTH PEO TV reference policy, transcribed from user-provided SharePoint content.
 * Customer-facing charges require authorized confirmation of tax and effective dates.
 */
export const PEO_TV_POLICY = {
  source: 'User-provided SharePoint: FTTH PEOTV Packages',
  reviewedAt: '2026-12-02',
  // Upgrade for an EXISTING Fibre / Megaline connection (not a new line).
  upgradeCharges: [
    {
      id: 'existing-fibre-megaline-peo-tv-upgrade',
      name: 'PEO TV – Existing Fibre / Existing Megaline',
      appliesTo: ['Existing Fibre','Existing Megaline'],
      services: ['PEO TV'],
      cpe: ['Fibre ONT / ADSL Router','PEO TV STB'],
      amountLkr: 10990,
      reference: 'Upgrade Charge',
      circularNumber: 'SLT/Tariff-2026/05',
      circularUrl: 'https://sltcomlk.sharepoint.com/:b:/s/KnowledgeHub/IQD7XcloAl5OS5j8MCrQJ3NLAUFuspKGaRBNI2YYQwwANtg?e=t0TtK5',
      productInfoDate: '2026-07-06',
      productInfoUrl: 'https://sltcomlk.sharepoint.com/:i:/s/KnowledgeHub/IQA7yO0NkDXBTZg_3M0OmzAxAUg__FXHMesBc9nkYjL5c8g?e=wO7Jsg',
      taxStatus: 'Tax inclusion not specified in supplied upgrade table',
      notes: 'This is an upgrade charge for an EXISTING line, not a PEO TV new-connection fee. For Existing Fibre this is the current source-confirmed startup fee per user correction. The older Rs. 10,000 SharePoint startup figure is kept only as superseded history.'
    }
  ],
  newConnectionCharges: [
    {
      id:'fibre-triple-play', name:'Fibre Triple Play – PEO TV',
      services:['Voice','Broadband','PEO TV'],
      cpe:['Fibre ONT','PEO TV STB','Telephone'],
      amountLkr:12500, type:'FIBRE', reference:'New connection',
    },
    {
      id:'fibre-double-play', name:'Fibre Double Play – PEO TV',
      services:['Voice','PEO TV'],
      cpe:['Fibre ONT','PEO TV STB','Telephone'],
      amountLkr:12500, type:'FIBRE', reference:'New connection',
    },
    {
      id:'fibre-1gbps-triple-play', name:'1 Gbps Fibre Triple Play – PEO TV',
      services:['Voice','Broadband','PEO TV'],
      cpe:['Fibre ONT','PEO TV STB','Telephone'],
      amountLkr:20000, type:'FIBRE',
      eligiblePackages:['PEO Family','PEO Entertainment','PEO Gold','PEO Platinum','PEO Titanium'],
      reference:'New connection',
    },
    {
      id:'megaline-double-play', name:'Megaline Double Play – PEO TV',
      services:['Telephone','PEO TV'],
      cpe:['PEO TV STB','ADSL Router','Telephone'],
      amountLkr:15000, type:'MEGALINE', reference:'New connection',
    },
    {
      id:'megaline-triple-play', name:'Megaline Triple Play – PEO TV',
      services:['Telephone','Broadband','PEO TV'],
      cpe:['PEO TV STB','ADSL Router','Telephone'],
      amountLkr:15000, type:'MEGALINE', reference:'New connection',
    }
  ],
  newConnectionChargesSource: 'User-provided SharePoint PEO TV Connection Charges table',
  newConnectionTaxStatus: 'Not explicitly specified in provided connection charge table; confirm tax inclusion and current applicability before quoting.',
  startupFee: {
    amountLkr: 10990,
    appliesTo: 'Existing Fibre (FTTH) customers adding PEO TV',
    circularNumber: 'SLT/Tariff-2026/05',
    productInfoDate: '2026-07-06',
    supersededReference: { amountLkr: 10000, effectiveFromAsProvided: '05/17/2026' },
    note: 'User clarified Rs. 10,990 is the Existing Fibre startup/PEO TV upgrade charge. Rs. 10,000 was a prior SharePoint reference; do not quote as current. Confirm tax treatment.'
  },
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
    primaryId:'IPTV<10 digit telephone number>',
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
  installmentOffer: {
    id: 'PDVS-PEO-PM25-02',
    title: 'New Installment Plan for PEOTV',
    status: 'EXPIRED',
    validUntil: '2026-07-06',
    eligibility: ['Existing FTTH customers','Existing Copper customers'],
    totalReferencePriceLkr: 6990,
    installmentCount: 3,
    installmentAmountLkr: 2330,
    conditionsApply: true,
    options: [
      {medium:'FTTH',offer:'Standard Offer',existingPriceLkr:6990,installments:3,amountPerInstallmentLkr:2330},
      {medium:'FTTH',offer:'Loyalty Offer 1',existingPriceLkr:6990,installments:3,amountPerInstallmentLkr:2330},
      {medium:'Copper',offer:'Standard Offer',existingPriceLkr:6990,installments:3,amountPerInstallmentLkr:2330}
    ],
    circularUrl:'https://sltcomlk.sharepoint.com/:b:/s/KnowledgeHub/ERIr8N6LmyJPn6N3s8ISF2YBzJSoDH2mVy5P8LWAD4SphQ?e=jwdshB',
    productInfoUrl:'https://sltcomlk.sharepoint.com/:i:/s/KnowledgeHub/IQB7aD-dTe9WSKQh3hTY-5ptAbU-fD0tMYA3Zt2cPCzCO9c?e=jQXSFO',
    notes:'Offer expired 6 July 2026. Do not promote unless renewed by a later authorized circular. The Rs. 6,990 legacy installment offer is distinct from the 2026 Rs. 10,990 upgrade tariff.'
  },
  peoTvApp: {
    name:'PEOTV TV App for Android and Google Smart TV',
    eligibleExistingCustomers:['SLT-MOBITEL Fibre (FTTH)','4G LTE'],
    startupFeeLkr:0,
    status:'SOURCE_CLAIM_REVALIDATION_REQUIRED',
    notes:'Zero start-up fee applies to the TV App service described in the supplied reference; not to physical PEO TV connections or STB installations.'
  },
  serviceFeatures: [
    {name:'Live TV',description:'More than 90 local and international channels in the source reference; actual channel lineup depends on package.'},
    {name:'SVOD',description:'Subscription video-on-demand movie packs; selections refreshed monthly.'},
    {name:'Catch-Up TV',description:'Up to 48 hours of catch-up content; availability varies by programme and channel.'},
    {name:'MOD',description:'Music on Demand library.'},
    {name:'VOD',description:'Video on Demand movies across Sinhala, English, Tamil, Hindi, Malayalam and Telugu.'},
    {name:'TVOD',description:'TV on Demand for earlier TV programmes.'},
    {name:'Rewind TV',description:'Pause, rewind and fast-forward on TSTV-enabled channels.'},
    {name:'Start Over TV',description:'Restart the current programme on selected channels.'},
    {name:'Parental Control',description:'Restrict or hide unsuitable channels, programmes and movies.'},
    {name:'Favourites',description:'Personalized favourite channel lists.'},
    {name:'TV Guide',description:'Programme titles, images, synopsis and lineup.'},
    {name:'Rain Proof',description:'Source-listed description of viewing reliability; not a technical service-level guarantee.'}
  ],
  additionalTerms: {
    commitmentMonths:12,
    earlyTerminationFeeLkr:2500,
    downgradeFeeLkr:500,
    upgradeFeeLkr:0,
    peoTvTaxReferencePercent:42.02,
    taxReferenceEffectiveFrom:'2024-01-01',
    taxRateVerificationRequired:true,
    tstVRentalLkr:0,
    taxReferenceUrl:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/SitePages/TAXES-%26-LEVIES.aspx',
    notes:'42.02% is a historical 1 Jan 2024 reference, not verified as the current applicable tax rate.'
  },
  packageCatalogUrl:'https://www.slt.lk/en/personal/peo-tv/packages-and-charges'
} as const;
