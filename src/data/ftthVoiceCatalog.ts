/** FTTH Voice tariff reference based on the supplied SharePoint page text.
 * This is a historical/reference catalog, not a verified live tariff feed.
 * STRUCK THROUGH source prices are represented only as oldPriceLkr.
 */
export const FTTH_VOICE_REFERENCE = {
  source: 'User-provided FTTH Voice Packages SharePoint page text (exact page URL not supplied)',
  sourceNote: 'User-supplied FTTH Voice Packages SharePoint page transcription',
  verifiedCurrentRates: false,
  voiceRentalsEffectiveFrom: '2022-09-05',
  packages: [
    {id:'double-triple', name:'Double Play / Triple Play', status:'REFERENCE', rental:{residential:515,business:750},
      previousRental:{residential:430,business:630},onNetFree:{residential:'100 minutes',business:'Not applicable'},
      valueAddedServices:['CLI','Call Forwarding','Call Waiting','Three-party Conferencing','Absentee Service','Abbreviated Dialling']},
    {id:'second-line',name:'2nd Voice Line',status:'REFERENCE',rental:{residential:240,business:240},
      previousRental:{residential:200,business:200},onNetFree:{residential:'100 minutes',business:'Not applicable'},valueAddedServices:['Relevant VAS bundle']},
    {id:'myphone-first-old',name:'My Phone 1st Line — Old Rental',status:'OLD',rental:{residential:325,business:null},
      previousRental:{residential:270,business:null},onNetFree:{residential:'50 on-net minutes',business:'Not applicable'},valueAddedServices:['Relevant VAS bundle']},
    {id:'myphone-first-new',name:'My Phone 1st Line — New Rental',status:'REFERENCE',rental:{residential:430,business:null},
      previousRental:{residential:390,business:null},onNetFree:{residential:'Rs. 390 worth of on-net calls',business:'Not applicable'},valueAddedServices:['Relevant VAS bundle']},
    {id:'myphone-second-old',name:'My Phone 2nd Line — Old Rental',status:'OLD',rental:{residential:50,business:null},
      previousRental:{residential:40,business:null},onNetFree:{residential:'50 on-net minutes',business:'Not applicable'},valueAddedServices:['Relevant VAS bundle']},
    {id:'myphone-second-new',name:'My Phone 2nd Line — New Rental',status:'REFERENCE',rental:{residential:190,business:null},
      previousRental:{residential:160,business:null},onNetFree:{residential:'Rs. 160 worth of on-net calls',business:'Not applicable'},valueAddedServices:['Relevant VAS bundle']},
    {id:'single-play',name:'Single Play',status:'REFERENCE',rental:{residential:430,business:750},previousRental:{residential:null,business:null},
      onNetFree:{residential:'Usage commitment: Rs. 1,070',business:'Usage commitment: Rs. 750'},
      valueAddedServices:['Revenue commitment: Rs. 1,500 (both residential and business)']}
  ],
  callCharges: {
    effectiveFrom:'2017-01-20', status:'HISTORICAL_REFERENCE',
    // Exact layout verified against user-supplied screenshot:
    // DOUBLE PLAY: Residential Active/Leisure; Business up to/beyond 3rd minute.
    // TRIPLE PLAY: Residential Active/Leisure; Business up to/beyond 3rd minute.
    onNet: {
      doublePlay:{residential:{active:1.70,leisure:1.50},business:{firstThreeMinutes:1.70,afterThreeMinutes:1.50}},
      triplePlay:{residential:{active:1.50,leisure:1.50},business:{firstThreeMinutes:1.50,afterThreeMinutes:1.50}}
    },
    offNet: {
      doublePlay:{residential:{active:2.70,leisure:2.00},business:{firstThreeMinutes:2.70,afterThreeMinutes:2.00}},
      triplePlay:{residential:{active:2.50,leisure:2.00},business:{firstThreeMinutes:2.50,afterThreeMinutes:2.00}}
    },
    activeHours:['Monday–Friday 07:00–19:00','Saturday 07:00–14:00'],
    leisureHours:['Monday–Friday 00:00–07:00 and 19:00–24:00','Saturday 00:00–07:00 and 14:00–24:00','Sunday and public holidays: all day'],
    caveat:'Historical call rates as of 20 Jan 2017; the source image does not state the charging unit. Check current tariff, units and billing rules before quoting.'
  },
  unlimitedVoicePackages: [
    {id:'home-myphone-1',name:'Unltd Home My Phone 1st Line',rentalLkr:747,phoneClass:'Customer',serviceOrders:['CREATE','MODIFY'],customerGroup:'Residential',line:1},
    {id:'home-myphone-2',name:'Unltd Home My Phone 2nd Line',rentalLkr:747,phoneClass:'Customer',serviceOrders:['CREATE','MODIFY'],customerGroup:'Residential',line:2},
    {id:'home-slt-1',name:'Voice Unltd Home SLT Phone 1st Line',rentalLkr:902,phoneClass:'SLT',serviceOrders:['MODIFY'],customerGroup:'Residential',line:1},
    {id:'home-slt-2',name:'Voice Unltd Home SLT Phone 2nd Line',rentalLkr:902,phoneClass:'SLT',serviceOrders:['MODIFY'],customerGroup:'Residential',line:2},
    {id:'office-slt-1',name:'Voice Unltd Office SLT Phone 1st Line',rentalLkr:902,phoneClass:'SLT',serviceOrders:['CREATE','MODIFY'],customerGroup:'Business',line:1},
    {id:'office-slt-2',name:'Voice Unltd Office SLT Phone 2nd Line',rentalLkr:902,phoneClass:'SLT',serviceOrders:['CREATE','MODIFY'],customerGroup:'Business',line:2}
  ],
  eligibility: {
    residential:['Individual Residencies','Government Official Residencies','SLT Official Residencies','Diplomats & Delegates'],
    business:['Individual Business','Individual Micro Business','Small Business','Regional SME','Registered Micro Business']
  },
  unlimitedVoiceBenefits:['Unlimited calls to any network','Postpaid','No usage-minute cap','Keep existing number and phone','No commitment period','Source describes high-quality, secure calling'],
  serviceApplicability:{singlePlayVoice:false,doublePlayBroadband:true,doublePlayTV:true,triplePlay:true},
  migration:{myPhoneRequiredFrom:'2021-08-01',description:'My Phone package mandatory for Megaline (Copper) to Fibre migrations according to 2021 SharePoint notice.'},
  references:{
    callForwarding:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/Shared%20Documents/Forms/AllItems.aspx?id=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup/FTTH%20call%20forwarding.pdf',
    migration:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/Shared%20Documents/Forms/AllItems.aspx?id=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup/My%20Phone%20package%20mandatory%20for%20Megaline%20to%20Fibre%20Migrations.pdf',
    voiceVAS:'https://sltcomlk.sharepoint.com/sites/KnowledgeHub/Shared%20Documents/Forms/AllItems.aspx?id=/sites/KnowledgeHub/Shared%20Documents/Chathurani/From%20Old%20KH/Old%20KH%20Backup/VAS%20Bundle%20Restructuring.pdf'
  }
} as const;
