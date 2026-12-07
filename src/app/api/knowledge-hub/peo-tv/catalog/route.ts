import { NextResponse } from "next/server";
import { PEO_EXCEL_SNAPSHOT } from "@/data/peoExcelSnapshot";

export const dynamic = "force-dynamic";
const norm=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
type CellStatus="included"|"extra_charge"|"not_confirmed";
function state(cell:string):CellStatus {
 if(cell.includes("✔"))return "included";
 if(/Rs\.?|Bouquet/i.test(cell))return "extra_charge";
 return "not_confirmed";
}
const packages=PEO_EXCEL_SNAPSHOT.packages;
const channels=PEO_EXCEL_SNAPSHOT.channels;
export function GET(request:Request){
 const p=new URL(request.url).searchParams;
 const q=(p.get("q")||"").trim().slice(0,100);
 const requested=(p.get("package")||"").trim().slice(0,80);
 // Accept exact package names, ids and the common "PEO TV <name>" spelling.
 const chosen=packages.find(item=>item.id===requested||
    norm(item.name)===norm(requested)||
    norm(item.name)===norm(requested.replace(/^peo\s*tv\s*/i,"peo ")));
 const index=chosen?packages.indexOf(chosen):-1;
 const status=p.get("status")||"all";
 const limit=Math.min(167,Math.max(1,Number(p.get("limit"))||20));
 const offset=Math.max(0,Number(p.get("offset"))||0);
 const terms=norm(q).split(" ").filter(t=>t.length>0&&!["channel","channels","ch","show","find","list","number","price","prices"].includes(t));
 const catalogIntent=/^(?:peo\s*(?:tv\s*)?)?(?:packages?|plans?|prices?|rentals?|tariffs?|all packages?)$/i.test(q);
 const matched=channels.filter(c=>{
  const cell=index<0?"":c.availability[index]||"";
  const ok=!q||catalogIntent||terms.length===0||terms.every(t=>norm(c.name+" "+c.number).split(" ").some(w=>w===t||w.startsWith(t)));
  return ok&&(index<0||status==="all"||state(cell)===status);
 });
 const counts=index<0?null:{
  included:channels.filter(c=>state(c.availability[index]||"")==="included").length,
  extraCharge:channels.filter(c=>state(c.availability[index]||"")==="extra_charge").length,
  notConfirmed:channels.filter(c=>state(c.availability[index]||"")==="not_confirmed").length
 };
 return NextResponse.json({
  sourceStatus:PEO_EXCEL_SNAPSHOT.metadata.sourceStatus,
  message:PEO_EXCEL_SNAPSHOT.metadata.notice,
  sourcePage:"/knowledge-hub/agent-toolkit/peo-tv-guide",
  totalChannels:channels.length,
  packages,
  selectedPackage:chosen?{...chosen,channelCounts:counts}:null,
  query:q,
  statusFilter:status,
  totalMatches:matched.length,
  offset,limit,
  channels:matched.slice(offset,offset+limit).map(c=>{
    const cell=index<0?"":c.availability[index]||"";
    return {number:c.number,name:c.name,referencePrice:c.referencePrice,bouquet:c.bouquet,tstv:c.tstv,
      ...(index>=0?{packageCell:cell,packageStatus:state(cell)}:{})};
  })
 },{headers:{"Cache-Control":"public, max-age=120, s-maxage=120"}});
}
