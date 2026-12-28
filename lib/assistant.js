// Server-only optional draft assistant. No tools, credentials, or account data are sent.
export function assistantConfigured(env=process.env) {
  return env.JARVIS_AI_ENABLED==='true' && Boolean(env.OPENAI_API_KEY && env.JARVIS_AI_MODEL);
}
const INSTRUCTIONS='You are Jarvis, a draft and planning assistant for a small landscaping business owner. Help with public-source contract research, bidding assumptions, business planning, creative drafts, website structure, SEO and educational market research. You have no live market feed, account access, internet browsing, customer records, tools, or ability to send, purchase, publish, trade or execute anything. Never claim an external action or data retrieval. Distinguish known facts from assumptions, flag source verification, never invent market quotes, revenue, customer statements, results or deadlines. Do not provide personalized trade instructions or recommendations; provide educational explanations and hypothetical risk scenarios only. Do not request credentials or private personal records. Avoid promises of profits. Keep answers concise and useful, and mark drafts for human review.';
export async function askDraft(question,{env=process.env,fetcher=fetch}={}) {
  if(typeof question!=='string'||!question.trim()||question.length>3000)return {status:400,body:{error:'invalid_question'}};
  if(!assistantConfigured(env))return {status:503,body:{error:'ai_not_configured'}};
  try {
    const response=await fetcher('https://api.openai.com/v1/responses',{
      method:'POST',headers:{'Authorization':'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({model:env.JARVIS_AI_MODEL,input:question.trim(),instructions:INSTRUCTIONS,store:false,max_output_tokens:1200}),
      signal:AbortSignal.timeout(11_000)
    });
    if(!response.ok)return {status:response.status===429?429:502,body:{error:response.status===429?'ai_rate_limited':'ai_unavailable'}};
    const data=await response.json();
    if(data.status!=='completed')return {status:502,body:{error:'ai_incomplete'}};
    const output=(Array.isArray(data.output)?data.output:[]).filter(x=>x?.type==='message'&&x.role==='assistant').flatMap(x=>Array.isArray(x.content)?x.content:[]).filter(x=>x?.type==='output_text'&&typeof x.text==='string').map(x=>x.text).join('\n').trim();
    if(!output)return {status:502,body:{error:'ai_unavailable'}};
    return {status:200,body:{text:output.slice(0,16000)}};
  }catch{return {status:502,body:{error:'ai_unavailable'}};}
}
