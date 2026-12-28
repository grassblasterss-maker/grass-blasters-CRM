// Pure draft/analysis helpers; no API calls or external actions.
const number = (v, label, { min=0, max=1e12, integer=false }={})=>{
  if(v===''||v==null)return null;
  const n=Number(v);
  if(!Number.isFinite(n)||n<min||n>max||(integer&&!Number.isInteger(n)))throw Error('Invalid '+label+'.');
  return n;
};
export function campaignMetrics(raw){
  const spend=number(raw.spend,'spend'), impressions=number(raw.impressions,'impressions',{integer:true}), clicks=number(raw.clicks,'clicks',{integer:true}), leads=number(raw.leads,'unique leads',{integer:true}), booked=number(raw.booked,'distinct booked jobs',{integer:true}), invoiced=number(raw.invoiced,'attributed invoice value');
  const divide=(a,b,scale=1)=>a==null||b==null||b===0?null:a/b*scale;
  if(impressions!=null&&clicks!=null&&clicks>impressions)throw Error('Clicks exceed impressions. Check reporting scope.');
  return {ctr:divide(clicks,impressions,100),cpc:divide(spend,clicks),cpl:divide(spend,leads),leadToJobRatio:divide(booked,leads,100),costPerBookedJob:divide(spend,booked),invoiceValuePerAdDollar:divide(invoiced,spend),spend,impressions,clicks,leads,booked,invoiced};
}
export function taggedUrl(raw){
  let u;try{u=new URL(raw.url);}catch{throw Error('Enter a valid HTTPS landing-page URL.');}
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Use an HTTPS URL without credentials.');
  for(const [key,required] of [['source',true],['medium',true],['campaign',true],['content',false],['term',false]]){
    const v=String(raw[key]??'').trim();if(v.length>120||required&&!v)throw Error('Add '+key+' (maximum 120 characters).');
    if(v)u.searchParams.set('utm_'+key,v);else u.searchParams.delete('utm_'+key);
  }
  return u.href;
}
export function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function safePage(raw){
  const out={};
  for(const [k,n,required] of [['brand',100,true],['service',100,true],['location',100,true],['headline',120,true],['description',600,true],['cta',60,true],['keyword',120,true],['metaTitle',70,true],['metaDescription',160,true],['ctaUrl',1000,false]]){
    const v=String(raw[k]??'').trim();if(v.length>n||required&&!v)throw Error(k+' is required or too long.');out[k]=v;
  }
  if(out.ctaUrl){
    let link;try{link=new URL(out.ctaUrl);}catch{throw Error('Enter a valid HTTPS call-to-action URL or leave it blank.');}
    if(link.protocol!=='https:'||link.username||link.password)throw Error('Use an HTTPS call-to-action URL without credentials.');
    out.ctaUrl=link.href;
  }
  return out;
}
export function websiteDraft(raw){
  const data=safePage(raw), h=escapeHtml;
  const cta=data.ctaUrl?'<a class="cta" href="'+h(data.ctaUrl)+'">'+h(data.cta)+'</a>':'<span class="cta">'+h(data.cta)+' (link pending)</span>';
  const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+h(data.metaTitle)+'</title><meta name="description" content="'+h(data.metaDescription)+'"><style>body{margin:0;font:16px/1.6 system-ui;background:#101b18;color:#f4f8f3}main{max-width:920px;margin:auto;padding:76px 24px}header{font-weight:700;color:#b7e788;border-bottom:1px solid #3c5143;padding:24px;font-size:22px}h1{font-size:clamp(40px,7vw,76px);line-height:1.05;letter-spacing:-.04em}h2,p{max-width:650px}.cta{display:inline-block;margin-top:22px;border-radius:7px;padding:14px 22px;background:#b7e788;color:#172618;font-weight:bold;text-decoration:none}footer{margin-top:80px;color:#adc2b4;font-size:14px}</style></head><body><header>'+h(data.brand)+'</header><main><p>'+h(data.service)+' · '+h(data.location)+'</p><h1>'+h(data.headline)+'</h1><p>'+h(data.description)+'</p>'+cta+'<footer>Draft preview — review facts, links, SEO and accessibility before publishing.</footer></main></body></html>';
  return {data,html,seoChecklist:['Verify service and location against actual coverage.','Use a unique page title and one descriptive H1.','Write substantive local examples and proof; never fabricate testimonials.','Add compressed real job photos with accurate alt text and obtain permissions.','Check mobile speed, forms, link destinations and keyboard accessibility.','Add internal links from services and service-area pages.','Verify consistent public business contact information and Google Business Profile.','After review and deployment, intentionally remove noindex only on the production page, set canonical URL, submit sitemap, inspect indexing and measure valid leads.']};
}
export function marketScenario(raw){
  const entry=number(raw.entry,'entry',{min:.0001}), exit=number(raw.exit,'hypothetical exit',{min:0}), shares=number(raw.shares,'shares',{min:.0001}), fees=number(raw.fees,'total fees'), stop=number(raw.stop,'hypothetical stop',{min:0});
  if([entry,exit,shares,fees].some(v=>v==null))throw Error('Enter entry, hypothetical exit, shares and fees.');
  const capital=entry*shares, pnl=(exit-entry)*shares-fees;
  return {capital,pnl,returnPct:pnl/capital*100,lossAtStop:stop==null?null:(stop-entry)*shares-fees};
}
