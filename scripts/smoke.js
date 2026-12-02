import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit',detached:true});
let browser;
try {
  for(let i=0;i<60;i++){try{if((await fetch('http://127.0.0.1:4173/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  browser=await chromium.launch({headless:true});
  const page=await browser.newPage({viewport:{width:1280,height:800}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.text().includes('[Vue warn]'))errors.push(message.text());});
  page.on('response',response=>{if(response.url().startsWith('http://127.0.0.1:4173')&&response.status()>=400)errors.push(response.status()+' '+response.url());});
  async function visible(locator){await locator.waitFor({state:'visible',timeout:10000});}
  async function text(value){await visible(page.getByText(value,{exact:true}));}
  await page.goto('http://127.0.0.1:4173/');
  await text('Найдено: 10 из 10');
  await page.getByRole('button',{name:'Добавить',exact:true}).click();
  await text('Введите название');
  await page.getByPlaceholder('Название',{exact:true}).fill('Проверочная задача');
  await page.getByRole('button',{name:'Добавить',exact:true}).click();
  const card=page.locator('article.card').filter({has:page.getByRole('heading',{name:'Проверочная задача',exact:true})});
  await visible(card);
  await card.locator('select').selectOption('done');
  await page.locator('.filters select').selectOption('done');
  await visible(card);
  await card.getByRole('button',{name:'Удалить'}).click();
  await card.waitFor({state:'detached'});
  await page.getByRole('button',{name:'loading',exact:true}).click();
  await text('Загрузка...');
  await page.getByRole('button',{name:'error',exact:true}).click();
  await text('Test error');
  await page.getByRole('button',{name:'empty',exact:true}).click();
  await text('Нет подходящих записей.');
  await page.getByRole('button',{name:'success',exact:true}).click();
  await text('Найдено: 10 из 10');
  await page.getByRole('button',{name:'missing_optional'}).click();
  await visible(page.getByRole('heading',{name:'Без статуса'}));
  await page.getByRole('button',{name:'Данные ПР 12'}).click();
  await text('Найдено: 12 из 12');
  await page.getByRole('button',{name:'Проверка повреждённых записей'}).click();
  await text('Найдено: 3 из 3');
  assert.equal(await page.getByRole('heading',{name:'Без названия'}).count(),2);
  await page.getByPlaceholder('Название задачи').fill('xxxxxxxx');
  await text('Нет подходящих записей.');
  await page.setViewportSize({width:375,height:812});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'Нет горизонтального переполнения');
  assert.deepEqual(errors,[]);
  console.log('Production preview: сценарии интерфейса пройдены, ошибок Vue/JS нет.');
} finally {
  if(browser)await browser.close();
  try{process.kill(-server.pid,'SIGTERM');}catch{}
}
