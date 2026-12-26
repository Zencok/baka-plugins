const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const link='http://nplserver.kuwo.cn/pl.svc?op=pl3_getlist&pid=123&sig=fake%2bsign&encode=utf-8&uid=fixture&sid=fake%20session';
function fixture(format,respond){
 const calls=[],decode=String;
 const request=async raw=>{const u=new URL(raw);calls.push(u);if(u.hostname==='musicpay.kuwo.cn')return{songs:[]};return respond(u,calls.length)};
 const axios={get:async(url,c={})=>{const u=new URL(url);for(const[k,v]of Object.entries(c.params||{}))u.searchParams.set(k,v);return{data:await request(u.toString())}}};axios.default=axios;
 const scope={module:{exports:{}},exports:{},UPDATE_URL:'https://fixture.test/kw.js',URL,Buffer,console:{log(){},error(){}},setTimeout:fn=>fn(),require:name=>name==='axios'?axios:name==='he'?{decode}:name==='buffer'?{Buffer}:{}};
 vm.runInNewContext(fs.readFileSync(format==='v1'?'plugins/v1/kw.js':'plugins/kw.js','utf8'),scope);
 const sdk={settings:{},text:{decodeHtml:decode},bytes:{encode:(v,e='utf8')=>Buffer.from(v,e).toString('hex')},crypto:{randomBytes:n=>'ab'.repeat(n),hash:(a,v)=>crypto.createHash(a).update(Buffer.from(v,'hex')).digest('hex')},log:{error(){},debug(){},warn(){},info(){}},http:{request:async r=>({status:200,headers:{},body:JSON.stringify(await request(r.url))})}};
 return{calls,call:(request)=>scope.module.exports.handlers.discovery.playlists(request,sdk),import:async(input=link)=>{if(format==='v1')return scope.module.exports.importMusicSheet(input);const h=scope.module.exports.handlers,entity=await h.links.resolve({url:input},sdk);let cursor=null,tracks=[],totals=[];do{const p=await h.collections.members({entity,cursor,limit:2},sdk);tracks.push(...p.items);totals.push(p.total);cursor=p.nextCursor;}while(cursor);return{...entity,musicList:tracks,snapshotTotals:totals}}};
}
const song=id=>({id,name:'Track',artist:'Singer',album:'Album'});
for(const format of ['v1','v2']){
 test(`Kuwo ${format} preserves authenticated original query and native completed-page count`,async()=>{
  const f=fixture(format,()=>({errcode:0,pagenum:1,pn:0,info:{id:'123',title:'Fixture',total:5,musiclist:[song('1'),song('2'),song('3')]}}));
  const result=await f.import();assert.equal(f.calls[0].search, new URL(link).search);assert.equal(f.calls.filter(u=>u.hostname==='nplserver.kuwo.cn').length,1);assert.equal(result.worksNum,5);assert.deepEqual(Array.from(result.musicList,x=>x.id),['1','2','3']);if(format==='v2')assert.deepEqual(result.snapshotTotals,[3,3]);
 });
 test(`Kuwo ${format} preserves every auth query byte on later pages and consumes native pages`,async()=>{
  const f=fixture(format,u=>({errcode:0,pagenum:2,pn:Number(u.searchParams.get('pn')||0),info:{id:'123',total:3,musiclist:[song(u.searchParams.get('pn')==='1'?'3':'1')]}}));
  const result=await f.import();assert.equal(f.calls[1].search,new URL(link).search+'&pn=1');assert.equal(result.musicList.length,2);
 });
 test(`Kuwo ${format} rejects unavailable account info without anonymous fallback`,async()=>{
  const f=fixture(format,()=>({errcode:0,info:null}));await assert.rejects(f.import(),/refresh|retry/);assert.equal(f.calls.length,1);
 });
 test(`Kuwo ${format} rejects a failed authenticated second page without replacing the playlist`,async()=>{
  const f=fixture(format,u=>u.searchParams.get('pn')==='1'?{errcode:1}:{errcode:0,pagenum:2,pn:0,info:{id:'123',total:2,musiclist:[song('1')]}});await assert.rejects(f.import(),/refresh|retry/);assert.equal(f.calls.length,2);
 });
 test(`Kuwo ${format} normalizes native alternate IDs and deduplicates snapshot members`,async()=>{
  const f=fixture(format,()=>({errcode:0,pagenum:1,pn:0,info:{id:'123',total:3,musiclist:[{musicrid:'MUSIC_7',name:'Seven'},song('7'),song('8')]}}));const result=await f.import();assert.deepEqual(Array.from(result.musicList,x=>x.id),['7','8']);if(format==='v2')assert.deepEqual(result.snapshotTotals,[2]);
 });
 test(`Kuwo ${format} distinguishes a radio collection from a music playlist`,async()=>{
  const f=fixture(format,()=>({errcode:0,pagenum:1,info:{id:'123',type:'RADIO',songlist:['101','102']}}));await assert.rejects(f.import(),/radio collection/);assert.equal(f.calls.length,1);
 });
 test(`Kuwo ${format} rejects a source that echoes the wrong native page`,async()=>{
  const f=fixture(format,()=>({errcode:0,pagenum:2,pn:0,info:{id:'123',total:2,musiclist:[song('1')]}}));await assert.rejects(f.import(),/pagination changed/);assert.equal(f.calls.length,2);
 });
 test(`Kuwo ${format} rejects malformed source identities`,async()=>{
  const f=fixture(format,()=>({errcode:0,pagenum:1,pn:0,info:{id:'123',total:1,musiclist:[{name:'Missing identity'}]}}));await assert.rejects(f.import(),/invalid track identity/);
 });
}

for (const format of ['v1','v2']) test(`Kuwo ${format} imports mobile newh5app playlist IDs`, async () => {
 const f=fixture(format,u=>{assert.equal(u.searchParams.get('pid'),'3735487589');return {id:'3735487589',title:'Mobile playlist',total:1,musiclist:[song('1')]};});
 const result=await f.import('https://m.kuwo.cn/newh5app/playlist_detail/3735487589?t=plantform&from=ar');
 assert.equal(String(result.id),'3735487589');assert.equal(result.musicList.length,1);
});

test('Kuwo mixed zones keep only matching nonempty playlists and never repeat a zone', async () => {
  const requests = [];
  const reply = url => {
    if (url.hostname === 'mobileinterfaces.kuwo.cn') return [{ list: [
      { type: 'album', digest: '13', id: '1087' },
      { type: 'artist', digest: '4', id: '888' },
      { type: 'ad', id: 'https://example.test' },
      ...['31', '32', '33', '31', '34'].map(id => ({ type: 'songlist', digest: '8', id, name: id })),
    ] }];
    const pid = url.searchParams.get('pid');
    requests.push(pid);
    return { id: pid === '32' ? '99' : pid, title: 'List ' + pid,
      total: pid === '33' ? 0 : 4, musiclist: pid === '33' ? [] : [{ id: 7 }] };
  };
  const { call } = fixture('v2', reply);
  const request = { tag: { id: '211', digest: '43' }, limit: 1 };
  const first = await call(request);
  assert.equal(first.items[0].id, '31');
  assert.equal(first.items[0].title, 'List 31');
  assert.equal(first.items[0].worksNum, 4);
  assert.deepEqual(requests, ['31']);
  assert.ok(first.nextCursor);
  const last = await call({ ...request, cursor: first.nextCursor });
  assert.equal(last.items[0].id, '34');
  assert.deepEqual(requests, ['31', '32', '33', '34']);
  assert.equal(last.nextCursor, null);
});
