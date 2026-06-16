const vm=require('vm'),fs=require('fs');let code='';
for(const f of ['questionsPart1.js','questionsPart2.js','questionsPart3.js','questionsPart4.js','questionsPart5.js'])code+=fs.readFileSync(f,'utf8')+'\n';
code+='globalThis.A=[...questionsPart1,...questionsPart2,...questionsPart3,...questionsPart4,...questionsPart5];';
const ctx={globalThis:{}};vm.createContext(ctx);vm.runInContext(code,ctx);const a=ctx.globalThis.A;
console.log('Всего:',a.length,'| correct в диапазоне:',a.every(q=>q.correct>=0&&q.correct<q.options.length));
console.log('id уникальны:',new Set(a.map(q=>q.id)).size===a.length);
const real=a.filter(q=>q.source.includes('реального теста'));
console.log('Вопросов «из реального теста»:',real.length);
// показать 3 исправленных
for(const id of [59,200,203]){const q=a.find(x=>x.id===id);console.log('\nid'+id+':',q.question.slice(0,60));q.options.forEach((o,i)=>console.log((i===q.correct?'  ✅ ':'  ⬜ ')+o.slice(0,72)));}
