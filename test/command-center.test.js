import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_CONTRACTS, validateContracts, normalizeContract, mergeContracts, updateContract, currentStatus, bidEconomics } from '../assets/contract-data.js';
import { campaignMetrics, taggedUrl, websiteDraft, marketScenario } from '../assets/studio-logic.js';
import { askDraft, assistantConfigured } from '../lib/assistant.js';
import assistantHandler from '../api/assistant/chat.js';
import { memberForUser } from '../lib/access.js';
import { request, responseMock } from './helpers.js';
test('public snapshot is valid, has unique records, and expiration is derived in Eastern Time',()=>{
  const r=validateContracts(SEED_CONTRACTS); assert.equal(r.length,8);
  assert.equal(currentStatus(r[0],new Date('2026-12-28T14:59:59Z')),'Open per source');
  assert.equal(currentStatus(r[0],new Date('2026-12-28T15:00:00Z')),'Deadline passed');
  assert.equal(currentStatus(r[1],new Date('2027-01-08T23:00:00Z')),'Due today · verify time');
  assert.equal(currentStatus(r[1],new Date('2027-01-09T05:00:00Z')),'Deadline passed');
});
test('validate safe source, real calendar date, time zone, and dedupe without overwrite',()=>{
  const row=SEED_CONTRACTS[0];
  for(const patch of [{source:'javascript:alert(1)'},{source:'https://user:pass@example.test/'},{checkedAt:'2026-02-30'},{deadline:'2027-01-01T12:00:00'},{deadline:'2027-01-01T24:00:00Z'}])assert.throws(()=>normalizeContract({...row,...patch}));
  assert.throws(()=>validateContracts([row,{...row,id:'another'}]),/Duplicate/);
  const edited=updateContract(SEED_CONTRACTS,{...row,stage:'Reviewing'});
  const merged=mergeContracts(edited,SEED_CONTRACTS);
  assert.equal(merged.skipped,8);assert.equal(merged.added,0);assert.equal(merged.records.find(r=>r.id===row.id).stage,'Reviewing');
  assert.equal(mergeContracts(edited,[{...row,id:'new-market',title:'Another record',source:'https://example.test/path'}]).added,1);
});
test('bid math correctly handles elapsed whole crew cost and target margin',()=>{
  const m=bidEconomics({rate:30,crewHourly:80,minutes:18,extraCost:0,paidStops:25,targetMargin:20});
  assert.equal(m.breakEvenMinutes,22.5);assert.equal(m.targetMinutes,18);assert.equal(m.profit,150);assert.equal(m.margin,20);assert.equal(m.meetsTarget,true);
  const extra=bidEconomics({rate:30,crewHourly:80,minutes:18,extraCost:3,paidStops:25,targetMargin:20});assert.equal(extra.targetMinutes,15.75);assert.equal(extra.meetsTarget,false);
  assert.throws(()=>bidEconomics({rate:0,crewHourly:80,minutes:18,extraCost:0,paidStops:25,targetMargin:20}));
});
test('campaign metrics keep unknown and zero distinct and never invent revenue',()=>{
  const m=campaignMetrics({spend:'100',leads:'10',booked:'',invoiced:'',impressions:'',clicks:''});
  assert.equal(m.cpl,10);assert.equal(m.costPerBookedJob,null);assert.equal(m.invoiceValuePerAdDollar,null);
  assert.equal(campaignMetrics({spend:'100',leads:'0'}).cpl,null);
  assert.equal(campaignMetrics({spend:'0',leads:'10'}).cpl,0);
  assert.throws(()=>campaignMetrics({impressions:'5',clicks:'6'}));
});
test('UTM uses HTTPS and preserves unrelated query values',()=>{
  const result=new URL(taggedUrl({url:'https://example.test/site?x=1&utm_source=old',source:'facebook',medium:'paid social',campaign:'spring'}));
  assert.equal(result.searchParams.get('x'),'1');assert.equal(result.searchParams.get('utm_source'),'facebook');assert.equal(result.searchParams.get('utm_medium'),'paid social');
  assert.throws(()=>taggedUrl({url:'javascript:alert(1)',source:'a',medium:'b',campaign:'c'}));
});
test('site draft escapes markup, refuses unsafe URLs, and remains noindex',()=>{
  const raw={brand:'Example',service:'Patios',location:'Hartville',headline:'<script>alert(1)</script>',description:'Example service',cta:'Contact',keyword:'patios',metaTitle:'Local patios',metaDescription:'Example meta',ctaUrl:'https://example.test/contact'};
  const draft=websiteDraft(raw);assert.ok(draft.html.includes('&lt;script&gt;'));assert.ok(!draft.html.includes('<script>'));assert.ok(draft.html.includes('noindex,nofollow'));
  assert.throws(()=>websiteDraft({...raw,ctaUrl:'javascript:alert(1)'}));
});
test('paper scenario is hypothetical only and validates numbers',()=>{
  const m=marketScenario({entry:10,exit:12,shares:10,fees:1,stop:8});assert.equal(m.pnl,19);assert.equal(m.returnPct,19);assert.equal(m.lossAtStop,-21);
  assert.throws(()=>marketScenario({entry:0,exit:10,shares:1,fees:0}));
});
test('new owner permissions remain absent for assistant',()=>{
  const env={JARVIS_OWNER_EMAILS:'owner@example.test',JARVIS_ASSISTANT_EMAILS:'assistant@example.test'};
  const user=e=>({id:'x',primaryEmailAddressId:'e',emailAddresses:[{id:'e',emailAddress:e,verification:{status:'verified'}}]});
  for(const area of ['contracts','growth','web','markets','assistant']){
    assert.ok(memberForUser(user('owner@example.test'),env).permissions.includes(area));
    assert.ok(!memberForUser(user('assistant@example.test'),env).permissions.includes(area));
  }
});
test('optional AI requires explicit enable, key and model and never calls when disabled',async()=>{
  let called=false;const f=async()=>{called=true;throw Error('unexpected');};
  assert.equal(assistantConfigured({OPENAI_API_KEY:'secret',JARVIS_AI_MODEL:'test'}),false);
  assert.equal((await askDraft('Question',{env:{},fetcher:f})).status,503);assert.equal(called,false);
  assert.equal((await askDraft('x'.repeat(3001),{env:{},fetcher:f})).status,400);assert.equal(called,false);
});
test('AI request has a fixed endpoint, no tools, no storage, output text only, sanitized errors',async()=>{
  const env={JARVIS_AI_ENABLED:'true',OPENAI_API_KEY:'server-key',JARVIS_AI_MODEL:'test-model'};
  const fake=async(url,options)=>{assert.equal(url,'https://api.openai.com/v1/responses');const body=JSON.parse(options.body);assert.equal(body.model,'test-model');assert.equal(body.store,false);assert.equal(body.max_output_tokens,1200);assert.ok(!('tools' in body));return {ok:true,json:async()=>({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content:[{type:'output_text',text:'draft'}]}]})};};
  assert.deepEqual(await askDraft('Help with marketing',{env,fetcher:fake}),{status:200,body:{text:'draft'}});
  const failed=await askDraft('Question',{env,fetcher:async()=>{throw Error('secret-server-key');}});assert.equal(failed.status,502);assert.ok(!JSON.stringify(failed).includes('secret'));
});
test('AI route rejects anonymous caller before provider request',async()=>{
  Object.assign(process.env,{JARVIS_OWNER_EMAILS:'owner@example.test',CLERK_SECRET_KEY:'test',CLERK_PUBLISHABLE_KEY:'test',JARVIS_APP_ORIGIN:'https://example.test'});
  const res=responseMock();await assistantHandler(request('POST',{}),res);assert.equal(res.statusCode,401);
});
