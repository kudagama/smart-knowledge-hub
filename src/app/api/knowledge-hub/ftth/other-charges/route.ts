import { NextResponse } from 'next/server';
import { FTTH_OTHER_CHARGES } from '@/data/ftthOtherCharges';

/** FTTH commercial charges. No fault-reporting content is included. */
export function GET() {
  return NextResponse.json({
    success:true,
    category:'ftth-other-charges',
    charges:FTTH_OTHER_CHARGES,
    currentTariffsVerified:false,
    note:'Source is user-provided SharePoint text; confirm current billing and tax treatment before customer quotation.'
  }, {headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
