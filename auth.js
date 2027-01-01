// Separate client session keys on the common GitHub Pages origin.
// Only this project's publishable key is used; passwords never enter localStorage.
window.RB_AUTH = (() => {
 const URL='https://gcodvokjgwqndtflpvva.supabase.co';
 const KEY='sb_publishable_prTGTYGt-hPTtgmtDZvtqQ_hy8sxl4T';
 const SESSION='rusbek-v2-session', MODE='rusbek-v2-mode';
 const read=(key,fallback=null)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}};
 const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
 const remove=key=>{try{localStorage.removeItem(key)}catch{}};
 let session=read(SESSION), refreshing=null, epoch=0;
 function store(d){if(!d.access_token||!d.refresh_token||!d.user?.id)throw Error('Hisob ma’lumoti to‘liq emas.');session={access_token:d.access_token,refresh_token:d.refresh_token,expires_at:Date.now()+(d.expires_in||3600)*1000,uid:d.user.id,name:d.user.user_metadata?.username||'',email:d.user.email||''};write(SESSION,session);write(MODE,'account');return session}
 async function request(path,body,token,method='POST'){
   let r;
   try{r=await fetch(URL+path,{method,headers:{apikey:KEY,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},...(method==='GET'?{}:{body:JSON.stringify(body||{})})})}catch{throw Error('Internetga ulanib qayta urinib ko‘ring.')}
   const text=await r.text();let d;try{d=JSON.parse(text)}catch{d=null}
   if(!r.ok){let e=new Error(d?.msg||d?.message||d?.error_description||'Serverga ulanishda xato.');e.status=r.status;throw e}return d;
 }
 async function login(email,password){const e=++epoch;const d=await request('/auth/v1/token?grant_type=password',{email,password});if(e!==epoch)throw Error('Kirish bekor qilindi.');return store(d)}
 async function signup(username,email,password){const e=++epoch;const d=await request('/auth/v1/signup',{email,password,data:{username}});if(e!==epoch)throw Error('Kirish bekor qilindi.');if(!d?.access_token)return null;return store(d)}
 async function token(){if(!session)throw Error('Hisobga kiring.');if(session.expires_at>Date.now()+60000)return session.access_token;if(refreshing)return refreshing;const e=epoch,rt=session.refresh_token;refreshing=request('/auth/v1/token?grant_type=refresh_token',{refresh_token:rt}).then(d=>{if(e!==epoch)throw Error('Hisob o‘zgardi.');return store(d).access_token}).catch(err=>{if(e===epoch&&[400,401,403].includes(err.status)){session=null;remove(SESSION);remove(MODE);window.dispatchEvent(new Event('rb-auth-expired'))}throw err}).finally(()=>{refreshing=null});return refreshing}
 async function sync(patch){const t=await token();return request('/rest/v1/rpc/rusbek_sync_v2',{p_patch:patch},t)}
 async function marraSync(args){const t=await token();return request('/rest/v1/rpc/rusbek_marra_sync_v8',args,t)}
 async function rewardClaim(events){const t=await token();return request('/rest/v1/rpc/rusbek_reward_claim_v9',{p_events:events},t)}
 async function marraRank(sort){const t=await token();return request('/rest/v1/rpc/rusbek_marra_rank_v8',{p_sort:sort},t)}
 function logout(){epoch++;session=null;remove(SESSION);remove(MODE)}
 function guest(){logout();write(MODE,'guest')}
 return {read,write,remove,session:()=>session,mode:()=>session?'account':read(MODE)==='guest'?'guest':null,login,signup,sync,marraSync,marraRank,rewardClaim,logout,guest};
})();
