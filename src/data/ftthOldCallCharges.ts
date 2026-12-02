/** Historical FTTH voice call charges BEFORE 20 January 2017.
 * Values were transcribed from the user-provided SharePoint screenshot.
 * Not current tariffs; no assumption about billing units or tax treatment.
 */
export const FTTH_OLD_CALL_CHARGES = {
  title:'Old Call Charges (Before 20th January 2017)',
  periodEndExclusive:'2017-01-20',
  source:'User-provided SharePoint screenshot: FTTH Old Call Charges',
  status:'OLD',
  rates: [
    {id:'on-net',label:'SLT to SLT (On-net)',doublePlay:{residential:{active:1.70,leisure:1.00},business:{upToThirdMinute:1.70,beyondThirdMinute:1.00}},triplePlay:{residential:{active:1.50,leisure:1.00},business:{upToThirdMinute:1.50,beyondThirdMinute:1.00}}},
    {id:'off-net',label:'SLT to Other (Off-net)',doublePlay:{residential:{active:2.70,leisure:2.00},business:{upToThirdMinute:2.70,beyondThirdMinute:2.00}},triplePlay:{residential:{active:2.50,leisure:2.00},business:{upToThirdMinute:2.50,beyondThirdMinute:2.00}}}
  ],
  activeHours:['Monday to Friday: 07:00–19:00','Saturday: 07:00–14:00'],
  leisureHours:['Monday to Friday: 00:00–07:00 and 19:00–24:00','Saturday: 00:00–07:00 and 14:00–24:00','Sunday and public holidays: all day'],
  caveat:'Historical tariff only; do not quote as current. Charge units and tax treatment not specified in supplied screenshot.'
} as const;
