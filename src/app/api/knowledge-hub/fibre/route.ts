import { NextRequest, NextResponse } from 'next/server';
import { FIBRE_NEW_PACKAGES, FIBRE_OLD_PACKAGES, FIBRE_CATALOG_REVIEW, FIBRE_SOURCES } from '@/data/fibreBroadbandCatalog';

/** Read-only, clearly versioned fibre tariffs for knowledge and agent assistance. */
export function GET(request: NextRequest) {
  const status = request.nextUrl.searchParams.get('status')?.toUpperCase() ?? 'ALL';
  const search = request.nextUrl.searchParams.get('search')?.trim().toLowerCase() ?? '';
  if (!['ALL','NEW','OLD'].includes(status)) {
    return NextResponse.json({success:false,error:'status must be all, new or old'}, {status:400});
  }
  const plans = [
    ...(status !== 'OLD' ? FIBRE_NEW_PACKAGES : []),
    ...(status !== 'NEW' ? FIBRE_OLD_PACKAGES : []),
  ];
  const filtered = search ? plans.filter(p => p.name.toLowerCase().includes(search)) : plans;
  return NextResponse.json({
    success:true,
    category:'ftth-broadband',
    status,
    packages:filtered,
    newPackages:status === 'OLD' ? [] : filtered.filter(p => p.status === 'NEW'),
    oldPackages:status === 'NEW' ? [] : filtered.filter(p => p.status === 'OLD'),
    review:FIBRE_CATALOG_REVIEW,
    sources:FIBRE_SOURCES
  }, {headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
