import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../src/lib/destinations.json',import.meta.url)));
test('contains at least 10 real city entries',()=>assert.ok(data.length>=10));
test('IDs are unique',()=>assert.equal(new Set(data.map(x=>x.id)).size,data.length));
test('all entries have valid location coordinates and highlights',()=>{for(const d of data){assert.match(d.name,/\S/);assert.ok(d.lat>=-90&&d.lat<=90);assert.ok(d.lng>=-180&&d.lng<=180);assert.ok(d.highlights.length>=2);}});
test('route sample cities exist',()=>{for(const id of ['chennai','mahabalipuram','puducherry','bengaluru'])assert.ok(data.some(d=>d.id===id));});
