import {test} from 'node:test';
import assert from 'node:assert/strict';
import {listedCatalog,catalog} from '../dist/catalog.js';
import {deviceNames,groupNames} from '../dist/device-labels.js';

test('each library item has a distinct Thai name, international name and translated category',()=>{
 const names=new Set();
 for(const d of listedCatalog()){
  const [thai,english]=deviceNames(d);
  assert.match(thai,/[ก-ฮ]/,d.type);
  assert.match(english,/[a-z]/i,d.type);
  assert.ok(groupNames[d.group]);
  assert.ok(!names.has(thai),thai);names.add(thai);
 }
});
test('changing a sensor symbol changes its displayed type',()=>{
 assert.match(deviceNames(catalog.sim_rollerNO,0)[1],/Roller Limit/);
 assert.match(deviceNames(catalog.sim_rollerNO,2)[1],/Pressure/);
});
