// Original B1 lessons. 12 topic terms + 20 new mandatory terms + 10 targeted review units.
// Each lesson has a connected five-sentence reading, 5 grammar/sentence tasks and 5 separate cloze tasks.
(()=>{
const rows=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const pairs=s=>s.trim().split(';').map(x=>x.trim().split('|'));
const norm=x=>x.trim().toLowerCase().replace(/ё/g,'е').replace(/[‘’ʻʼ`]/g,"'");
const question=(prompt,answer,wrong)=>({prompt,answer,options:[answer,...wrong]});
window.addB1=(n,title,topic,grammar,lex,newWords,reviewId,examples,cloze,practice)=>{
 const words=pairs(lex),mandatory=pairs(newWords),used=new Set([...words,...mandatory].map(x=>norm(x[0])));
 const review=window.RB_LESSONS.find(l=>l.id===100+reviewId);
 if(!review)throw Error('B1 review source '+reviewId);
 for(const w of [...review.mandatory,...review.words])if(!used.has(norm(w[0]))&&mandatory.length<30){mandatory.push([...w]);used.add(norm(w[0]))}
 const tasks=rows(examples).map(row=>{
  const [ru,uz,base,answer,...wrong]=row.split('|');
  if(!ru||!uz||!base||!answer||!ru.includes(answer)||wrong.length!==3)throw Error('B1 '+n+' bad example '+row);
  const at=ru.indexOf(answer);
  return {example:[ru,uz],build:{base:base.split(' / '),uz,answers:[ru.replace(/[.!?]+$/,'')]},q:question(ru.slice(0,at)+'___'+ru.slice(at+answer.length)+' — '+uz,answer,wrong)}
 });
 const fill=rows(cloze).map(x=>{const [p,a,...w]=x.split('|');return question(p,a,w)});
 if(words.length!==12||pairs(newWords).length!==20||mandatory.length!==30||used.size!==42||tasks.length!==5||fill.length!==5||practice.length!==3||[...tasks.map(t=>t.q),...fill].some(q=>q.options.length!==4||new Set(q.options.map(norm)).size!==4||!q.prompt.includes('___')))throw Error('B1 '+n+' incomplete '+[words.length,mandatory.length,used.size,tasks.length,fill.length]);
 window.RB_LESSONS.push({id:200+n,number:n,level:'B1',title,topic,icon:'📗',full:true,planned:false,grammar,words,mandatory,reviewCount:10,examples:tasks.map(t=>t.example),reading:tasks.map(t=>t.example[0]).join(' '),translation:tasks.map(t=>t.example[1]).join(' '),prompt:practice[0],sample:tasks.map(t=>t.example[0]).join(' '),practice,grammarQuestions:tasks.map(t=>t.q),sentenceBuild:tasks.map(t=>t.build),cloze:fill});
};
})();
// Supplementary B1 vocabulary: thematic collocations and transferable academic units.
window.addB1C=(n,title,topic,grammar,lex,mandatory,examples,cloze,practice)=>{
 const pool=['принимать решение|qaror qabul qilmoq','делать вывод|xulosa chiqarmoq','учитывать обстоятельства|vaziyatni hisobga olmoq','достигать цели|maqsadga erishmoq','нести ответственность|masʼuliyatni zimmasiga olmoq','сравнивать варианты|variantlarni solishtirmoq','выражать мнение|fikr bildirmoq','объяснять причину|sababni tushuntirmoq','предлагать решение|yechim taklif qilmoq','проверять сведения|maʼlumotlarni tekshirmoq','соблюдать правила|qoidalarga rioya qilmoq','оценивать результат|natijani baholamoq','планировать заранее|oldindan rejalashtirmoq','обращать внимание|eʼtibor qaratmoq','прилагать усилия|saʼy-harakat qilmoq','находить возможность|imkoniyat topmoq','обмениваться опытом|tajriba almashmoq','решать проблему|muammoni hal qilmoq','приводить пример|misol keltirmoq','подводить итоги|yakun yasamoq'];
 const used=new Set((lex+';'+mandatory).split(';').map(x=>x.split('|')[0].trim().toLowerCase()));
 const extra=[];for(let i=0;i<pool.length&&extra.length<10;i++){const w=pool[(i+(n-16)*3)%pool.length];if(!used.has(w.split('|')[0]))extra.push(w)}
 window.addB1(n,title,topic,grammar,lex,mandatory+';'+extra.join(';'),(n-1)%35+1,examples,cloze,practice);
};
