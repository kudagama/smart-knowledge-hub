import { NextResponse } from 'next/server';
import { PEO_TV_POLICY } from '@/data/peoTvPolicy';

/** Read-only FTTH PEO TV commercial policy reference for Smart PEARL and Knowledge Hub. */
export function GET() {
  return NextResponse.json({
    success:true,
    category:'ftth-peo-tv',
    policy:PEO_TV_POLICY,
    currentTariffsVerified:false,
    notes:'User-supplied SharePoint reference; confirm dates, fees, taxes and current eligibility with authorized policy owner.'
  }, {headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
