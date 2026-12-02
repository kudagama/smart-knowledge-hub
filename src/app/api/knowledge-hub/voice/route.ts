import { NextResponse } from 'next/server';
import { FTTH_VOICE_REFERENCE } from '@/data/ftthVoiceCatalog';

/** Read-only reference to FTTH voice tariffs for the Knowledge Hub / agent assist. */
export function GET() {
  return NextResponse.json({
    success: true,
    category: 'ftth-voice',
    catalog: FTTH_VOICE_REFERENCE,
    currentTariffsVerified: false,
    note: 'Reference-only. Standard voice rentals sourced to 2022 and call tariffs to 2017; confirm current charges with authorized tariff owner.'
  }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } });
}
