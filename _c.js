const vm=require('vm'); const fs=require('fs');
let code='';for(const f of ['questionsPart1.js','questionsPart2.js','questionsPart3.js','questionsPart4.js','questionsPart5.js']) code+=fs.readFileSync(f,'utf8')+'\n';
code+='globalThis.__all=[...questionsPart1,...questionsPart2,...questionsPart3,...questionsPart4,...questionsPart5];';
const ctx={globalThis:{}}; vm.createContext(ctx); vm.runInContext(code,ctx);
const all=ctx.globalThis.__all;
const src=all.filter(q=>q.source.includes('сверь'));
const expl=all.filter(q=>q.explanation.includes('ВНИМАНИЕ'));
console.log('source со «сверь»:',src.length,'| explanation с ВНИМАНИЕ:',expl.length);
console.log('id со «сверь»:',src.map(q=>q.id).join(','));
