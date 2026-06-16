const vm=require('vm'); const fs=require('fs');
let code='';for(const f of ['questionsPart1.js','questionsPart2.js','questionsPart3.js','questionsPart4.js','questionsPart5.js']) code+=fs.readFileSync(f,'utf8')+'\n';
code+='globalThis.__all=[...questionsPart1,...questionsPart2,...questionsPart3,...questionsPart4,...questionsPart5];';
const ctx={globalThis:{}}; vm.createContext(ctx); vm.runInContext(code,ctx);
const all=ctx.globalThis.__all;
console.log('Всего:',all.length,'| 5 опций:',all.every(q=>q.options.length===5),'| correct ok:',all.every(q=>q.correct>=0&&q.correct<5));
const real=all.filter(q=>q.explanation.includes('РЕАЛЬНЫЙ ТЕСТ'));
console.log('Вопросов с пометкой «РЕАЛЬНЫЙ ТЕСТ»:',real.length,'→ id:',real.map(q=>q.id).join(','));
// показать пример
const ex=all.find(q=>q.id===203);
console.log('\nПример id203 explanation:\n',ex.explanation.slice(0,260));
console.log('source:',ex.source);
