import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeItems,filterItems} from '../src/logic.js';
const read = file => JSON.parse(readFileSync(new URL('../public/data/'+file,import.meta.url)));
test('B04: отсутствующее название',()=>{const rows=normalizeItems(read('broken_items.json'));assert.equal(rows.length,3);assert.equal(rows[1].title,'Без названия');assert.equal(rows[2].title,'Без названия');assert.equal(filterItems(rows,'all','OK').length,1)});
test('B03: уникальные id',()=>{assert.equal(normalizeItems([{id:1,title:'a'},{id:1,title:'b'},null]).length,1)});
test('фильтр не меняет исходный массив',()=>{const rows=normalizeItems(read('items.json'));const before=JSON.stringify(rows);assert.equal(filterItems(rows,'done','').length,5);assert.equal(JSON.stringify(rows),before)});
test('краевые случаи',()=>{const [a,b]=read('edge_cases.json');assert.deepEqual(normalizeItems(a.items),[]);assert.equal(normalizeItems(b.items)[0].status,'new')});
