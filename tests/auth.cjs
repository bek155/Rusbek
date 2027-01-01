const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
(async()=>{const data={},calls=[],handlers={};let response;
const localStorage={getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v,removeItem:k=>delete data[k]};
const context=vm.createContext({window:{dispatchEvent(){},addEventListener:(n,f)=>handlers[n]=f},localStorage,Event:class{},Date,fetch:async(url,opts)=>{calls.push({url,opts});return {ok:response.ok??true,status:response.status??200,text:async()=>JSON.stringify(response.body)}}});
vm.runInContext(fs.readFileSync('auth.js','utf8'),context);
const auth=context.window.RB_AUTH;
assert.equal(auth.mode(),null);
response={body:{access_token:'test-access',refresh_token:'test-refresh',expires_in:3600,user:{id:'user-a',email:'user@example.test',user_metadata:{username:'Tester'}}}};
await auth.login('user@example.test','mock-password');
assert.equal(auth.session().uid,'user-a');assert.equal(auth.mode(),'account');assert.equal(JSON.stringify(data).includes('mock-password'),false);
assert.match(calls[0].url,/auth\/v1\/token\?grant_type=password/);
response={body:{earned:{'quiz:привет':true}}};await auth.sync({earned:{'quiz:привет':true}});
assert.match(calls[1].url,/rest\/v1\/rpc\/rusbek_sync_v2/);assert.equal(calls[1].opts.headers.Authorization,'Bearer test-access');
response={body:{balance:-20,ack:['test-id']}};await auth.rewardClaim([{id:'test-id'}]);assert.match(calls[2].url,/rusbek_reward_claim_v9/);assert.equal(calls[2].opts.headers.Authorization,'Bearer test-access');
auth.logout();assert.equal(auth.mode(),null);assert.equal(data['rusbek-v2-session'],undefined);auth.guest();assert.equal(auth.mode(),'guest');
response={body:{user:{id:'user-b'}}};assert.equal(await auth.signup('Tester','user@example.test','mock-password'),null);
assert.equal(auth.session(),null);
console.log('PASS: shared Auth endpoint, token-scoped Rusbek sync, no password persistence, isolated session, local signout and signup confirmation handling.');
})().catch(e=>{console.error(e);process.exit(1)})
