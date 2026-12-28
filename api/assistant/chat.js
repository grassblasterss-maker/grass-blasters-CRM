import { requireMember } from '../../lib/access.js';
import { methodNotAllowed, asObject, contentLengthTooLarge, getHeader } from '../../lib/http.js';
import { askDraft } from '../../lib/assistant.js';
export default async function handler(req,res){
  if(req.method!=='POST')return methodNotAllowed(res,['POST']);
  if(!await requireMember(req,res,'assistant'))return;
  if(contentLengthTooLarge(req,16384))return res.status(413).json({error:'request_too_large'});
  if(!/^application\/json(?:;|$)/i.test(getHeader(req,'content-type')||''))return res.status(415).json({error:'json_required'});
  const body=asObject(req.body);
  // Model/provider/URL/instructions are never accepted from the browser.
  if(Object.keys(body).some(k=>k!=='question'))return res.status(400).json({error:'invalid_question'});
  const result=await askDraft(body.question);
  return res.status(result.status).json(result.body);
}
