import test from 'node:test';
import assert from 'node:assert/strict';
import {handle} from '../supabase/functions/ada-reader/handler.mjs';
const config={get:k=>({SUPABASE_URL:'https://test.invalid',SUPABASE_ANON_KEY:'test-key',SUPABASE_SERVICE_ROLE_KEY:'server-secret',ANTHROPIC_API_KEY:'provider-secret'})[k]};
const reader='test-reader-id';
const payload={reader,lang:'tr',message:'Home Alone',previous:'',includePrevious:false,consent:true};
async function run(changes={},opt={}) {
  const calls=[];
  const request=new Request('https://test.invalid/',{method:opt.method||'POST',headers:{authorization:opt.token??'Bearer test-token','content-type':'application/json'},body:opt.method?undefined:JSON.stringify({...payload,...changes})});
  const response=await handle(request,config,async(url,params)=>{
    calls.push({url,...params});
    if(url.endsWith('/user'))return Response.json({id:reader,email_confirmed_at:'confirmed',...opt.user},{status:opt.auth||200});
    if(url.includes('/rpc/'))return Response.json(opt.remaining===undefined?4:opt.remaining);
    if(url==='https://api.anthropic.com/v1/messages')return Response.json({stop_reason:'end_turn',content:[{type:'text',text:'Response'}]},{status:opt.api||200});
    throw Error('unexpected service');
  });
  return {calls,status:response.status,data:response.status===204?null:await response.json()};
}
test('No provider call without opt-in, valid account, bounded question and permission for selected context',async()=>{
  for(const [changes,opt] of [[{}, {method:'OPTIONS'}],[{}, {token:''}],[{reader:'other'}],[{lang:'fr'}],[{lang:'constructor'}],[{message:' '}],[{message:'A'.repeat(601)}],[{message:'A'.repeat(26000)}],[{consent:false}],[{previous:'old'}],[{includePrevious:true}],[{coordinates:'test'}],[{images:[]}],[{}, {auth:401}],[{}, {user:{is_anonymous:true}}],[{}, {user:{email_confirmed_at:null}}]]){
    const r=await run(changes,opt);assert.ok(r.status>=400||r.status===204);assert.ok(r.calls.length<=1);
  }
});
test('Reader quota is enforced before calling the model and never receives text',async()=>{
  for(const remaining of [-1,5,{},null]){
    const r=await run({},{remaining});assert.equal(r.status,remaining===-1?429:503);assert.equal(r.calls.length,2);
    assert.ok(r.calls[1].url.endsWith('reserve_ada_reader_request'));
    assert.deepEqual(JSON.parse(r.calls[1].body),{reader});
  }
});
for(const [lang,name] of Object.entries({tr:'Turkish',en:'English',de:'German'})){
  test('Only approved text sent to provider in '+lang,async()=>{
    const r=await run({lang},{remaining:0});assert.equal(r.status,200);assert.equal(r.calls.length,3);
    const call=r.calls[2];assert.doesNotMatch(JSON.stringify(call),/test-reader-id|test-token|server-secret/);
    const sent=JSON.parse(call.body);assert.ok(sent.system.includes(name));assert.deepEqual(JSON.parse(sent.messages[0].content),{question:'Home Alone'});
    assert.deepEqual(r.data,{reply:'Response',remaining:0});
  })
}
test('Last exchange is optional. Provider failures give a safe status.',async()=>{
  const r=await run({previous:'chosen',includePrevious:true});assert.match(r.calls[2].body,/chosen/);
  const err=await run({},{api:500});assert.equal(err.status,502);assert.deepEqual(err.data,{error:'unavailable'});
});
