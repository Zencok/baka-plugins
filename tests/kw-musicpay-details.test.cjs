const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
function fixture(format,rows){
 const calls=[];
 const invoke=async(url,params)=>{const u=new URL(url);for(const[k,v]of Object.entries(params||{}))u.searchParams.set(k,v);calls.push(u);assert.equal(u.origin,'https://musicpay.kuwo.cn');assert.equal(u.pathname,'/music.pay');assert.equal(u.searchParams.get('op'),'query');if(rows instanceof Error)throw rows;return{songs:typeof rows==='function'?rows(u):rows}};
 const axios={get:async(url,options={})=>({data:await invoke(url,options.params)})};axios.default=axios;
 const decode=s=>String(s).replace(/&amp;/g,'&');
 const scope={module:{exports:{}},exports:{},UPDATE_URL:'https://fixture.test/kw.js',Buffer,console:{error(){}},require:name=>name==='axios'?axios:name==='he'?{decode}:name==='buffer'?{Buffer}:{}};
 let source=fs.readFileSync(format==='v1'?'plugins/kw.js':'plugins/v2/kw.js','utf8');
 if(format==='v1')source+='\nmodule.exports.__batch=getKuwoBatchDetails;';else source=source.replace('entity: (entity) => getMusicInfo(entity),','__batch: getKuwoBatchDetails, entity: (entity) => getMusicInfo(entity),');
 vm.runInNewContext(source,scope);
 const sdk={settings:{},text:{decodeHtml:decode},bytes:{encode:(v,e='utf8')=>Buffer.from(v,e).toString('hex')},crypto:{hash:(a,v)=>crypto.createHash(a).update(Buffer.from(v,'hex')).digest('hex')},log:{error(){},warn(){},debug(){},info(){}},http:{request:async r=>({status:200,headers:{},body:JSON.stringify(await invoke(r.url))})}};
 return{calls,batch:ids=>format==='v1'?scope.module.exports.__batch(ids):scope.operations(sdk).__batch(ids),get:input=>format==='v1'?scope.module.exports.getMusicInfo(input):scope.module.exports.handlers.entities.get({entity:input},sdk)};
}
const info={id:123,name:'Actual &amp; title',artist:'Alice&Bob',artistid:1,allartistid:'1&2',album:'Album',albumid:0,duration:229,albumPic:'https://cover.test/120/album.jpg',N_MINFO:'level:ff,bitrate:2000,format:flac,size:20m;level:p,bitrate:320,format:mp3,size:4m',mkvrid:7674502,token:'private',audio:['private audio']};
for(const format of ['v1','v2']){
 test(`Kuwo ${format} refreshes cached placeholders using exact musicpay ID only`,async()=>{
  const f=fixture(format,[{...info,id:999,name:'Wrong song'},info]);
  const result=await f.get({id:'MUSIC_123',title:'Old',artwork:'https://old.test/image',qualities:{master:{}}});
  assert.equal(f.calls.length,1);assert.equal(f.calls[0].searchParams.get('ids'),'123');assert.equal(result.id,'MUSIC_123');assert.equal(result.title,'Actual & title');assert.equal(result.albumId,0);assert.equal(result.duration,229);assert.equal(result.artwork,'https://cover.test/500/album.jpg');assert.equal(result.mvId,'7674502');assert.deepEqual(Array.from(result.singerList,x=>String(x.id)),['1','2']);assert.ok(result.qualities.flac);assert.ok(result.qualities['320k']);assert.equal(result.qualities.master,undefined);assert.equal(result.qualities['128k'],undefined);assert.equal(result.token,undefined);assert.equal(result.audio,undefined);
 });
 test(`Kuwo ${format} does not accept another song with the same title`,async()=>{
  const f=fixture(format,[{...info,id:999}]);assert.equal(await f.get({id:123,title:info.name}),null);assert.equal(f.calls.length,1);
 });
 test(`Kuwo ${format} preserves numeric business identity and authoritative empty album`,async()=>{
  const f=fixture(format,[{...info,album:'',albumid:0,albumPic:'',N_MINFO:undefined,MINFO:'bitrate:128,format:mp3,size:1m'}]);
  const result=await f.get({id:123,album:'Stale',albumId:9,artwork:'https://old.test/image'});assert.equal(result.id,123);assert.equal(result.album,'');assert.equal(result.albumId,0);assert.equal(result.artwork,'');assert.ok(result.qualities['128k']);assert.equal(result.qualities.flac,undefined);
 });
 test(`Kuwo ${format} distinguishes sparse authorization rows and missing metadata`,async()=>{
  const f=fixture(format,[{id:123,audio:[],token:'private'}]);assert.equal(await f.get({id:123,title:'Cached title',qualities:{flac:{}}}),null);assert.equal(f.calls.length,1);
 });
 test(`Kuwo ${format} returns no fabricated quality when pay metadata omits MINFO`,async()=>{
  const f=fixture(format,[{...info,N_MINFO:undefined}]);const result=await f.get({id:123});assert.equal(Object.keys(result.qualities).length,0);
 });
 test(`Kuwo ${format} reports unavailable metadata without returning stale cache`,async()=>{
  const f=fixture(format,new Error('fixture unavailable'));assert.equal(await f.get({id:123,title:'Cached',artwork:'https://old.test/a',qualities:{flac:{}}}),null);assert.equal(f.calls.length,1);
 });
 test(`Kuwo ${format} clears stale MV and qualities for authoritative native zero and empty metadata`,async()=>{
  const f=fixture(format,[{...info,N_MINFO:'',MINFO:'level:p,bitrate:320,format:mp3,size:4m',mvpayinfo:{vid:0},albumPic:undefined}]);const result=await f.get({id:123,mvId:'999',qualities:{master:{}},artwork:'https://old.test/a'});assert.equal(result.mvId,undefined);assert.equal(Object.keys(result.qualities).length,0);assert.equal(result.artwork,'https://old.test/a');
 });
 test(`Kuwo ${format} rejects invalid song identities without requesting metadata`,async()=>{
  const f=fixture(format,[info]);assert.equal(await f.get({id:'not-an-id'}),null);assert.equal(f.calls.length,0);
 });
}

