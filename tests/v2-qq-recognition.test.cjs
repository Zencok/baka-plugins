const test=require('node:test');
const assert=require('node:assert/strict');
const plugin=require('../plugins/qq.js');
test('qq recognition validates inputs without network',async()=>{
  assert.ok(plugin.manifest.capabilities.includes('recognition.identify'));
  let calls=0;
  const sdk={http:{request:async()=>{calls++;throw Error('unexpected network');}}};
  for(const payload of [null,{}, {format:'wav'}, {audioFP:'invalid',duration:0}])
    await assert.rejects(plugin.handlers.recognition.identify({payload},sdk),{code:'invalid_request'});
  assert.equal(calls,0);
});
