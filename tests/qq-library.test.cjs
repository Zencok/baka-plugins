const crypto = require("node:crypto");
const test = require("node:test");
const assert = require("node:assert/strict");
for (const name of ["qq","qq-k"]) test(name+" account song IDs retain order and metadata", async () => {
  const {handlers} = require("../plugins/"+name+".js");
  let batch = 0;
  const sdk = {settings:{qq_user_id:"fixture"},    bytes: { encode: text => Buffer.from(text).toString('hex'), decode: (hex, encoding) => Buffer.from(hex, 'hex').toString(encoding || 'utf8') },
    crypto: { hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex'), randomBytes: size => 'ab'.repeat(size) },
    http:{request:async r=>{
      if (r.url.endsWith("/api/playlists")) return {status:200,body:{code:0,data:{playlists:[]}}};
      if (r.url.includes("/api/list?")) {
        assert.equal(r.headers.Accept,"application/vnd.lyramesh.track-ids+json");
        return {status:200,body:{code:0,data:{ids:[2,1,3,2],total:4}}};
      }
      batch++;
      assert.ok(!JSON.stringify(r).includes("fixture"));
      const data={code:0,req:{code:0,data:{tracks:[1,2].map(id=>({id,mid:"mid"+id,title:"Song"+id,
        singer:[{name:"Artist"}],album:{title:"Album"},file:{size_flac:12345},mv:{vid:"video"}}))}}};
      return {status:200,body:r.responseType==="json"?data:JSON.stringify(data)};
    }}};
  const [entity]=(await handlers.library.playlists({},sdk)).items;
  const {items}=await handlers.collections.members({entity,kind:"music"},sdk);
  assert.equal(batch,1);
  assert.deepEqual(items.map(x=>x.id),[2,1,2]);
  assert.equal(items[0].artist,"Artist");
  assert.equal(items[0].album,"Album");
  assert.ok(items[0].qualities.flac);
  assert.equal(items[0].mvVid,"video");
});
