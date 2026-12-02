import { NextResponse } from 'next/server';
import { FTTH_OLD_CALL_CHARGES } from '@/data/ftthOldCallCharges';

/** Read-only pre-20 January 2017 historical tariffs. */
export function GET() {
  return NextResponse.json({
    success:true,
    category:'ftth-old-call-charges',
    status:'OLD',
    currentTariffsVerified:false,
    catalog:FTTH_OLD_CALL_CHARGES
  }, {headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
