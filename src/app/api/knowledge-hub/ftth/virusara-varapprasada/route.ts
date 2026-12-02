import { NextResponse } from 'next/server';
import { FTTH_VIRUSARA } from '@/data/ftthVirusara';

/** Read-only special FTTH package reference; not a verified active tariff. */
export function GET() {
  return NextResponse.json({
    success:true,
    category:'ftth-virusara-varapprasada',
    currentTariffsVerified:false,
    catalog:FTTH_VIRUSARA
  },{headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
