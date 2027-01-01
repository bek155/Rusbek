// Original A2 course builder. Each lesson supplies 12 topic and 30 mandatory
// lexical units, 5 sentence-production examples and 5 separate cloze tests.
// IDs 101–135 keep A1 progress and rewards stable.
(() => {
const lines=s=>s.trim().split('\n').map(r=>r.trim()).filter(Boolean);
const pairs=s=>s.trim().split(';').map(r=>r.trim().split('|'));
const mk=(p,a,wrong)=>({prompt:p,answer:a,options:[a,...wrong]});
window.addA2=(n,title,topic,grammar,lex,required,examples,cloze,practice)=>{
 const words=pairs(lex),mandatory=pairs(required);
 const tasks=lines(examples).map(row=>{
  const [base,ru,uz,answer,...wrong]=row.split('|');
  if(!ru.includes(answer)||wrong.length!==3)throw Error('A2 '+n+': example mismatch '+row);
  return {example:[ru,uz],build:{base:base.split(' / '),uz,answers:[ru.replace(/[.!?]+$/,'')]},question:mk(ru.replace(answer,'___')+' — '+uz,answer,wrong)};
 });
 const fill=lines(cloze).map(row=>{const [p,a,...w]=row.split('|');return mk(p,a,w)});
 if(words.length!==12||mandatory.length!==30||tasks.length!==5||fill.length!==5||fill.some(x=>x.options.length!==4))throw Error('A2 '+n+': incomplete content '+[words.length,mandatory.length,tasks.length,fill.length]);
 const texts=tasks.map(x=>x.example[0]),translations=tasks.map(x=>x.example[1]);
 window.RB_LESSONS.push({id:100+n,number:n,level:'A2',title,topic,icon:'📘',full:true,planned:false,grammar,words,mandatory,examples:tasks.map(x=>x.example),reading:texts.join(' '),translation:translations.join(' '),prompt:practice[0],sample:texts.slice(0,3).join(' '),practice,grammarQuestions:tasks.map(x=>x.question),sentenceBuild:tasks.map(x=>x.build),cloze:fill});
};
})();
