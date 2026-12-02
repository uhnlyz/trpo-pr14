import {readFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import {filterItems} from '../src/logic.js';
const cases=JSON.parse(readFileSync('public/data/performance_cases.json','utf8'));
const items=Array.from({length:cases[0].items},(_,i)=>({id:i,title:'Запись '+i,status:i%2?'done':'new'}));
for(const [name,n] of [[cases[0].case,1],[cases[1].case,cases[1].switches]]){
 for(const repeats of [3,1]){
  const start=performance.now();let calls=0,total=0;
  for(let i=0;i<n;i++){let result;for(let j=0;j<repeats;j++){result=filterItems(items,i%2?'new':'done','');calls++;}total+=result.length;}
  console.log(name,repeats===3?'до (повторные вычисления)':'после (одно вычисление)',{calls,total,ms:(performance.now()-start).toFixed(3)});
 }
}
