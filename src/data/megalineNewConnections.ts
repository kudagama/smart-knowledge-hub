/**
 * Megaline (Copper) New Connections — source-transcribed reference.
 * Original user-provided SharePoint page has ambiguous "7th November onwards"
 * with no year. No publication year is inferred.
 * Dates 02/05/2024 in the source are preserved without resolving month/day.
 * The 42.02% and 23.50% figures are historical source-listed component rates,
 * NOT current tax certification or a single blended invoice tax rate.
 */
export const MEGALINE_NEW_CONNECTIONS = {
  title:'Megaline — New Connections',
  source:'User-provided SharePoint Knowledge Hub: Megaline - New Connections',
  currentTariffsVerified:false,
  paymentPolicy:{
    text:'New connection charges must be paid at the counter and will not be added to the bill.',
    updatedDateAsProvided:'02/05/2024',
    dateInterpretation:'Ambiguous day/month format in source; not interpreted'
  },
  priceRevision:{label:'7th November onwards',yearConfirmed:false},
  oldChargesUrl:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/SitePages/Megaline-Old-Charges.aspx',
  packages:[
    {id:'single-play',name:'Single Play',services:'Telephone',equipment:'Telephone; no router specified',
      chargeWithoutTaxLkr:12500,sourceTotalWithTaxesLkr:17752,previousChargeWithoutTaxLkr:8500,previousTotalWithTaxesLkr:11765,relocationLkr:10000,previousRelocationLkr:3600},
    {id:'double-play-bb',name:'Double Play — Broadband',services:'Telephone + Broadband',equipment:'Without router',
      chargeWithoutTaxLkr:12500,sourceTotalWithTaxesLkr:17752,previousChargeWithoutTaxLkr:3500,previousTotalWithTaxesLkr:4845,relocationLkr:10000,previousRelocationLkr:3600},
    {id:'double-play-tv',name:'Double Play — PEO TV',services:'Telephone + PEO TV',equipment:'Free router + STB',
      chargeWithoutTaxLkr:15000,sourceTotalWithTaxesLkr:21303,previousChargeWithoutTaxLkr:8000,previousTotalWithTaxesLkr:11075,relocationLkr:12000,previousRelocationLkr:4800},
    {id:'triple-play',name:'Triple Play',services:'Telephone + Broadband + PEO TV',equipment:'Free router + STB',
      chargeWithoutTaxLkr:15000,sourceTotalWithTaxesLkr:21303,previousChargeWithoutTaxLkr:8000,previousTotalWithTaxesLkr:11075,relocationLkr:12000,previousRelocationLkr:4800},
    {id:'single-play-freedom',name:'Single Play Freedom',services:'Telephone + free 2GB data bundle',equipment:'Router purchased separately',
      introducedOn:'2023-02-24',chargeWithoutTaxLkr:12500,sourceTotalWithTaxesLkr:17752,previousChargeWithoutTaxLkr:8500,previousTotalWithTaxesLkr:null,relocationLkr:null,previousRelocationLkr:null},
    {id:'double-play-pv-freedom',name:'Double Play (PV) Freedom',services:'Telephone + PEO TV + free 2GB data bundle',equipment:'Free router + STB',
      introducedOn:'2023-02-24',chargeWithoutTaxLkr:15000,sourceTotalWithTaxesLkr:21303,previousChargeWithoutTaxLkr:8000,previousTotalWithTaxesLkr:null,relocationLkr:null,previousRelocationLkr:null}
  ],
  freedomConditions:[
    'Single Play Freedom: customer must purchase the router separately.',
    'SLT staff configure Wi-Fi when completing customer premises installation.',
    'Extra data: Rs. 100 per additional 1 GB (source reference).',
    'Happy Day and Data Gifting were not applicable at the time of the source.',
    'Eligible add-ons listed: Youth, Messenger, LMS Max, YouTube, Meet Lite, LMS Lite, Gamer Lite, Meet Max and PEOTV Go.',
    'SLT Go was struck through and should not be promoted as an active inclusion.',
    'One-year commitment applies for termination, not promotional upgrades.',
    'Promotional upgrades from Megaline Freedom to Double/Triple Play are subject to current eligibility and approved service channels.',
    'Voice rental options: Home Single Play My Phone and Home Single Play (SLT Phone).'
  ],
  // Component-level taxation per supplied document (historical reference).
  taxReference:{
    sourceSectionDate:'2022-06-04',
    currentTaxVerified:false,
    historicalStruckThroughRates:{voiceAndPeoTvPercent:38.41,broadbandPercent:20.36},
    displayedRates:{voiceAndPeoTvPercent:42.02,broadbandPercent:23.50},
    headers:['Access Bearer','Broadband Rental','PEO TV Rental','Voice Usage','Broadband Usage','PEO TV Usage'],
    rows:[
      {id:'single-play-voice',name:'Single Play (V only)',rates:[42.02,null,null,42.02,null,null]},
      {id:'double-play-bb',name:'Double Play (V + BB)',rates:[42.02,23.50,null,42.02,23.50,null]},
      {id:'double-play-tv',name:'Double Play (V + PEO TV)',rates:[42.02,null,42.02,42.02,null,42.02]},
      {id:'triple-play',name:'Triple Play (V + BB + PEO TV)',rates:[42.02,23.50,42.02,42.02,23.50,42.02]}
    ],
    oldTaxHistoryUrl:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/SitePages/TAX-OLD-HISTORY.aspx'
  },
  billingCycles:[
    {registration:'1st–7th',billDay:'8th of month'},
    {registration:'8th–15th',billDay:'16th of month'},
    {registration:'16th–23rd',billDay:'24th of month'},
    {registration:'24th–30th/31st',billDay:'1st of following month'}
  ],
  billingCycleChange:'Bill date may be changed via written customer consent at the RTOM office.',
  myPhone:{
    name:'My Phone (Customer-Owned Equipment)',
    commitmentMonths:12,
    packageReference:[
      {id:'myphone-single',name:'Single Play with My Phone',chargeLkr:12500,previousChargeLkr:8500},
      {id:'myphone-bb',name:'Double Play BB with My Phone',chargeLkr:12500,previousChargeLkr:3500},
      {id:'myphone-tv',name:'Double Play PEO TV with My Phone',chargeLkr:15000,previousChargeLkr:8000},
      {id:'myphone-triple',name:'Triple Play with My Phone',chargeLkr:15000,previousChargeLkr:8000}
    ],
    firstLineRentalLkr:250,
    firstLineFreeOnNetMinutes:50,
    rentalEffectiveOn:'2022-09-05',
    earlyTermination:{
      singlePlay:'Rs. 416 × number of remaining months',
      doublePlayBroadband:'Rs. 416 × remaining months + Rs. 200 × remaining months (BB)',
      doublePlayPeoTv:'Rs. 416 × remaining months + Rs. 2,500 (PEO TV)',
      triplePlay:'Rs. 416 × remaining months + Rs. 200 × remaining months (BB) + Rs. 2,500 (PEO TV)'
    },
    restrictions:[
      'Package downgrades are not allowed within the one-year commitment period.',
      'Double and Triple Play customers must choose eligible broadband and/or PEO TV plans.',
      'Broadband and PEO TV startup fees are listed as free in this My Phone reference.',
      'Standard call charges apply; verify the current voice tariff.'
    ],
    sourceDistanceRule:{withinMeters:500,additionalDistancePer100mLkr:2900,sourceSince:'2022-06-17',
      note:'Megaline/My Phone-specific source reference; do not substitute newer FTTH-specific distance fees without verification.'},
    documentsUrl:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/SitePages/Required-Documents-for-a-new-connection.aspx',
    migrationMatrixUrl:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/SitePages/Migrati.aspx'
  },
  notes:[
    'Commercial reference only; confirmation of current price and taxes is required.',
    '7th November revision year is not specified in the supplied passage.',
    'Totals including taxes are reproduced as written, not recalculated.',
    'No fault reporting, troubleshooting or ticket-dispatch information is published on this page.'
  ]
} as const;
