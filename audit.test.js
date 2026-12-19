import {check,normalize} from './audit.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('only domains, limited and deduplicated',()=>{
 assert.deepEqual(normalize(['EXAMPLE.org.','example.org']),['example.org']);
 for(const bad of [[],['a@b.com'],['https://foo.net'],['x..org'],Array(26).fill('example.org')]) assert.throws(()=>normalize(bad));
});
test('errors stay separate',async()=>{
 for(const mock of [async()=>{throw Error()},async()=>({ok:false,status:429}),async()=>({ok:true,json:async()=>({})})]){
  const row=await check('example.org',mock);
  assert.notEqual(row.status,'ok');assert.equal(row.has_mx,undefined);
 }
});
test('output excludes potential mailbox suggestions',async()=>{
 const data={domain:'example.org',has_mx:false,has_spf:true,has_dmarc:true,is_disposable:false,common_patterns:['x']};
 const row=await check(data.domain,async()=>({ok:true,json:async()=>({code:'ok',data})}));
 assert.equal(row.has_mx,false);assert.equal(row.status,'ok');assert.ok(!('common_patterns' in row));
});
