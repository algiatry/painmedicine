import { readFile, writeFile } from "node:fs/promises";
const API = "https://clinicaltrials.gov/api/v2";
const TERMS = ["spinal cord stimulation", "dorsal root ganglion stimulation", "peripheral nerve stimulation", "neuromodulation pain"];
const FILE = new URL("../public/data/neuromodulation-change-ledger.json", import.meta.url);
const now = new Date().toISOString();
async function get(url) { const r = await fetch(url, { headers: { Accept: "application/json" } }); if (!r.ok) throw new Error("ClinicalTrials.gov HTTP " + r.status); return r.json(); }
function pick(study) {
 const p=study.protocolSection??{}, id=p.identificationModule??{}, s=p.statusModule??{}, d=p.designModule??{}, a=p.armsInterventionsModule??{};
 const refs=p.referencesModule?.references??[];
 return { nctId:id.nctId, title:id.briefTitle??id.officialTitle??id.nctId, status:s.overallStatus??null, startDate:s.startDateStruct??null, primaryCompletionDate:s.primaryCompletionDateStruct??null, completionDate:s.completionDateStruct??null, hasResults:study.hasResults===true, studyType:d.studyType??null, phases:d.phases??[], enrollment:d.enrollmentInfo??null, interventions:(a.interventions??[]).map(x=>({type:x.type??null,name:x.name??null})).sort((x,y)=>String(x.name).localeCompare(String(y.name))), primaryOutcomes:(p.outcomesModule?.primaryOutcomes??[]).map(x=>({measure:x.measure??null,timeFrame:x.timeFrame??null})).sort((x,y)=>String(x.measure).localeCompare(String(y.measure))), references:refs.map(x=>({pmid:x.pmid??null,citation:x.citation??null,type:x.type??null,retractions:x.retractions??[]})).sort((x,y)=>String(x.pmid??x.citation).localeCompare(String(y.pmid??y.citation))), sourceUrl:"https://clinicaltrials.gov/study/"+id.nctId };
}
const prior=JSON.parse(await readFile(FILE,"utf8"));
const current=new Map();
const version=await get(new URL(API+"/version"));
for (const term of TERMS) { const u=new URL(API+"/studies"); u.searchParams.set("format","json"); u.searchParams.set("pageSize","100"); u.searchParams.set("sort","LastUpdatePostDate:desc"); u.searchParams.set("query.intr",term); const result=await get(u); for (const study of result.studies??[]) { const x=pick(study); if(x.nctId && /^NCT\\d{8}$/.test(x.nctId)) current.set(x.nctId,x); } }
if(current.size===0) throw new Error("No records returned; refusing to overwrite the snapshot.");
const previous=new Map((prior.records??[]).map(x=>[x.nctId,x])); const events=[...(prior.events??[])]; let observed=0;
for(const item of current.values()){ const old=previous.get(item.nctId); if(!old){ if(prior.initializedAt){events.unshift({observedAt:now,nctId:item.nctId,title:item.title,field:"record_discovered",before:null,after:item.status,sourceUrl:item.sourceUrl}); observed++;} continue;}
 for(const field of ["status","startDate","primaryCompletionDate","completionDate","hasResults","studyType","phases","enrollment","interventions","primaryOutcomes","references"]){ const before=JSON.stringify(old[field]??null), after=JSON.stringify(item[field]??null); if(before!==after){events.unshift({observedAt:now,nctId:item.nctId,title:item.title,field,before:old[field]??null,after:item[field]??null,sourceUrl:item.sourceUrl}); observed++;} }
}
const next={schemaVersion:1,initializedAt:prior.initializedAt||now,lastRunAt:now,source:"ClinicalTrials.gov API v2",sourceDataTimestamp:version.dataTimestamp??null,records:[...current.values()].sort((a,b)=>a.nctId.localeCompare(b.nctId)),events:events.slice(0,5000),notes:["This archive records changes observed by this project; it is not the complete historical record of any study.","The first successful run establishes a baseline and creates no retrospective events.","An observed difference does not establish when the underlying study event occurred.","Registry fields and references are not independent verification or evidence of efficacy."]};
await writeFile(FILE,JSON.stringify(next,null,2)+"\\n");
console.log("Snapshot complete: "+current.size+" records, "+observed+" observed changes.");