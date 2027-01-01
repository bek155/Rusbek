const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
(async()=>{
 const data={},requests=[];let user=null,rankRows=[{name:'Test',balance:-42,streak:3,seconds:900,me:true}],response={balance:20,credited:10,ice:0,streak:0,best:0,seconds:0,days:{},server_at:new Date().toISOString(),last_active:new Date().toISOString(),usage_cursor:new Date().toISOString(),idle_cursor:new Date().toISOString()};
 const auth={session:()=>user,read:(k,f)=>data[k]===undefined?f:JSON.parse(data[k]),write:(k,v)=>data[k]=JSON.stringify(v),marraSync:async args=>{requests.push(args);return {...response}},marraRank:async s=>{requests.push(s);return rankRows}};
 const c=vm.createContext({window:{RB_AUTH:auth},console,Date});vm.runInContext(fs.readFileSync('marra.js','utf8'),c);const m=c.window.RB_MARRA;
 const today=m.dayKey(),yesterday=m.shift(today,-1);
 for(let i=0;i<59;i++)assert.equal(m.tick(),false);assert.equal(m.summary().todaySeconds,295);assert.equal(m.tick(),true);assert.equal(m.tick(),false);assert.equal(m.summary().current,1);assert.equal(m.balance(20),25);
 for(let i=0;i<60;i++)m.tick(Date.parse(yesterday+'T12:00:00Z'));assert.equal(m.summary().current,2);assert.equal(m.balance(20),30);
 user={uid:'a'};assert.equal(m.summary().todaySeconds,0);assert.equal(m.balance(20),20);for(let i=0;i<60;i++)m.tick();
 response={...response,balance:25,streak:1,best:1,seconds:300,days:{[today]:{seconds:300,frozen:false}}};await m.sync();assert.equal(m.summary().todaySeconds,300);assert.equal(m.balance(20),25);assert.equal(requests[0].p_days[today],300);await m.sync();assert.equal(m.summary().todaySeconds,300);
 response={...response,balance:-120};await m.sync();assert.equal(m.balance(20),-120);
 response={...response,balance:80,ice:1,purchase:'ok'};await m.buy(1);assert.equal(requests.at(-1).p_amount,1);assert.equal(m.summary().ice,1);assert.ok(requests.at(-1).p_purchase);assert.equal(m.read().purchase,null);
 assert.equal((await m.rank('tokens'))[0].balance,-42);
 user={uid:'b'};assert.equal(m.summary().todaySeconds,0);assert.equal(m.summary().ice,0);user=null;assert.equal(m.summary().current,2);
 const frozen={local:{},server:{days:{[m.shift(today,-2)]:{seconds:300},[yesterday]:{seconds:0,frozen:true},[today]:{seconds:300}},best:2,streak:2,seconds:600,ice:0}};
 assert.equal(m.summary(frozen).current,2);assert.equal(m.summary(frozen).best,2);
 console.log('PASS: 5-minute target, daily bonus once, streak, ice bridge, server sync replay, negative balance, purchase and account isolation.');
})().catch(e=>{console.error(e);process.exitCode=1});