for(const format of ['v1','v2']){
 test(`Kuwo ${format} batches765 unique song IDs in one query and matches unordered replies`,async()=>{
  const f=fixture(format,u=>u.searchParams.get('ids').split(',').toReversed().map(id=>({id,name:'Song'})).concat({id:'999999',name:'Foreign'}));
  const ids=Array.from({length:765},(_,i)=>String(i+1));const result=await f.batch([...ids,'MUSIC_1','0','bad']);
  assert.equal(f.calls.length,1);assert.equal(result.size,765);assert.equal(result.has('999999'),false);assert.equal(f.calls[0].searchParams.get('ids'),ids.join(','));
 });
 test(`Kuwo ${format} bounds huge batches by count and encoded URL length`,async()=>{
  const f=fixture(format,u=>u.searchParams.get('ids').split(',').map(id=>({id,name:'Song'})));
  assert.equal((await f.batch(Array.from({length:2001},(_,i)=>String(i+1)))).size,2001);assert.deepEqual(f.calls.map(u=>u.searchParams.get('ids').split(',').length),[2000,1]);
  const g=fixture(format,u=>u.searchParams.get('ids').split(',').map(id=>({id,name:'Song'})));
  const ids=Array.from({length:500},(_,i)=>String(10000000000000000000n+BigInt(i)));
  assert.equal((await g.batch(ids)).size,500);assert.equal(g.calls.length,1);assert.ok(g.calls.every(u=>encodeURIComponent(u.searchParams.get('ids')).length<=520000));
 });
}

for(const format of ['v1','v2'])test(`Kuwo ${format} splits size failures into bounded batches and discards authorization fields`,async()=>{
 let attempt=0;const f=fixture(format,u=>{if(++attempt===1)throw Error('response exceeds 16 MB');return u.searchParams.get('ids').split(',').map(id=>({id,name:'Song',token:'private',audio:['private']}));});
 const result=await f.batch(Array.from({length:765},(_,i)=>String(i+1)));
 assert.equal(result.size,765);assert.deepEqual(f.calls.map(u=>u.searchParams.get('ids').split(',').length),[765,383,382]);
 assert.equal(result.get('1').token,undefined);assert.equal(result.get('1').audio,undefined);
});
