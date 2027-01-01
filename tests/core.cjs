const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root={innerHTML:''},balance={textContent:''},toast={style:{}},db={};const location={hash:'#home'};
const context=vm.createContext({window:{addEventListener(){}},document:{querySelector:s=>s==='#app'?root:s==='#balance'?balance:toast,querySelectorAll:()=>[],addEventListener(){}},navigator:{},location,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v},setTimeout:()=>0,clearTimeout(){},console});
for(const file of ['data.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
const run=s=>vm.runInContext(s,context);
assert.equal(run('lessons.length'),12);assert.equal(run('words.length'),100);assert.equal(run('new Set(words.map(w=>w.ru)).size'),100);
assert.match(root.innerHTML,/Salom!/);run("location.hash='#lesson/1';render()");assert.match(root.innerHTML,/Salomlashish/);
run("location.hash='#flash/1';render();flash.flipped=true;render()");assert.match(root.innerHTML,/salom/);
run("location.hash='#quiz/1';render();for(let i=0;i<8;i++){answer(test.questions[test.idx].w.uz);answer(test.questions[test.idx].w.uz);test.idx++;test.answered=false;render()}");
assert.equal(run('state.completed[1]'),100);assert.equal(run('state.coins'),16);
run("startTest('quiz','1');answer(test.questions[0].w.uz)");assert.equal(run('state.coins'),16);
run("startTest('quiz','1');answer('bad answer')");assert.equal(run('Object.keys(state.mistakes).length'),1);
run("location.hash='#quiz/mistakes';render();answer(test.questions[0].w.uz)");assert.equal(run('state.coins'),16);assert.equal(run('Object.keys(state.mistakes).length'),0);
run("location.hash='#spelling/2';render();answer(test.questions[0].w.ru)");assert.equal(run('test.score'),1);
run("state.name='<script>';save();location.hash='#home';render()");assert.match(root.innerHTML,/&lt;script&gt;/);assert.equal(run('load().name'),'<script>');
for(const page of ['home','lessons','lesson/2','level/A2','dictionary','arena','arenaquiz/all','progress','profile','match/3','spelling/3','quiz/3']){run('location.hash='+JSON.stringify('#'+page)+';render()');assert.ok(root.innerHTML.length>80)}
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));assert.equal(manifest.display,'standalone');for(const i of manifest.icons)assert.ok(fs.existsSync(i.src));const sw=fs.readFileSync('sw.js','utf8');for(const f of ['index.html','data.js','app.js','style.css','manifest.webmanifest',...manifest.icons.map(i=>i.src)])assert.ok(sw.includes('./'+f));
console.log('PASS: 12 lessons, 100 unique words, rendering, flashcards, test scores, duplicate reward prevention, mistakes, spelling, persistence, escaping, 12 routes, install manifest and offline asset list.');
