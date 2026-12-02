import { readdirSync,readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(dir+'/'+x.name):[dir+'/'+x.name]);}
for(const file of [...walk('src'),...walk('scripts'),...walk('tests')]){
 if(file.endsWith('.js'))execFileSync(process.execPath,['--check',file],{stdio:'inherit'});
 if(file.endsWith('.vue')){
  const text=readFileSync(file,'utf8');
  if(/:key="index"|v-model="item\./.test(text))throw new Error('Проверьте key или prop: '+file);
 }
}
console.log('Статические проверки JS и шаблонов завершены.');
