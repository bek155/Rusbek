const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root={innerHTML:''},balance={textContent:''},toast={style:{}},db={};const location={hash:'#home'};
let mockSession=null,mockMode='guest';const auth={session:()=>mockSession,mode:()=>mockMode,read:(k,d)=>db[k]===undefined?d:JSON.parse(db[k]),write:(k,v)=>db[k]=JSON.stringify(v),logout(){mockSession=null;mockMode=null},guest(){mockSession=null;mockMode='guest'}};
const context=vm.createContext({window:{RB_AUTH:auth,addEventListener(){}},document:{body:{classList:{toggle(){}}},querySelector:s=>s==='#app'?root:s==='#balance'?balance:toast,querySelectorAll:()=>[],addEventListener(){}},navigator:{},location,localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v},setTimeout:()=>0,clearTimeout(){},console});
for(const file of ['data.js','course_v3.js','course_v4.js','course_v5.js','course_v6.js','a2-builder.js','a2-01.js','a2-02.js','a2-03.js','a2-04.js','a2-05.js','a2-06.js','a2-07.js','b1-builder.js','b1-01.js','b1-02.js','b1-03.js','b1-04.js','b1-05.js','b1-06.js','b1-07.js','b1-08.js','rewards.js','marra.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
const run=s=>vm.runInContext(s,context);
assert.equal(run('lessons.length'),100);assert.equal(run('words.length'),4200);assert.equal(run('new Set(words.filter(w=>w.lesson<=25).map(w=>w.ru)).size'),1050);assert.equal(run('courseList("A2").length'),35);assert.equal(run('dictionaryWords.length'),run('new Set(words.map(w=>norm(w.ru)+"|"+norm(w.uz))).size'));
assert.equal(run('lessons.filter(l=>l.full).length'),100);assert.equal(run('lessons.filter(l=>l.planned).length'),0);
assert.match(root.innerHTML,/Salom!/);run("location.hash='#lessons';render()");assert.equal((root.innerHTML.match(/data-go="lesson\//g)||[]).length,25);
run("location.hash='#level/A2';render()");assert.equal((root.innerHTML.match(/data-go="lesson\//g)||[]).length,35);assert.match(root.innerHTML,/A2 · Elementar/);
run("location.hash='#level/B1';render()");assert.equal((root.innerHTML.match(/data-go="lesson\//g)||[]).length,40);assert.match(root.innerHTML,/B1 · Mustaqil/);
run("location.hash='#lesson/201';render()");assert.match(root.innerHTML,/← B1 darslar/);
run("location.hash='#lesson/101';render()");assert.match(root.innerHTML,/1\. Tarjimai hol/);assert.match(root.innerHTML,/← A2 darslar/);
for(const id of [...Array.from({length:25},(_,i)=>i+1),...Array.from({length:35},(_,i)=>i+101),...Array.from({length:40},(_,i)=>i+201)]){
 run('location.hash="#lesson/'+id+'";render()');assert.equal((root.innerHTML.match(/class="lesson section-row"/g)||[]).length,7);
 for(const slug of ['theory','topic','mandatory','practice']){run('location.hash="#section/'+id+'/'+slug+'";render()');assert.ok(root.innerHTML.length>300)}
 assert.equal(run('pool("'+id+'-m").length'),30);assert.equal(run('pool("'+id+'-t").length'),12);
 for(const [mode,n] of [['topicquiz',12],['mandatoryquiz',30],['practicequiz',5],['clozequiz',5],['quiz',30]]){
  run('location.hash="#'+mode+'/'+id+'";render()');assert.equal(run('test.questions.length'),n);assert.equal(run('new Set(test.questions.map(q=>q.w.ru)).size'),n);
  assert.equal(run('test.questions.every(q=>q.options.length===4&&new Set(q.options.map(norm)).size===4&&q.options.includes(q.w.uz))'),true);
 }
}
run("location.hash='#lesson/1';render()");assert.match(root.innerHTML,/Salomlashish/);
run("location.hash='#flash/1-t';render();flash.flipped=true;render()");assert.match(root.innerHTML,/salom/);
run("location.hash='#mandatoryquiz/1';render();for(let i=0;i<30;i++){answer(test.questions[test.idx].w.uz);answer(test.questions[test.idx].w.uz);test.idx++;test.answered=false;render()}");
assert.equal(run('state.completed["mandatory:1"]'),100);assert.equal(run('walletBalance()'),30);assert.equal(run('completed()'),0);
run("startTest('mandatoryquiz','1');answer(test.questions[0].w.uz)");assert.equal(run('walletBalance()'),30);
run("startTest('mandatoryquiz','1');answer('bad answer')");assert.equal(run('Object.values(state.mistakes).filter(Boolean).length'),1);
run("location.hash='#quiz/mistakes';render();answer(test.questions[0].w.uz)");assert.equal(run('walletBalance()'),29);assert.equal(run('Object.values(state.mistakes).filter(Boolean).length'),0);
run("location.hash='#quiz/1';render();for(let i=0;i<30;i++){answer(test.questions[test.idx].w.uz);test.idx++;test.answered=false;render()}");assert.equal(run('state.completed[1]'),100);assert.equal(run('state.completed["final:1"]'),100);assert.equal(run('completed()'),1);assert.equal(run('walletBalance()'),119);
run("location.hash='#spelling/2-m';render();answer(test.questions[0].w.ru)");assert.equal(run('test.score'),1);assert.equal(run('walletBalance()'),120);
// All 100 sentence builders render 5 prompts, with 5 cloze questions each.
for(const id of [...Array.from({length:25},(_,i)=>i+1),...Array.from({length:35},(_,i)=>i+101),...Array.from({length:40},(_,i)=>i+201)]){
 run('location.hash="#sentence/'+id+'";render()');assert.equal(run('sentence.questions.length'),5);
 assert.match(root.innerHTML,/word-chip/);
 assert.equal(run('sentence.questions.every(q=>q.base.length>=2&&q.answers.length>=1&&q.answers.every(a=>/[а-яё]/i.test(a)))'),true);
}
run("location.hash='#sentence/6';render();sentenceAnswer('  Я ПЬЮ ВОДУ!  ')");
assert.equal(run('sentence.correct'),true);assert.equal(run('walletBalance()'),121);assert.equal(run('state.writing["s:6:0"]'),'Я ПЬЮ ВОДУ!');
run("sentenceAnswer('wrong')");assert.equal(run('sentence.score'),1);assert.equal(run('walletBalance()'),121);
run("sentence.idx++;sentence.answered=false;sentence.selected='';render();sentenceAnswer('Я люблю каша')");
assert.equal(run('sentence.correct'),false);assert.match(root.innerHTML,/Namuna bilan mos kelmadi/);
run("for(let i=2;i<5;i++){sentence.idx=i;sentence.answered=false;sentence.selected='';render();sentenceAnswer(sentence.questions[i].answers[0])}sentence.idx=5;sentence.answered=false;render()");
assert.equal(run('state.completed["sentence:6"]'),80);assert.equal(run('walletBalance()'),123);
run("startSentence(lessons[5]);sentenceAnswer(sentence.questions[0].answers[0])");assert.equal(run('walletBalance()'),123);
run("location.hash='#clozequiz/6';render();for(let i=0;i<5;i++){answer(test.questions[test.idx].w.uz);test.idx++;test.answered=false;render()}");assert.equal(run('state.completed["cloze:6"]'),100);assert.equal(run('walletBalance()'),128);assert.equal(run('completed()'),1);
run("location.hash='#lesson/25';render()");assert.match(root.innerHTML,/A1 takrorlash/);assert.equal((root.innerHTML.match(/class="lesson section-row"/g)||[]).length,7);
run("location.hash='#quiz/25';render()");assert.equal(run('new Set(test.questions.filter(q=>!q.w.grammar).map(q=>q.w.lesson)).size'),25);assert.equal(run('test.questions.filter(q=>q.w.grammar).length'),5);assert.match(root.innerHTML,/A1 yakuniy testi/);
run("location.hash='#quiz/135';render()");assert.equal(run('test.questions.length'),30);assert.equal(run('new Set(test.questions.filter(q=>!q.w.grammar).map(q=>q.w.lesson)).size'),25);assert.equal(run('test.questions.filter(q=>q.w.grammar).length'),5);assert.equal(run('test.questions.every(q=>q.w.lesson>=101)'),true);assert.match(root.innerHTML,/A2 yakuniy testi/);
run("location.hash='#quiz/240';render()");assert.equal(run('test.questions.length'),30);assert.equal(run('new Set(test.questions.filter(q=>!q.w.grammar).map(q=>q.w.lesson)).size'),25);assert.equal(run('test.questions.filter(q=>q.w.grammar).length'),5);assert.equal(run('test.questions.every(q=>q.w.lesson>=201)'),true);assert.match(root.innerHTML,/B1 yakuniy testi/);
run("location.hash='#quiz/101';render();for(let i=0;i<30;i++){answer(test.questions[test.idx].w.uz);test.idx++;test.answered=false;render()}");assert.equal(run('state.completed[101]'),100);assert.equal(run('state.completed[1]'),100);assert.equal(run('completed("A1")'),1);assert.equal(run('completed("A2")'),1);
run("location.hash='#match/1-t';render();for(let i=0;i<12;i++){answer(test.questions[test.idx].w.uz);test.idx++;test.answered=false;render()}");assert.equal(run('walletBalance()'),223);
run("render()");assert.equal(run('walletBalance()'),223);
const guestCoins=run('walletBalance()');
run("state.name='<script>';save();location.hash='#home';render()");assert.match(root.innerHTML,/&lt;script&gt;/);assert.equal(run('load().name'),'<script>');
mockMode=null;run('render()');assert.match(root.innerHTML,/Yagona BEK hisob/);mockMode='guest';
assert.equal(run("accountKey()"),'rusbek-v1-state');mockSession={uid:'account-a',name:'A',email:'a@example.test'};mockMode='account';run('switchAccount()');assert.equal(run('state.coins'),0);assert.equal(run('accountKey()'),'rusbek-v2-state:account-a');run("state.earned['quiz:привет']=true;save()");assert.equal(run('state.coins'),2);mockSession={uid:'account-b',name:'B',email:'b@example.test'};run('switchAccount()');assert.equal(run('state.coins'),0);mockSession={uid:'account-a',name:'A',email:'a@example.test'};run('switchAccount()');assert.equal(run('state.coins'),2);mockSession=null;mockMode='guest';run('switchAccount()');assert.equal(run('walletBalance()'),guestCoins);
for(const page of ['home','lessons','lesson/2','lesson/6','level/A2','level/B1','dictionary','arena','arenaquiz/all','progress','profile','match/3-m','spelling/3-t','quiz/3']){run('location.hash='+JSON.stringify('#'+page)+';render()');assert.ok(root.innerHTML.length>80)}
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));assert.equal(manifest.display,'standalone');for(const i of manifest.icons)assert.ok(fs.existsSync(i.src));const sw=fs.readFileSync('sw.js','utf8');for(const f of ['index.html','data.js','course_v3.js','course_v4.js','course_v5.js','course_v6.js','a2-builder.js','a2-01.js','a2-02.js','a2-03.js','a2-04.js','a2-05.js','a2-06.js','a2-07.js','rewards.js','b1-builder.js','b1-01.js','b1-02.js','b1-03.js','b1-04.js','b1-05.js','b1-06.js','b1-07.js','b1-08.js','rewards.js','marra.js','app.js','auth.js','style.css','manifest.webmanifest',...manifest.icons.map(i=>i.src)])assert.ok(sw.includes('./'+f));
console.log('PASS: 100 complete seven-section lessons (25 A1 + 35 A2 + 40 B1), 4200 vocabulary entries including review, 30 mandatory and 30 final questions per lesson, progress & rewards, account isolation, old routes and offline assets.');
