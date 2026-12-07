import { NextResponse } from "next/server";
import { PEO_EXCEL_SNAPSHOT } from "@/data/peoExcelSnapshot";

export const dynamic = "force-dynamic";
function norm(x:string){return x.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function state(cell:string){if(cell.includes("✔"))return "included";if(/Rs\.?|Bouquet/i.test(cell))return "extra_charge";return "not_confirmed"}
export function GET(request:Request){
 const {searchParams}=new URL(request.url);
 const q=(searchParams.get("q")||"").trim().slice(0,100);
 const pack=(searchParams.get("package")||"").trim().slice(0,80);
 const chosen=PEO_EXCEL_SNAPSHOT.packages.find(p=>p.id===pack||norm(p.name)===norm(pack));
 const lim=Math.min(30,Math.max(1,Number(searchParams.get("limit"))||10));
 const isPackages=!!q&&/^(?:peo\s*(?:tv)?\s*)?(?:packages?|plans?|prices?|rentals?|tariffs?|all packages?)$/i.test(q);
 const tokens=norm(q).split(" ").filter(x=>x.length>2&&!["channel","channels","peo","tv","show","find","list","number","price","package"].includes(x));
 const rows=PEO_EXCEL_SNAPSHOT.channels.filter(c=>
  (!q||isPackages||tokens.length===0||tokens.every(t=>norm(c.name+" "+c.number).includes(t))) &&
  (!chosen||c.availability[PEO_EXCEL_SNAPSHOT.packages.indexOf(chosen)]?.trim()!=="")
 ).slice(0,lim).map(c=>{
  const cell=chosen?c.availability[PEO_EXCEL_SNAPSHOT.packages.indexOf(chosen)]:"";
  return {number:c.number,name:c.name,referencePrice:c.referencePrice,bouquet:c.bouquet,tstv:c.tstv,
    ...(chosen?{packageCell:cell,packageStatus:state(cell)}:{})};
 });
 return NextResponse.json({
  sourceStatus:PEO_EXCEL_SNAPSHOT.metadata.sourceStatus,
  message:PEO_EXCEL_SNAPSHOT.metadata.notice,
  sourcePage:"/knowledge-hub/agent-toolkit/peo-tv-guide",
  totalChannels:PEO_EXCEL_SNAPSHOT.channels.length,
  packages:PEO_EXCEL_SNAPSHOT.packages,
  selectedPackage:chosen?.name||null,
  query:q,
  channels:rows
 },{headers:{"Cache-Control":"public, max-age=180, s-maxage=180"}});
}
