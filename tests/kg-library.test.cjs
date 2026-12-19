const test = require("node:test");
const assert = require("node:assert/strict");
const {handlers} = require("../plugins/kg.js");

test("KG account sheets use SSO order, skip missing hashes and preserve duplicate IDs", async () => {
  const hash = "b".repeat(32);
  const calls = [];
  const sdk = {
    settings:{kg_user_id:"fixture-code"}, crypto:{hash:()=>"a".repeat(64)}, bytes:{encode:x=>x},
    http:{request:async r=>{
      calls.push(r);
      if (r.url.includes("/api/kg/library/playlists")) {
        const data = r.url.includes("&id=") ? {ids:["2","1","3","2"],total:4} :
          {items:[{playlist_id:"collection_1_2_3_4",playlist_name:"Test",total:4}],total:1};
        return {status:200,body:{code:0,data}};
      }
      const data = [1,2].map(id=>({album_audio_id:id,hash:id===1?"a".repeat(32):hash,
        name:"Artist - Track "+id,singername:"Artist",albumname:"Album",
        info:{duration:123000,image:"https://example.org/cover.jpg"},
        relate_goods:[{quality:"flac",hash,info:{filesize:12345}}]}));
      return {status:200,body:{error_code:0,data}};
    }},
  };
  const [entity]=(await handlers.library.playlists({},sdk)).items;
  const {items}=await handlers.collections.members({entity,kind:"music",limit:100},sdk);
  assert.equal(calls[1].headers.Accept,"application/vnd.lyramesh.track-ids+json");
  assert.match(calls[2].url,/get_res_privilege/);
  assert.ok(!JSON.stringify(calls.slice(2)).includes("fixture-code"));
  assert.deepEqual(items.map(x=>x.album_audio_id),["2","1","2"]);
  assert.equal(items[0].id,hash.toUpperCase());
  assert.equal(items[0].title,"Track 2");
  assert.equal(items[0].duration,123);
  assert.ok(items[0].qualities.flac);
});
