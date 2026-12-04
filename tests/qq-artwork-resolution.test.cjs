const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
for(const file of ['qq.js','qq-k.js']) {
 const source=fs.readFileSync(path.join(__dirname,'../plugins',file),'utf8');
 const load=()=>{const context={module:{exports:{}}};vm.runInNewContext(source,context);return context;};
 test(`${file}: known QQ thumbnail URLs use verified resolution and preserve image identity`,()=>{
  const c=load();
  for(const [input,expected] of [
   ['http://y.gtimg.cn/music/photo_new/T001R150x150M000artist_11.jpg?x=a+b#keep','https://y.gtimg.cn/music/photo_new/T001R800x800M000artist_11.jpg?x=a+b#keep'],
   ['https://y.gtimg.cn/music/photo_new/T001R300x300M000artist.jpg','https://y.gtimg.cn/music/photo_new/T001R800x800M000artist.jpg'],
   ['//qpic.y.qq.com/music_cover/a%2Fb/300?n=1&n=1','https://qpic.y.qq.com/music_cover/a%2Fb/600?n=1&n=1'],
   ['https://music-file.y.qq.com/songlist/u/cover.jpg?imageView2/4/w/300/h/300&x=a%2Bb#keep','https://music-file.y.qq.com/songlist/u/cover.jpg?imageView2/4/w/800/h/800&x=a%2Bb#keep'],
  ])assert.equal(c.qqArtworkUrl(input),expected);
  for(const [input,expected] of [
   ['https://y.gtimg.cn/music/photo_new/T001R800x800M000artist_11.jpg?x=a+b#keep','https://y.gtimg.cn/music/photo_new/T001M000artist_11.jpg?x=a+b#keep'],
   ['https://y.gtimg.cn/music/photo_new/T002R800x800M000album_1.jpg','https://y.gtimg.cn/music/photo_new/T002M000album_1.jpg'],
   ['https://qpic.y.qq.com/music_cover/id/300?n=1&n=1','https://qpic.y.qq.com/music_cover/id/1000?n=1&n=1'],
   ['https://music-file.y.qq.com/songlist/u/id.jpg?imageView2/4/w/300/h/300&n=1#keep','https://music-file.y.qq.com/songlist/u/id.jpg?n=1#keep'],
  ])assert.equal(c.qqArtworkUrl(input,true),expected);
  for(const url of ['https://y.gtimg.cn/music/photo_new/T001R1200x1200M000artist.jpg','https://qpic.y.qq.com/music_cover/a/600?n=1','https://music-file.y.qq.com/songlist/u/original.jpg?n=1&n=1','https://y.gtimg.cn.evil.test/music/photo_new/T001R150x150M000x.jpg','https://other.test/music_cover/a/300','https://y.gtimg.cn/music/photo_new/T002R180x180M000album.jpg'])assert.equal(c.qqArtworkUrl(url),url);
 });
 function sdk(reply){return {settings:{},log:{error(){},warn(){},info(){},debug(){}},
  bytes:{encode:(v,e='utf8')=>Buffer.from(v,e).toString('hex'),decode:(v,e='utf8')=>Buffer.from(v,'hex').toString(e)},
  crypto:{hash:(a,h)=>crypto.createHash(a).update(Buffer.from(h,'hex')).digest('hex')},text:{decodeHtml:s=>String(s).replace(/&amp;/g,'&')},
  http:{request:async r=>({status:200,body:reply(r)})}};}
 test(`${file}: existing artist entities refresh their cover without song lookup or identity mutation`,async()=>{
  const c=load(),host=sdk(()=>{throw Error('unexpected HTTP');});
  const entity={id:4558,type:'artist',name:'Artist',singerMID:'mid',avatar:'http://y.gtimg.cn/music/photo_new/T001R150x150M000mid_11.jpg',opaque:'keep'};
  for(const handler of [c.module.exports.handlers.entities.get,c.module.exports.handlers.collections.get]){
   const result=await handler({entity},host);assert.equal(result.avatar,'https://y.gtimg.cn/music/photo_new/T001M000mid_11.jpg');
   assert.equal(result.id,4558);assert.equal(result.opaque,'keep');assert.equal(result.singerMID,'mid');
  }
  assert.match(entity.avatar,/R150x150/);
 });
 test(`${file}: exported playlist search returns a high-resolution cover`,async()=>{
  const c=load(),image='http://qpic.y.qq.com/music_cover/identity/300?n=1';
  const host=sdk(()=>{
   if(file==='qq-k.js')return JSON.stringify({code:0,req_1:{code:0,data:{meta:{ret:0,sum:1,nextpage:-1},body:{songlist:{list:[{dissid:'1',dissname:'Playlist',creator:{name:'Creator'},song_count:5,imgurl:image}]}}}}});
   const b64=v=>Buffer.from(v).toString('base64');return {dataHex:Buffer.from(JSON.stringify({code:0,meta:{ret:0,sum:1,nextpage:-1},body:{item_songlist:[{dissid:'1',dissname:b64('Playlist'),nickname:b64('Creator'),songnum:5,logo:image}]}})).toString('hex')};
  });
  const result=await c.module.exports.handlers.search({query:'Playlist',kind:'sheet',limit:30},host);
  assert.equal(result.items[0].artwork,'https://qpic.y.qq.com/music_cover/identity/600?n=1');assert.equal(result.items[0].id,'1');
 });
 test(`${file}: all catalog response forms and singer references share the same image policy`,()=>{
  const c=load();const artist={id:1,avatar:'https://y.gtimg.cn/music/photo_new/T001R150x150M000mid.jpg'};
  const input={items:[{id:2,singerList:[artist]}],entity:artist,sheetItem:{artwork:'https://qpic.y.qq.com/music_cover/a/300?n=1'},pinned:[artist]};
  const result=c.qqArtworkResult(input);
  assert.match(result.items[0].singerList[0].avatar,/R800x800/);assert.equal(result.entity.avatar,'https://y.gtimg.cn/music/photo_new/T001M000mid.jpg');assert.match(result.pinned[0].avatar,/R800x800/);assert.match(result.sheetItem.artwork,/\/1000\?/);
  assert.match(input.entity.avatar,/R150x150/);
  assert.deepEqual(c.qqArtworkResult(result),result);
 });
}
