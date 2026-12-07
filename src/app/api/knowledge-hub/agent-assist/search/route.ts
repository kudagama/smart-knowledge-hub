import { NextResponse } from "next/server";
import { KNOWLEDGE_HUB_SOPS } from "@/lib/knowledgeHubSops";
import { FIBRE_NEW_PACKAGES } from "@/data/fibreBroadbandCatalog";
import { TRIO_PACKAGES } from "@/data/trioPackages";
import { PEO_EXCEL_SNAPSHOT } from "@/data/peoExcelSnapshot";

export const dynamic="force-dynamic";
type PeoPackageDetail={rentalLkr:number|null;sd:string;hd:string;includedCount:number;extraChargeCount:number;unconfirmedCount:number;includedChannels:{number:number;name:string}[];extraChargeChannels:{number:number;name:string;referencePrice:string;packageCell:string}[]};
type RecordItem={id:string;title:string;category:string;description:string;details:string[];url:string;sourceStatus:string;keywords:string;packageDetails?:PeoPackageDetail};
const peoPackages=PEO_EXCEL_SNAPSHOT.packages;
function peoDetails(id:string):PeoPackageDetail{
 const idx=peoPackages.findIndex(p=>p.id===id);
 const p=peoPackages[idx];
 const entries=PEO_EXCEL_SNAPSHOT.channels.map(c=>({...c,cell:c.availability[idx]||""}));
 const included=entries.filter(c=>c.cell.includes("✔"));
 const extra=entries.filter(c=>!/✔/.test(c.cell)&&/Rs\.?|Bouquet/i.test(c.cell));
 return {rentalLkr:p.rentalLkr,sd:p.sd,hd:p.hd,includedCount:included.length,extraChargeCount:extra.length,
  unconfirmedCount:entries.length-included.length-extra.length,
  includedChannels:included.slice(0,15).map(c=>({number:c.number,name:c.name})),
  extraChargeChannels:extra.slice(0,15).map(c=>({number:c.number,name:c.name,referencePrice:c.referencePrice,packageCell:c.cell}))};
}
const index:RecordItem[]=[
 ...Object.values(KNOWLEDGE_HUB_SOPS).map(s=>({
  id:"sop-"+s.id,title:s.title,category:"Guided SOP",description:s.summary,
  details:[s.key_decision,...s.steps.map(x=>"Step "+x.step+" — "+x.title+": "+x.action)],
  url:s.url,sourceStatus:"SOP reference — verify current routing",
  keywords:[s.title,s.summary,s.rule_code,s.key_decision,...s.steps.map(x=>x.title+" "+x.action)].join(" ")
 })),
 ...FIBRE_NEW_PACKAGES.map(p=>({
  id:"fibre-"+p.id,title:p.name,category:"Fibre Broadband",
  description:"Base rental: "+(p.baseRentalLkr==null?"Not stated":"Rs. "+p.baseRentalLkr.toLocaleString("en-LK"))+" / month (pre-tax source reference).",
  details:[p.dataOffering||"",p.downloadMbps!=null?"Download "+p.downloadMbps+" Mbps":"",p.uploadMbps!=null?"Upload "+p.uploadMbps+" Mbps":""].filter(Boolean),
  url:"/knowledge-hub/ftth/broadband",sourceStatus:"2026 catalogue reference; current selling status/taxes unverified",
  keywords:[p.name,p.type,p.dataOffering||"","fibre broadband fiber internet package price rent speed"].join(" ")
 })),
 ...TRIO_PACKAGES.map(p=>({
  id:"trio-"+p.id,title:p.name,category:"Trio",
  description:"Source-recorded monthly base rental: Rs. "+p.pricing.basePriceWithoutTaxLkr.toLocaleString("en-LK")+(p.isDiscontinued?" (discontinued)":""),
  details:["Source-recorded tax-inclusive amount: Rs. "+p.pricing.priceWithTaxLkr.toLocaleString("en-LK"),
  "Anytime data: "+p.broadband.anytimeQuotaGb+" GB",
  "PEO TV channels in Trio reference: "+p.peoTv.channelCount],
  url:"/knowledge-hub/trio",sourceStatus:"Trio source reference; confirm tariff and availability",
  keywords:[p.name,p.tagline,"trio bundled packages monthly rental price shine vibe"].join(" ")
 })),
 ...PEO_EXCEL_SNAPSHOT.packages.map(p=>({
  id:"peo-package-"+p.id,title:p.name,category:"PEO TV Package",
  description:"Knowledge Hub monthly rental reference: "+(p.rentalLkr==null?"Not stated":"Rs. "+p.rentalLkr.toLocaleString("en-LK"))+". Tax inclusion unknown.",
  details:["Monthly rental: "+(p.rentalLkr==null?"Not specified":"Rs. "+p.rentalLkr.toLocaleString("en-LK"))+" (KH reference, tax not confirmed)",
   "Matrix header SD channels: "+(p.sd||"N/A"),"Matrix header HD channels: "+(p.hd||"N/A"),
   "Included channel entries in KH: "+peoDetails(p.id).includedCount,
   "Extra-fee channel entries in KH: "+peoDetails(p.id).extraChargeCount],
  packageDetails:peoDetails(p.id),
  url:"/knowledge-hub/agent-toolkit/peo-tv-guide?package="+p.id,sourceStatus:"KH reference; current tariff not independently verified",
  keywords:[p.name,"peo tv channel package charges monthly rental prices"].join(" ")
 })),
 ...PEO_EXCEL_SNAPSHOT.channels.map(c=>({
  id:"peo-channel-"+c.number+"-"+c.name,title:c.name+" (CH "+c.number+")",category:"PEO TV Channel",
  description:"KH reference channel "+c.number+"; a-la-carte price: "+(c.referencePrice||"Not supplied"),
  details:[c.bouquet?"Bouquet: "+c.bouquet:"",c.tstv?"TSTV source entry: "+c.tstv:""].filter(Boolean),
  url:"/knowledge-hub/agent-toolkit/peo-tv-guide",sourceStatus:"KH channel reference; current availability not independently verified",
  keywords:[c.name,String(c.number),"peo tv channel channel number a la carte hd sd"].join(" ")
 }))
];
const aliases:Record<string,string>={"fiber":"fibre","fibers":"fibre","peotv":"peo tv","los":"los","pricing":"price","packages":"package","channels":"channel","rentals":"rental","wi-fi":"wifi"};
function terms(str:string){return str.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu," ").split(/\s+/).map(t=>aliases[t]||t).flatMap(t=>t.split(" ")).filter(t=>t.length>1&&!["what","where","when","which","does","the","and","for","with","are","can","you","tell","show","about","give","please","me","all","have","how","much","is","of","in"].includes(t));}
function rank(rec:RecordItem,ts:string[]){
 const title=terms(rec.title),query=ts.join(" ");
 const titlePhrase=title.join(" ");
 const full=terms([rec.title,rec.category,rec.keywords,rec.description,...rec.details].join(" "));
 // All meaningful query words must match: unrelated plans must not crowd out exact matches.
 if(!ts.every(t=>full.some(w=>w===t||w.startsWith(t)&&t.length>=4)))return 0;
 const exact=titlePhrase===query;
 const starts=titlePhrase.startsWith(query+" ");
 const titleHits=ts.filter(t=>title.some(w=>w===t)).length;
 return (exact?10000:starts?4000:0)+titleHits*200+
   (rec.category.toLowerCase().includes("package")?15:0)+ts.length*3;
}
export function GET(request:Request){
 const u=new URL(request.url);
 const q=(u.searchParams.get("q")||"").slice(0,180).trim();
 const ts=terms(q).slice(0,15);
 const limit=Math.min(12,Math.max(1,Number(u.searchParams.get("limit"))||6));
 const productIntent=/\b(?:packages?|plans?|monthly|rental|price|pricing|charges?|tariff)\b/i.test(q);
 const peoIntent=/\b(?:peo\s*tv|peotv|peo\s+(?:family|silver|gold|bronze|titanium|platinum|unnatham|uthayam|entertainment))\b/i.test(q);
 const faultIntent=/\b(?:los|pon|red light|wifi not working|slow browsing|fault|troubleshoot)\b/i.test(q);
 const channelIntent=/\b(?:channel|channels|ch\s*\d+)\b/i.test(q)||/\b\d{2,3}\b/.test(q);
 // A named PEO package is a direct entity lookup, not a bag-of-words search.
 // Choose the longest name first to avoid Silver matching Silver Plus.
 const normalizedQ=terms(q).filter(t=>!["package","packages","detail","details","channel","channels","list","include","included","available","price","rental","charge","charges","peo","tv"].includes(t));
 const namedPeo=peoPackages.slice().sort((a,b)=>b.name.length-a.name.length).find(p=>{
  const nm=terms(p.name).filter(t=>t!=="peo");
  const withoutPrefix=nm.filter(t=>t!=="tv");
  return withoutPrefix.length>0&&withoutPrefix.every(t=>normalizedQ.includes(t))&&
   (/(?:peo\s*tv|peo|channel|package)/i.test(q));
 });
 if(namedPeo){
  const hit=index.find(r=>r.id==="peo-package-"+namedPeo.id);
  if(hit)return NextResponse.json({query:q,mode:"SOURCE_MATCHING_NOT_GENERATIVE_AI",sourceCount:index.length,
    status:"matched",results:[{id:hit.id,title:hit.title,category:hit.category,description:hit.description,
      details:hit.details,url:hit.url,sourceStatus:hit.sourceStatus,packageDetails:hit.packageDetails}],
    message:"Exact PEO TV package found. See reference rental, package channel counts, included/extra-charge examples and linked guide."},
    {headers:{"Cache-Control":"no-store"}});
 }
 const restricted=index.filter(r=>{
  if(faultIntent)return r.category==="Guided SOP";
  if(peoIntent&&productIntent&&!channelIntent)return r.category==="PEO TV Package";
  if(peoIntent&&channelIntent)return r.category==="PEO TV Channel"||r.category==="PEO TV Package";
  return true;
 });
 const exactName=restricted.filter(r=>terms(r.title).join(" ")===ts.join(" ")&&ts.length>0);
 const candidates=exactName.length?exactName:restricted;
 const matches=ts.length?candidates.map(r=>({r,score:rank(r,ts)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,limit):[];
 return NextResponse.json({query:q,mode:"SOURCE_MATCHING_NOT_GENERATIVE_AI",sourceCount:index.length,
  status:matches.length?"matched":"no_match",results:matches.map(({r})=>({id:r.id,title:r.title,category:r.category,
  description:r.description,details:r.details.slice(0,5),url:r.url,sourceStatus:r.sourceStatus,
  ...(r.packageDetails?{packageDetails:r.packageDetails}:{})})),
  message:matches.length?"Relevant reference entries found; verify source status before customer advice.":"No source-backed answer found. Report a knowledge gap rather than guessing."},
  {headers:{"Cache-Control":"no-store"}});
}
