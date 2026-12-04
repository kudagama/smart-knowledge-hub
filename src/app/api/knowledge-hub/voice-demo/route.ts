import { NextRequest, NextResponse } from 'next/server';
import { TRIO_PACKAGES } from '@/data/trioPackages';
import { FIBRE_NEW_PACKAGES } from '@/data/fibreBroadbandCatalog';
import { PEO_TV_POLICY } from '@/data/peoTvPolicy';
import { FTTH_VOICE_REFERENCE } from '@/data/ftthVoiceCatalog';
import { MEGALINE_CALL_CHARGES } from '@/data/megalineCallCharges';

const lkr = (n:number) => 'Rs. ' + n.toLocaleString('en-LK', {minimumFractionDigits:2,maximumFractionDigits:2});

type KnowledgeMatch = {
  intent:string; category:string; title:string; answer:string;
  points:string[]; source:string; sourceUrl:string; dateNote:string;
  confidence:'MATCHED_SOURCE' | 'NO_MATCH';
};

/** Read-only, deterministic knowledge retrieval. No LLM or call-stream connection is implied. */
function resolve(question:string): KnowledgeMatch {
  const q=question.toLowerCase();
  const has=(...words:string[])=>words.some(w=>q.includes(w));
  const base='/knowledge-hub';
  const trio=TRIO_PACKAGES.find(p=>{
    const name=p.name.toLowerCase();
    return q.includes(name) || (p.id==='trio-vibe-plus' && (q.includes('vibe plus') || q.includes('vibe+')));
  });
  if (trio || has('trio','triple play package','3 in 1')) {
    const selected=trio || TRIO_PACKAGES.find(p=>p.id==='trio-shine') || TRIO_PACKAGES[0];
    const upload=selected.broadband.unlimitedUploadData?'Unlimited upload':selected.broadband.uploadQuotaGb != null ? selected.broadband.uploadQuotaGb+'GB upload':'Upload allowance not confirmed';
    const status=selected.isDiscontinued ? 'Historical — discontinued for new sales.' : 'Source-listed offering; current eligibility needs verification.';
    return {intent:'PACKAGE_LOOKUP',category:'Trio',title:selected.name+' — bundle overview',
      answer:selected.name+' has a reference monthly base rental of '+lkr(selected.pricing.basePriceWithoutTaxLkr)+', and a listed tax-inclusive figure of '+lkr(selected.pricing.priceWithTaxLkr)+'. '+status,
      points:[selected.broadband.anytimeQuotaGb+'GB anytime data',upload,selected.peoTv.channelCount+' PEO TV channels',selected.voice.sltToSltMinutes,selected.eStorageFreeGb?selected.eStorageFreeGb+'GB free eStorage':'Exact package inclusions require validation'].filter(Boolean),
      source:'Trio master catalog',sourceUrl:base+'/trio',dateNote:'Reference only — verify tariff and tax before quoting.',confidence:'MATCHED_SOURCE'};
  }
  if (has('peo tv','peotv','peo-tv','iptv','set top box','stb')) {
    const upgraded=has('existing','upgrade','start','10990','10,990');
    if(upgraded) return {
      intent:'CHARGE_LOOKUP',category:'PEO TV',title:'Existing Fibre — PEO TV upgrade',
      answer:'The source-listed PEO TV startup / upgrade charge for an existing Fibre line is '+lkr(PEO_TV_POLICY.startupFee.amountLkr)+'. This is not the same as a new connection fee.',
      points:['Circular '+PEO_TV_POLICY.startupFee.circularNumber,'Date referenced: '+PEO_TV_POLICY.startupFee.productInfoDate,'Tax inclusion requires verification'],
      source:'PEO TV tariff circular reference',sourceUrl:base+'/ftth/peo-tv',
      dateNote:'Current tariff applicability requires authorized verification.',confidence:'MATCHED_SOURCE'};
    }
    return {
      intent:'SERVICE_OVERVIEW',category:'PEO TV',title:'PEO TV — service overview',
      answer:'PEO TV includes Live TV, Catch-Up TV, video-on-demand options and optional HD channel bundles, subject to the selected plan.',
      points:['Up to two additional Smartline PEO TV connections in source policy','Additional connection: '+lkr(PEO_TV_POLICY.additionalConnections.standardOneTimeLkr),'Optional four-channel HD bundle: '+lkr(PEO_TV_POLICY.additionalHdPack.monthlyRentalLkr)+' monthly'],
      source:'PEO TV policy catalog',sourceUrl:base+'/ftth/peo-tv',dateNote:'Verify availability and applicable taxes.',confidence:'MATCHED_SOURCE'};
  }
  if(has('unlimited home','fibre package','fiber package','fibre broadband','fiber broadband','broadband package','internet package')) {
    const selected=FIBRE_NEW_PACKAGES.find(p=>q.includes(p.name.toLowerCase())) || FIBRE_NEW_PACKAGES.find(p=>p.id==='unlimited-home') || FIBRE_NEW_PACKAGES[0];
    return {
      intent:'PACKAGE_LOOKUP',category:'Fibre Broadband',title:selected.name+' — broadband',
      answer:selected.name+' has a 2026 reference monthly base rental of '+lkr(selected.baseRentalLkr || 0)+' before tax. The composite tax reference is '+selected.effectiveCompositeTaxRatePercent+'%.',
      points:[selected.downloadMbps!=null?'Published download: '+selected.downloadMbps+' Mbps':'Speed details require verification',selected.uploadMbps!=null?'Published upload: '+selected.uploadMbps+' Mbps':'Current availability requires verification','Prices and speeds are source references, not guaranteed live offers'],
      source:'Fibre Broadband 2026 catalog',sourceUrl:base+'/ftth/broadband',dateNote:'January 2026 source; current availability not verified.',confidence:'MATCHED_SOURCE'};
  }
  if(has('megaline','calling charge','call rate','on net','off net','voice call')) {
    const row=MEGALINE_CALL_CHARGES.planA.rows[0];
    return {
      intent:'CALL_RATE_LOOKUP',category:'Megaline Voice',title:'Megaline — calling-charge reference',
      answer:'The Megaline Plan A source from 20 January 2017 lists Single Play Home active-hours on-net at '+lkr(row.single.on)+' and off-net at '+lkr(row.single.off)+'. These are historical/reference values, not confirmed current rates.',
      points:['Double Play Home active on-net: '+lkr(row.double.on),'Triple Play Home active on-net: '+lkr(row.triple.on),'Check the tariff page for leisure hours and Plan B/C'],
      source:'Megaline Calling Charges',sourceUrl:base+'/megaline/calling-charges',dateNote:'Historical 2017 reference — do not quote as current.',confidence:'MATCHED_SOURCE'};
  }
  if(has('voice','my phone','telephone','landline')) {
    const rental=FTTH_VOICE_REFERENCE.packages.find(p=>p.id==='double-triple');
    return {intent:'VOICE_LOOKUP',category:'FTTH Voice',title:'FTTH Voice package reference',
      answer:'The FTTH Voice Double / Triple Play source lists residential monthly rental '+lkr(rental?.rental.residential || 0)+' and business rental '+lkr(rental?.rental.business || 0)+'.',
      points:['Residential on-net free minutes: '+rental?.onNetFree.residential,'Voice VAS may include CLI and call forwarding','Rates from September 2022 source, pending current verification'],
      source:'FTTH Voice catalog',sourceUrl:base+'/ftth/voice',dateNote:'September 2022 tariff reference.',confidence:'MATCHED_SOURCE'};
  }
  return {intent:'NEEDS_REVIEW',category:'Knowledge Gap',title:'No reliable catalog match',
    answer:'I could not confidently match that question to the supported demo knowledge records. Please refine the question or consult an authorized knowledge source.',
    points:['Try Trio Shine benefits','Try Existing Fibre PEO TV upgrade','Try Fibre Unlimited Home','Try Megaline calling charges'],
    source:'Demo knowledge router',sourceUrl:base,dateNote:'No answer invented.',confidence:'NO_MATCH'};
}

export async function POST(req:NextRequest) {
  let data:unknown;
  try { data=await req.json(); } catch { return NextResponse.json({error:'Invalid JSON'},{status:400}); }
  const question=typeof data==='object' && data!==null && 'question' in data && typeof data.question==='string' ? data.question.trim() : '';
  if(!question || question.length>500) return NextResponse.json({error:'Question must contain 1–500 characters'},{status:400});
  return NextResponse.json({success:true,mode:'DETERMINISTIC_KNOWLEDGE_DEMO',question,match:resolve(question),generatedAt:new Date().toISOString()}, {headers:{'Cache-Control':'no-store'}});
}
