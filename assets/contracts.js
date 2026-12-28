import { SEEDS_CHECKED, CONTRACT_KINDS, CONTRACT_CATEGORIES, SOURCE_STATES, STAGES, SEED_CONTRACTS, PRIME_CONTACTS, SOURCES, validateContracts, mergeContracts, updateContract, currentStatus, formatDeadline, bidEconomics } from './contract-data.js';
const el = (tag, text, cls) => { const node = document.createElement(tag); if (text != null) node.textContent = text; if (cls) node.className = cls; return node; };
const $ = id => document.getElementById(id);
const cash = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
const dec = value => new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(value);
const todayET = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const terminal = new Set(['Deadline passed','Closed per source']);
let records = [], sessionId = null, storageKey = '', localAvailable = false, storageIssue = '', editing = '';
function link(label, href, cls) { const a = el('a',label,cls); a.href=href; a.target='_blank'; a.rel='noopener noreferrer'; return a; }
function fillOptions(select, values, all) {
  select.replaceChildren();
  if (all) { const opt=el('option',all); opt.value=''; select.append(opt); }
  for (const value of values) { const opt=el('option',value); opt.value=value; select.append(opt); }
}
function download(name, body) { const url=URL.createObjectURL(new Blob([body],{type:'application/json'})); const a=el('a'); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); }
function report(message) { if ($('contract-status')) $('contract-status').textContent=message; }
function persist(next) {
  records=next;
  if (!localAvailable) { report('Changes are in this tab only. Export JSON before signing out. '+storageIssue); return; }
  try { localStorage.setItem(storageKey,JSON.stringify({schemaVersion:1,records})); report('Saved in this browser only. Export JSON for backup or transfer.'); }
  catch { localAvailable=false; storageIssue='Browser storage failed.'; report('Changes are in this tab only. Export JSON before signing out.'); }
}
function stat(label, value, detail) {
  const card=el('article',null,'intel-stat'); card.append(el('label',label),el('strong',String(value)),el('small',detail)); return card;
}
function filtered() {
  const query=$('contract-search').value.trim().toLowerCase();
  return records.filter(r=>(!query||[r.title,r.buyer,r.town,r.scope,r.category].join(' ').toLowerCase().includes(query)) &&
    (!$('contract-kind-filter').value||r.kind===$('contract-kind-filter').value) &&
    (!$('contract-stage-filter').value||r.stage===$('contract-stage-filter').value) &&
    (!$('contract-status-filter').value||currentStatus(r)===$('contract-status-filter').value))
    .sort((a,b)=>Number(terminal.has(currentStatus(a)))-Number(terminal.has(currentStatus(b))) ||
      String(a.deadline||'9999').localeCompare(b.deadline||'9999') || a.title.localeCompare(b.title));
}
function render() {
  if (!sessionId) return;
  const statuses=records.map(r=>currentStatus(r));
  const confirmed=statuses.filter(s=>s==='Open per source'||s==='Due today · verify time').length;
  const leads=records.filter(r=>!terminal.has(currentStatus(r)) && r.kind==='Subcontract lead').length;
  const vendor=records.filter(r=>currentStatus(r)==='Intake only').length;
  const pursuing=records.filter(r=>['Reviewing','Pursuing','Submitted'].includes(r.stage)).length;
  $('contract-summary').replaceChildren(stat('Open / due per source',confirmed,'Snapshot status, not live verification'),stat('Subcontract prospects',leads,'Not confirmed buyer requests'),stat('Vendor prospects',vendor,'Onboarding prospects, not jobs'),stat('In your pipeline',pursuing,'Reviewing / pursuing / submitted'));
  $('hub-contract-count').textContent=confirmed;
  $('hub-contract-detail').textContent=pursuing+' in your local pipeline';
  const selected=$('contract-status-filter').value;
  fillOptions($('contract-status-filter'),[...new Set([...SOURCE_STATES,'Deadline passed','Due today · verify time'])],'All source statuses');
  $('contract-status-filter').value=selected;
  const list=$('contract-list'); list.replaceChildren();
  const rows=filtered();
  $('contract-result-count').textContent=rows.length+' of '+records.length+' opportunities · verify source before acting';
  if (!rows.length) { const a=el('article'); a.append(el('h3','No matching opportunities'),el('p','Change the filters or add a public source.')); list.append(a); }
  for (const r of rows) {
    const status=currentStatus(r), card=el('article',null,'contract-card');
    const top=el('div',null,'contract-top');
    const tags=el('div',null,'tags'); tags.append(el('span',r.kind,'chip'),el('span',status,'chip '+(terminal.has(status)?'dim':status==='Open per source'?'positive':'caution')));
    const date=el('small','Source checked '+r.checkedAt); top.append(tags,date);
    card.append(top,el('h3',r.title),el('p',r.buyer+' · '+r.town+' · '+r.category,'muted'),el('p',r.scope || 'No scope supplied.'));
    const details=el('dl',null,'contract-details');
    const pairs=[['Deadline',formatDeadline(r.deadline)]];
    if(r.questionDeadline) pairs.push(['Questions',formatDeadline(r.questionDeadline)]);
    pairs.push(['Economics',r.economics||'Not supplied'],['Next step',r.nextStep||'Verify buyer and source.']);
    for(const [label,value] of pairs){ details.append(el('dt',label),el('dd',value)); }
    const bottom=el('div',null,'contract-bottom');
    bottom.append(el('span','Stage: '+r.stage,'chip'),link('Open source ↗',r.source,'source-link'));
    const edit=el('button','Edit / update'); edit.type='button'; edit.onclick=()=>editRecord(r); bottom.append(edit);
    card.append(details,bottom); list.append(card);
  }
}
function editRecord(r) {
  if (!sessionId) return;
  editing=r?.id||''; $('contract-form-status').textContent='';
  const form=$('contract-form'); form.reset();
  for (const field of form.elements) if(field.name && r && Object.hasOwn(r,field.name)) field.value=r[field.name];
  if(!r){ form.elements.checkedAt.value=todayET(); form.elements.sourceState.value='Verify with buyer'; }
  $('record-editor-title').textContent=r?'Update opportunity':'Add an opportunity';
  $('contract-delete').hidden=!r;
  $('contract-editor').hidden=false;
  $('contract-editor').scrollIntoView({behavior:'smooth',block:'start'}); form.elements.title.focus();
}
function closeEditor() { $('contract-form-status').textContent=''; editing=''; $('contract-form').reset(); $('contract-editor').hidden=true; }
function renderPeople() {
  const list=$('prime-contacts'); list.replaceChildren();
  for(const p of PRIME_CONTACTS) {
    const a=el('article'); a.append(el('p','PUBLIC PLAN TAKER · NOT A CONFIRMED BUYER','eyebrow'),el('h3',p.company),el('p',p.name+' · '+p.town),el('p',p.note));
    const info=el('div',null,'contact-links'); info.append(el('span',p.phone),el('span',p.email),link('Verify in city portal ↗',p.source)); a.append(info); list.append(a);
  }
  const dl=$('contract-sources'); dl.replaceChildren(); for(const [name,href,note] of SOURCES){const row=el('div',null,'source-row');row.append(link(name+' ↗',href),el('small',note));dl.append(row);}
}
function calculate() {
  try {
    const result=bidEconomics(Object.fromEntries(new FormData($('bid-math-form'))));
    const panel=$('bid-math-output'); panel.replaceChildren();
    panel.append(el('p',result.meetsTarget?'AT OR ABOVE TARGET MARGIN':'BELOW TARGET MARGIN','eyebrow'),el('strong',cash(result.profit),'calc-profit '+(result.profit<0?'negative':'')),el('p','Illustrative contribution for entered paid stops, not awarded revenue.'));
    const dl=el('dl',null,'contract-details');
    for(const [k,v] of [['Revenue',cash(result.revenue)],['Entered cost',cash(result.totalCost)],['Cost / paid stop',cash(result.costPerStop)],['Profit / paid stop',cash(result.profitPerStop)],['Entered-cost margin',dec(result.margin)+'%'],['Break-even crew time',dec(result.breakEvenMinutes)+' min/stop'],['Maximum crew time at target',dec(result.targetMinutes)+' min/stop']]) dl.append(el('dt',k),el('dd',v));
    panel.append(dl,el('small','Crew hourly cost is for the whole crew per elapsed hour, not a person-hour. Include drive, unload, litter, photos and unpaid trips in elapsed time; extra costs are per paid stop. Excludes costs not entered. No bid submitted.'));
  } catch(error){$('bid-math-output').textContent=error.message;}
}
export function openContracts(member) {
  if (!member?.permissions.includes('contracts')) return;
  sessionId=member.id; storageKey='jarvis.contracts.v1.'+encodeURIComponent(member.id); localAvailable=true; storageIssue='';
  records=validateContracts(SEED_CONTRACTS);
  try {
    const saved=localStorage.getItem(storageKey);
    if(saved){const data=JSON.parse(saved); if(data.schemaVersion!==1) throw Error('Unknown schema.'); records=validateContracts(data.records);}
    report(saved?'Loaded your browser-local pipeline. Export JSON for backup.':'Public research snapshot loaded. Add/edit records to save them locally.');
  }catch{localAvailable=false;storageIssue='Existing browser storage could not be read safely; it was not overwritten.';report(storageIssue+' Export changes before signing out.');}
  fillOptions($('contract-kind-filter'),CONTRACT_KINDS,'All lead types');fillOptions($('contract-stage-filter'),STAGES,'All pipeline stages');
  const f=$('contract-form');
  fillOptions(f.elements.kind,CONTRACT_KINDS);fillOptions(f.elements.category,CONTRACT_CATEGORIES);fillOptions(f.elements.sourceState,SOURCE_STATES);fillOptions(f.elements.stage,STAGES);
  renderPeople(); render(); calculate();
}
export function clearContracts() {
  sessionId=null;storageKey='';records=[];storageIssue='';editing='';localAvailable=false;
  ['contract-list','contract-summary','prime-contacts','contract-sources','bid-math-output'].forEach(id=>$(id)?.replaceChildren());
  ['hub-contract-count','hub-contract-detail','contract-result-count','contract-status'].forEach(id=>{if($(id)) $(id).textContent='';});
  closeEditor();$('bid-math-form').reset();$('contract-search').value='';$('contract-status-filter').value='';
  $('contract-kind-filter').value='';$('contract-stage-filter').value='';
}
export function activeContractSummary() {
  if(!sessionId) return 'Your account does not have access to contract intelligence.';
  const active=records.filter(r=>!terminal.has(currentStatus(r)) && r.kind!=='Vendor intake');
  const due=active.filter(r=>r.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline))[0];
  return active.length+' nonexpired public or subcontract prospects in your local list. '+(due?'Next listed date: '+due.title+', '+formatDeadline(due.deadline)+'. ':'')+'Source snapshot only; verify before acting.';
}
export function wireContracts() {
  $('contract-add').onclick=()=>editRecord(null);
  $('contract-cancel').onclick=closeEditor;
  $('contract-form').onsubmit=event=>{
    event.preventDefault(); if(!sessionId)return;
    try {
      const raw=Object.fromEntries(new FormData(event.target));
      const next=updateContract(records,{...raw,id:editing||crypto.randomUUID()});
      persist(next);closeEditor();render();
    }catch(error){$('contract-form-status').textContent=error.message;}
  };
  $('contract-delete').onclick=()=>{ if(!sessionId||!editing)return; const r=records.find(x=>x.id===editing); if(!r||!window.confirm('Remove this opportunity from your local list?'))return; persist(records.filter(x=>x.id!==editing));closeEditor();render(); };
  $('contract-export').onclick=()=>{if(sessionId) download('jarvis-contracts.json',JSON.stringify({schemaVersion:1,exportedAt:new Date().toISOString(),records},null,2));};
  $('contract-import').onchange=async event=>{
    const input=event.target,file=input.files[0],active=sessionId; input.value=''; if(!file||!active)return;
    try {
      if(file.size>2_000_000)throw Error('Import file must be under 2 MB.');
      const data=JSON.parse(await file.text()); if(active!==sessionId)return;
      if(data.schemaVersion!==1)throw Error('Use a Jarvis schemaVersion 1 JSON export.');
      const result=mergeContracts(records,data.records);persist(result.records);render();
      report('Imported '+result.added+' new opportunities; skipped '+result.skipped+' duplicates. '+(localAvailable?'Saved in this browser only.':'Tab only — export before signing out.'));
    }catch(error){if(active===sessionId)report('Nothing imported: '+error.message);}
  };
  $('contract-restore').onclick=()=>{if(!sessionId)return;try{const result=mergeContracts(records,SEED_CONTRACTS);persist(result.records);render();report('Added '+result.added+' missing public snapshot records; preserved '+result.skipped+' existing records. '+(localAvailable?'Saved locally.':'Tab only.'));}catch(error){report(error.message);}};
  ['contract-search','contract-kind-filter','contract-stage-filter','contract-status-filter'].forEach(id=>$(id).addEventListener('input',render));
  $('bid-math-form').onsubmit=e=>{e.preventDefault();if(sessionId)calculate();};
  $('bid-math-form').oninput=()=>{if(sessionId)$('bid-math-output').textContent='Inputs changed. Calculate again to update.';};
  $('contract-editor').hidden=true;
}
