const vm=require('vm'); const fs=require('fs');
let code='';
for(const f of ['questionsPart1.js','questionsPart2.js','questionsPart3.js','questionsPart4.js','questionsPart5.js']) code+=fs.readFileSync(f,'utf8')+'\n';
code+='globalThis.__all=[...questionsPart1,...questionsPart2,...questionsPart3,...questionsPart4,...questionsPart5];';
const ctx={globalThis:{}}; vm.createContext(ctx); vm.runInContext(code,ctx);
const all=ctx.globalThis.__all;
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function shuffleOptions(q){const idx=q.options.map((opt,i)=>({opt,o:i}));const sh=shuffle(idx);return{options:sh.map(x=>x.opt),correctIdx:sh.findIndex(x=>x.o===q.correct)};}
// Simulate: for each q, after shuffle the correctIdx must point to the original correct option text
let ok=true;
for(const q of all){
  for(let t=0;t<20;t++){
    const s=shuffleOptions(q);
    if(s.options[s.correctIdx]!==q.options[q.correct]){ok=false;console.log('MISMATCH q',q.id);break;}
  }
}
console.log('Перемешивание сохраняет правильный ответ:',ok);
// index.html references
const html=fs.readFileSync('index.html','utf8');
console.log('index.html грузит 5 файлов вопросов:',['questionsPart1.js','questionsPart2.js','questionsPart3.js','questionsPart4.js','questionsPart5.js'].every(f=>html.includes(f)));
console.log('Заголовок про приводы:',html.includes('Приводы')&&html.includes('207 вопросов'));
console.log('Шкала экзамена обновлена (28-30=5):',html.includes('correct >= 28'));
// Источники: сколько вопросов с пометкой "сверь с лектором"
const flagged=all.filter(q=>q.source.includes('сверь')||q.explanation.includes('ВНИМАНИЕ'));
console.log('Вопросов с пометкой «сверь с лектором»:',flagged.length);
console.log('Секции и кол-во:');
[...new Set(all.map(q=>q.section))].forEach(s=>console.log('  ',s,'—',all.filter(q=>q.section===s).length));
