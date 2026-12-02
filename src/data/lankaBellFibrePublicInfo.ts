/**
 * Public-safe summary from user-provided "Lanka Bell to SLT Fibre" knowledge
 * page (published 2024-11-20; service update 2024-08-01).
 *
 * IMPORTANT: The original SharePoint document explicitly says that its
 * Lanka Bell -> SLT package-mapping table must NOT be shared with customers.
 * That mapping (including package names, quotas, rents and customer counts),
 * internal email routing, validation evidence and CRM/Bill SR processing
 * instructions MUST NOT be placed in this public repository, API or page.
 * Use an authenticated, access-controlled internal knowledge service instead.
 */
export const LANKA_BELL_FIBRE_PUBLIC_INFO = {
  title: 'Lanka Bell to SLT Fibre Migration',
  source: 'User-provided SharePoint Knowledge Hub: Lanka Bell to SLT Fibre',
  sourcePublishedOn: '2024-11-20',
  enterpriseSmeSourceUpdatedOn: '2024-08-01',
  publicSummary: 'Migration information for eligible Lanka Bell customers moving to SLT Fibre services. Availability, package eligibility, tariffs and charges must be checked with authorized SLT staff.',
  categories: [
    {
      id: 'enterprise-sme',
      name: 'Enterprise & SME',
      description: 'Lanka Bell number migration via SLT Fibre may be available for eligible Enterprise and SME customers, subject to verification.',
      notes: [
        'New-connection terms and applicable SLT Fibre charges are subject to confirmation.',
        'Broadband subscription may be available where eligible.',
        'Fax service is not provided via SLT FTTH according to the 2024 reference.'
      ]
    },
    {
      id: 'residential',
      name: 'Residential',
      description: 'Residential migrations require eligibility and equipment verification. Applicable SLT Fibre packages and any benefits must be confirmed by authorized staff.',
      notes: [
        'Customers should contact an SLT service location for current migration guidance.',
        'Any package-matching or promotional data allowances depend on internal eligibility and commercial approval.'
      ]
    }
  ],
  references: {
    note: 'The original internal SharePoint document contains customer-restricted package mappings and operational instructions, which are intentionally not exposed here.'
  },
  status: 'HISTORICAL_REFERENCE',
  currentAvailabilityVerified: false
} as const;
