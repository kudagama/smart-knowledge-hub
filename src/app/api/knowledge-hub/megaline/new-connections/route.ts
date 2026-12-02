import { NextResponse } from 'next/server';
import { MEGALINE_NEW_CONNECTIONS } from '@/data/megalineNewConnections';

/** Reference-only Megaline connection charges. Not a live tariff service. */
export function GET() {
  return NextResponse.json({
    success:true,
    category:'megaline-new-connections',
    currentTariffsVerified:false,
    catalog:MEGALINE_NEW_CONNECTIONS
  },{headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
