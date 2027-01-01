// Separate Rusbek streak and wallet client. Server controls signed balances.
window.RB_MARRA=(()=>{
 const auth=window.RB_AUTH, DAY=86400000, TARGET=300;
 const dayKey=(ms=Date.now())=>new Date(ms+5*3600000).toISOString().slice(0,10);
 const dayMs=d=>Date.parse(d+'T00:00:00Z')-5*3600000;
 const shift=(d,n)=>dayKey(dayMs(d)+n*DAY);
 const uuid=()=>globalThis.crypto?.randomUUID?.()||'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:r&3|8).toString(16)});
 let device=auth.read('rusbek-marra-device',null);if(!device){device=uuid();auth.write('rusbek-marra-device',device)}
 const key=()=> 'rusbek-marra-v8:'+ (auth.session()?.uid||'guest');
 function read(){const raw=auth.read(key(),{});return {local:raw.local||{},server:raw.server||null,purchase:raw.purchase||null}}
 function persist(v,k=key()){auth.write(k,v)}
 function normalizedDays(v=read()){const days={};for(const [d,r] of Object.entries(v.server?.days||{}))days[d]={seconds:Number(r.seconds)||0,frozen:!!r.frozen};for(const [d,n] of Object.entries(v.local||{})){const confirmed=Number(v.server?.localAck?.[d]||0);const r=days[d]||{seconds:0,frozen:false};r.seconds=Math.min(86400,r.seconds+Math.max(0,n-confirmed));if(r.seconds>=TARGET)r.frozen=false;days[d]=r}return days}
 function summary(v=read(),today=dayKey()){const days=normalizedDays(v),keys=Object.keys(days).filter(k=>days[k].seconds>=TARGET||days[k].frozen).sort();let run=0,best=0,prev=null,active=0;for(const k of keys){if(prev!==shift(k,-1))run=0;if(days[k].seconds>=TARGET){run++;active++}best=Math.max(best,run);prev=k}
 const current=prev&&prev>=shift(today,-1)?Math.max(run,v.server?.streak||0):0;const extra=Object.entries(v.local).reduce((sum,[d,n])=>sum+Math.max(0,n-(v.server?.localAck?.[d]||0)),0);
 return {days,today,todaySeconds:days[today]?.seconds||0,current,best:Math.max(best,v.server?.best||0),active:v.server?Math.max(active,Number(v.server.active_days||0)+Object.entries(v.local).filter(([d,n])=>n>=TARGET&&(v.server?.days?.[d]?.seconds||0)<TARGET).length):active,total:v.server?Number(v.server.seconds||0)+extra:Object.values(days).reduce((sum,r)=>sum+r.seconds,0),ice:v.server?.ice||0,server:v.server,next:[3,7,14,30,60,100,180,365].find(n=>n>current)||current}}
 function guestBase(legacy,v=read()){return legacy+5*Object.values(v.local).filter(n=>n>=TARGET).length}
 function balance(legacy,v=read()){if(!auth.session())return window.RB_REWARDS?window.RB_REWARDS.balance(guestBase(legacy,v)):guestBase(legacy,v);return typeof v.server?.balance==='number'?v.server.balance:legacy}
 function tick(now=Date.now()){const v=read(),today=dayKey(now),prev=v.local[today]||0;v.local[today]=Math.min(86400,prev+5);persist(v);return prev<TARGET&&v.local[today]>=TARGET}
 let syncTail=Promise.resolve();
 function sync(){const account=auth.session()?.uid,k=key();if(!account||typeof auth.marraSync!=='function')return Promise.resolve(null);
  const task=async()=>{if(auth.session()?.uid!==account)return null;const sent=read(),days=Object.fromEntries(Object.entries(sent.local).filter(([d])=>d>=shift(dayKey(),-62)&&d<=dayKey()));
   const purchase=sent.purchase;let res=await auth.marraSync({p_device:device,p_days:days,p_purchase:purchase?.id||null,p_amount:purchase?.amount||null});
   if(auth.session()?.uid!==account||!res||typeof res.balance!=='number')return null;
   let rewardResult=null;try{rewardResult=await window.RB_REWARDS?.flush()}catch{/* Keep pending events for the next connection. */}if(auth.session()?.uid!==account)return null;if(rewardResult&&typeof rewardResult.balance==='number')res={...res,balance:rewardResult.balance,credited:rewardResult.credited,reward_version:9};
   const current=read();current.server={...res,localAck:days};if(purchase&&current.purchase?.id===purchase.id)current.purchase=null;
   persist(current,k);return res;
  };
  syncTail=syncTail.then(task,task);return syncTail;
 }
 async function buy(amount){if(!auth.session())throw Error('Muz uchun BEK hisobiga kiring.');if(![1,3].includes(amount))throw Error('Muz soni noto‘g‘ri.');const v=read();if(!v.purchase){v.purchase={id:uuid(),amount};persist(v)}const result=await sync();if(!result)throw Error('Internetga ulaning.');if(result.purchase==='insufficient')throw Error('Tangalar yetarli emas. 1 muz = 100 tanga.');return result}
 async function rank(sort){if(!auth.session()||typeof auth.marraRank!=='function')return [];const account=auth.session().uid;const rows=await auth.marraRank(sort);return auth.session()?.uid===account&&Array.isArray(rows)?rows:[]}
 function countdown(v=read(),now=Date.now()){if(!v.server)return null;const s=v.server,at=Date.parse(s.server_at);if(!Number.isFinite(at))return null;const estimate=Math.max(at,now);const rem=(cursor,hours)=>Math.max(0,Math.ceil((Date.parse(cursor)+hours*3600000-estimate)/60000));return {usage:rem(s.usage_cursor,1),idle:rem(s.idle_cursor,1),expiry:s.reset_at&&Date.parse(s.reset_at)>=Date.parse(s.last_active)?null:rem(s.last_active,72)}}
 return {read,tick,summary,balance,guestBase,sync,buy,rank,countdown,dayKey,shift,device,TARGET};
})();
