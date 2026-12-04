const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
for(const file of ['qq.js','qq-k.js']) test(`${file} signs every musicu transport with exact body or decoded query data`,()=>{
 const source=fs.readFileSync(path.join(__dirname,'../plugins',file),'utf8').replace(/\r\n/g,'\n');
 const declaration=source.match(/  function signedMusicuUrl\([^\n]*\) \{[\s\S]*?\n  \}/)[0];
 const payloads=[];const context={zzcSign:payload=>{payloads.push(payload);return 'zzcfixture';}};
 vm.runInNewContext(declaration+'\nthis.sign=signedMusicuUrl;',context);
 const json=JSON.stringify({req:{query:'line + & 😃',content:'a\\nb'}});
 const post=context.sign('http://e.y.qq.com/cgi-bin/musicu.fcg?sign=old&x=a+b',json);
 assert.equal(post,'http://e.y.qq.com/cgi-bin/musicu.fcg?x=a+b&sign=zzcfixture');assert.equal(payloads.at(-1),json);
 const query=encodeURIComponent(json);const get=context.sign('https://u.y.qq.com/cgi-bin/musicu.fcg?g_tk=5381&data='+query+'&sign=a&sign=b#fragment');
 assert.equal(get,'https://u.y.qq.com/cgi-bin/musicu.fcg?g_tk=5381&data='+query+'&sign=zzcfixture#fragment');assert.equal(payloads.at(-1),json);
 context.sign('https://u.y.qq.com/cgi-bin/musicu.fcg?data=%7B%22q%22%3A%22a+b%22%7D');assert.equal(payloads.at(-1),'\{"q":"a b"\}');
 assert.throws(()=>context.sign('https://u.y.qq.com/cgi-bin/musicu.fcg'),/signable/);
 for(const url of ['https://u.y.qq.com/cgi-bin/musics.fcg?sign=original','https://other.test/api?data=x'])assert.equal(context.sign(url,json),url);
});
