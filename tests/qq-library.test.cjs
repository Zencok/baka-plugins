const crypto = require("node:crypto");
const test = require("node:test");
const assert = require("node:assert/strict");
for (const name of ["qq","qq-k"]) test(name+" account song IDs retain order and metadata", async () => {
  const {handlers} = require("../plugins/"+name+".js");
  let batch = 0;
  let pageData = {ids:[2,1,3,2],total:4};
  const sdk = {settings:{qq_user_id:"fixture"},    bytes: { encode: text => Buffer.from(text).toString('hex'), decode: (hex, encoding) => Buffer.from(hex, 'hex').toString(encoding || 'utf8') },
    crypto: { hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex'), randomBytes: size => 'ab'.repeat(size) },
    http:{request:async r=>{
      if (r.url.endsWith("/api/playlists")) return {status:200,body:{code:0,data:{playlists:[]}}};
      if (r.url.includes("/api/list?")) {
        assert.equal(r.headers.Accept,"application/vnd.lyramesh.track-ids+json");
        return {status:200,body:{code:0,data:pageData}};
      }
      batch++;
      assert.ok(!JSON.stringify(r).includes("fixture"));
      const data={code:0,req:{code:0,data:{tracks:[1,2].map(id=>({id,mid:"mid"+id,title:"Song"+id,
        singer:[{name:"Artist"}],album:{title:"Album"},file:{size_flac:12345},mv:{vid:"video"}}))}}};
      return {status:200,body:r.responseType==="json"?data:JSON.stringify(data)};
    }}};
  const [entity]=(await handlers.library.playlists({},sdk)).items;
  const members = (cursor = null) => handlers.collections.members({entity,kind:"music",limit:4,cursor},sdk);
  const page = await members();
  const {items}=page;
  assert.equal(batch,1);
  assert.deepEqual(items.map(x=>x.id),[2,1,2]);
  assert.equal(items[0].artist,"Artist");
  assert.equal(items[0].album,"Album");
  assert.ok(items[0].qualities.flac);
  assert.equal(items[0].mvVid,"video");
  assert.equal(page.total, undefined);
  assert.equal(page.nextCursor, null);
  pageData = {ids:[2,1,3,2],total:6};
  const head = await members();
  assert.ok(head.nextCursor);
  assert.equal(head.total, undefined);
  pageData = {ids:[1],total:6};
  const tail = await members(head.nextCursor);
  assert.equal(tail.nextCursor, null);
  assert.equal(tail.total, undefined);
  pageData = {ids:[],total:6};
  await assert.rejects(members(head.nextCursor));
  pageData = {ids:[3],total:1};
  await assert.rejects(members());
  pageData = {ids:[],total:0};
  assert.deepEqual((await members()).items, []);
});
