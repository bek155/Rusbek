// Service worker lifecycle and offline asset behavior with a Cache API mock.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
 const event={},cacheMap=new Map(),scope='https://example.test/Rusbek/';
 const key=x=>new URL(typeof x==='string'?x:x.url,scope).href;
 const caches={async open(n){if(!cacheMap.has(n))cacheMap.set(n,new Map());const data=cacheMap.get(n);return {async addAll(files){for(const f of files)data.set(key(f),fs.readFileSync(f==='./'?'index.html':f,'utf8'))},async match(x){return data.get(key(x))}}},async keys(){return [...cacheMap.keys()]},async delete(n){return cacheMap.delete(n)}};
 cacheMap.set('rusbek-v6',new Map());cacheMap.set('other-app',new Map());
 let claimed=false,skip=false;const self={registration:{scope},clients:{async claim(){claimed=true}},skipWaiting(){skip=true},addEventListener(n,fn){event[n]=fn}};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,fetch:async()=>{throw Error('offline')}});
 let p;event.install({waitUntil(x){p=x}});await p;
 assert.ok(cacheMap.has('rusbek-v10'));assert.ok(cacheMap.get('rusbek-v10').size>=20);
 event.message({data:'SKIP_WAITING'});assert.equal(skip,true);
 event.activate({waitUntil(x){p=x}});await p;assert.equal(claimed,true);assert.equal(cacheMap.has('rusbek-v6'),false);assert.equal(cacheMap.has('other-app'),true);
 for(const f of ['index.html','app.js','rewards.js','marra.js','b1-builder.js',...Array.from({length:8},(_,i)=>'b1-0'+(i+1)+'.js'),'a2-builder.js',...Array.from({length:7},(_,i)=>'a2-0'+(i+1)+'.js')]){
 event.fetch({request:{method:'GET',url:scope+f,mode:f==='index.html'?'navigate':'same-origin'},respondWith(x){p=x}});assert.equal(await p,fs.readFileSync(f,'utf8'));
 }
 console.log('PASS: v10 service worker asset install, old-cache cleanup and offline navigation/script retrieval (mock Cache API).');
})().catch(e=>{console.error(e);process.exitCode=1});
