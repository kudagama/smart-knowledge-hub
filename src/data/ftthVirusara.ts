/** FTTH Virusara Varapprasada reference, transcribed from the user-provided
 * SharePoint screenshot. This is not a verified current commercial tariff.
 * Note: the screenshot explicitly says PREVIOUS Virusara price plans ended,
 * NOT that this pictured revision was discontinued.
 */
export const FTTH_VIRUSARA = {
  name:'FTTH Virusara Varapprasada',
  source:'User-provided SharePoint screenshot: FTTH Virusara Varapprasada',
  status:'REFERENCE_REQUIRES_VERIFICATION',
  packageInitiationCharges:[
    {id:'triple-play',name:'Triple Play',amountLkr:8000,cpe:['ONT','STB']},
    {id:'double-play-tv',name:'Double Play TV',amountLkr:8000,cpe:['ONT','STB']},
    {id:'double-play-bb',name:'Double Play BB',amountLkr:8000,cpe:['ONT']}
  ],
  callCharges:{onNetLkr:1.50,offNetLkr:2.00,rateUnit:'Not stated in source screenshot'},
  earlyTermination:{
    minimumCommitmentMonths:12,
    ftthVoicePerRemainingMonthLkr:1000,
    peoTvOneTimeLkr:2500
  },
  conditions:[
    'Standard My Phone package rentals apply.',
    'Under My Phone options, the customer must purchase the TP instrument.',
    'Existing PEO Virusara Varapprasada package is available on FTTH PEO at a nominal monthly rental of Rs. 550 without any change (as stated in the reference).',
    'Enter the Virusara card number in CRM when creating orders.',
    'File a copy of the Virusara Varapprasada card in the customer file for monitoring.',
    'Previous Virusara Varapprasada price plans are sales-ended under this revision.'
  ],
  peoTvExistingPackageMonthlyRentalLkr:550,
  notes:[
    'No effective date is shown in the supplied screenshot. Do not present these as currently verified charges.',
    'Eligibility and supporting card documentation must be confirmed with the authorized product team.',
    'These Rs. 8,000 Virusara initiation rates are a specific historical/source plan reference, not the generic 2026 FTTH or PEO TV new-connection tariff.',
    'No fault reporting or trouble-ticket procedures are included.'
  ]
} as const;
