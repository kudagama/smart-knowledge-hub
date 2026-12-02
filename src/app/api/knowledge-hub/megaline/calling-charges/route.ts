import { NextResponse } from 'next/server';
import { MEGALINE_CALL_CHARGES } from '@/data/megalineCallCharges';

/** Historical/reference Megaline call tariffs. Not an authoritative live billing feed. */
export function GET() {
  return NextResponse.json({
    success:true,
    category:'megaline-calling-charges',
    currentTariffsVerified:false,
    catalog:MEGALINE_CALL_CHARGES
  },{headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
