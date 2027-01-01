// Deutschbek-style rewards. Signed accounts submit answers, never a token amount.
window.RB_REWARDS=(()=>{
 const auth=window.RB_AUTH;
 const key=()=> 'rusbek-rewards-v9:'+ (auth.session()?.uid||'guest');
 const uuid=()=>globalThis.crypto?.randomUUID?.()||'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:r&3|8).toString(16)});
 const norm=x=>String(x??'').normalize('NFC').trim().toLowerCase().replace(/ё/g,'е').replace(/[‘’ʻʼ`]/g,"'").replace(/\s+/g,' ');
 const read=()=>{const r=auth.read(key(),{});return {pending:Array.isArray(r.pending)?r.pending:[],once:r.once||{},delta:Number(r.delta)||0}};
 const persist=(r,k=key())=>auth.write(k,r);
 function record(kind,item,answer,options={}){
  const {correct=false,word,legacy={},base=0,pairs}=options;
  const r=read(),e={id:uuid(),at:Date.now(),kind,item,answer:String(answer??'')};if(pairs)e.pairs=pairs;
  if(auth.session()){r.pending.push(e);persist(r);return null}
  let delta=kind==='match'?Math.min(5,pairs?.length||0):correct?(kind==='final'?3:1):-1;
  if(kind==='card'&&!correct)return 0;
  const award=(kind==='card'?norm(word?.ru):word&&!word.grammar?norm(word.ru)+'|'+norm(word.uz):item);
  const onceKey=kind+':'+award;
  if(delta>0){
    const old=word?.ru||item;
    const previous=kind==='final'?['quiz:'+old]:kind==='sentence'?['sentence:'+item]:kind==='spelling'?['spelling:'+old]:kind==='quiz'?['topicquiz:','mandatoryquiz:','practicequiz:','clozequiz:','arena:'].map(p=>p+old):[];
    if(r.once[onceKey]||previous.some(k=>legacy[k]))return 0;
    r.once[onceKey]=true;
  }
  // Deutschbek guest wallet cannot drop below zero; signed wallets can.
  delta=Math.max(-Math.max(0,base+r.delta),delta);r.delta+=delta;persist(r);return delta;
 }
 function balance(base){return auth.session()?base:Math.max(0,base+read().delta)}
 function pendingCount(){return read().pending.length}
 async function flush(){const uid=auth.session()?.uid;if(!uid||typeof auth.rewardClaim!=='function')return null;const k=key();let result=null;
  for(let i=0;i<5;i++){if(auth.session()?.uid!==uid)return result;const batch=read().pending.slice(0,80);if(!batch.length)break;
   const res=await auth.rewardClaim(batch);if(auth.session()?.uid!==uid)return null;if(!res||typeof res.balance!=='number'||!Array.isArray(res.ack))throw Error('Token server javobi noto‘g‘ri.');
   const ack=new Set(res.ack);const current=read();current.pending=current.pending.filter(e=>!ack.has(e.id));persist(current,k);result=res;if(!ack.size)break;
  }return result;
 }
 return {record,balance,read,pendingCount,flush};
})();
