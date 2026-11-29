# Apple Music 插件协议

状态（2026-11-29）：ikun 的 V1/V2 媒体取流统一使用坤音 `/app/getUrl` 协议；测试为 mock HTTP 合约测试。
客户端已实现 `apple-hls` v1 原生 AAC/ALAC 流式播放及合成主机测试；真实 API、真实解密模板和设备播放仍待验证。

## 分发与职责

`plugins/am.js` 是通用 Apple Music 插件；platform/description 不包含音源方品牌。
`functions/source-config.js` 决定音源是否提供该插件以及音质覆盖；
`functions/plugin.js` 注入 API_URL、API_KEY、UPDATE_URL、requestMusicUrl 和 requestAppleMusicApi。
更换音源时新增对应的注入适配与测试，不把新的供应商判断塞进插件。

当前 ikun 适配使用 `https://c.wwwweb.top`：

| 入口 | 注入后的 HTTP 请求 | 数据规则 |
| --- | --- | --- |
| search | POST /music/search | source=am, keyword, type=song/album/artist, page 从 1 开始, limit=20 |
| getAlbumInfo | POST /music/album | source=am, musicId, page, limit=100；读取全部分页，最多 50 页，超出明确失败 |
| getArtistWorks | POST /music/artist | source=am, musicId, view=songs/albums, page, limit=20 |
| getLyric | POST /music/lyric | source=am, musicId；返回 data 中的原始歌词文档 |
| getMediaSource（V1/V2） | POST /app/getUrl | platform=apple, musicId, quality=320k/flac/hires, authst=用户坤音卡密；无 `X-API-Key` |
| getAppleMusicKey | POST /music/key 或返回的同源 /music/ 路径 | source=am, musicId, uri |

V1/V2 媒体取流使用 `Content-Type: application/json`，JSON 请求体为
`{platform:"apple",musicId,quality,authst}`；`authst` 为用户在订阅链接 `key` 参数中填写的坤音卡密，媒体请求不发送 `X-API-Key`。显式请求头为 `Content-Type: application/json`、`Accept-Encoding: gzip`、`User-Agent: okhttp/5.5.1`，与坤音一致；不发送 `Accept`、`Origin`、`Referer`，`Content-Length` 和 `Host` 由传输层生成。
失败时明确报错，不回退到旧 `/music/url`。两个版本的非媒体目录、歌词和密钥模板 `/music/*` 请求继续由分发注入 `X-API-Key`。
Apple Music 仅支持客户端 `320k`、`flac`、`hires`，不透传取流响应的 `ekey`；保留上游音质和有效期等播放元数据以及 `apple-hls` 原生描述。

同一 ikun 适配的其他平台映射为 wy→wyy、tx/qq→qq、kg→kugou、kw→kuwo。仅网易云（wy→wyy）的客户端 `atmos` 请求上游 `atmos_plus`，
客户端 `atmos_plus` 请求上游 `atmos`，响应反向转换为客户端词汇；QQ、酷我等其他平台的音质标识按原值透传。仅 QQ / 酷我透传非空 `ekey`。

V1 订阅地址：`/api/subscription.json?source=ikun&key=YOUR_KUNYIN_CARD.json`。
V1 独立插件：`/plugins/am.js?source=ikun&key=YOUR_KUNYIN_CARD`。
V2 使用 `/api/v2/subscription?source=ikun&key=YOUR_KUNYIN_CARD` 和 `/v2/plugins/am?source=ikun&key=YOUR_KUNYIN_CARD`，凭据参数仍为 `key`。
其他音源的订阅和插件下载均不开放 AM，直到存在对应适配。
不要提交真实 Key 或含真实 Key 的插件产物；订阅下载链接本身包含凭据，应按私有配置处理。

## 原生媒体协议 v1

getMediaSource 返回：

```json
{
  "type": "apple-hls",
  "quality": "hires",
  "expiresAt": 1800000000,
  "appleMusic": {
    "version": 1,
    "playlistUrl": "https://media.example/track.m3u8",
    "adamId": "123456",
    "keyEndpoint": "/music/key",
    "codec": "alac",
    "audioGroup": ""
  }
}
```

`expiresAt` 是可选 Unix 秒，依据 `_cacheTTL` 计算；不能永久复用带签名地址。
有意不提供顶层 `url`：旧客户端应返回无可用播放源，而不是误播加密清单。
新客户端必须在普通 URL 校验之前按 type/version 分流，不以插件名字猜测加密方式。
source/provider 的归属由调用上下文携带，不信任返回数据来指定另一个插件。
quality 是产品档位；`flac`/`hires` 不代表容器里的编码为 FLAC，实际以初始化段识别为准。
只承诺 AAC/ALAC；不声明 Atmos、MV、歌单、账号曲库支持。

原生层解析清单后，在所属插件实例调用：

```js
getAppleMusicKey({ adamId: "123456", uri: "skd://itunes.apple.com/...", keyEndpoint: "/music/key" })
// 返回 {ctx, state, rdx, rcx, rax, r9, rbp} 模板数据，不含外层 code/data。
```

公开分片 URI `skd://itunes.apple.com/P000000000/s1/e1` 使用 musicId=0，其他使用 adamId。
keyEndpoint 仅接受注入 API 同源的 /music/ 路径；不能把鉴权头发到 SKD URI 或任意返回的主机。
模板结构和长度由 Rust 再校验，JS 不承担解密。模板不进入歌曲 JSON、日志、Dart 状态或持久缓存。
插件请求失败只返回固定错误，不透传可能携带 Key 的 Axios config/服务端错误文本。

## 元数据与歌词

search 支持 music/album/artist/lyric，lyric 搜索使用歌曲结果；歌曲 ID 保持字符串。
时长输出秒：显式 durationInMillis 优先，其余 duration 沿用 kunyin 的数值/冒号时间兼容。
专辑详情返回 `{albumItem,musicList}`，歌手作品返回 `{isEnd,data,total?}`。
hasNext 是布尔字段；测试覆盖真实形状的分页。

getLyric 优先保留完整 TTML 为 rawLrc，format=ttml，同时透传 translation、romanization、
ttml、chroma、chase；不在 JS 中把双声部、背景声或逐字时间降级成行歌词。
没有 TTML 时依次选择 chroma/chase/lyric；宿主对后两种富歌词格式的实际识别须在客户端接入中验证。
参考下载目录中的 apple-music-lyrics.js 的“原文透传”方式；不引入该脚本的独立目录 token
发现、官方登录态和第三方歌词 API，所有目录与歌词请求由当前音源注入提供。

## 验证

`node --test tests/am.test.cjs` 验证分发隔离、分页、时长、音质、TTML 原文、
播放描述、公开分片、同源模板回调、空 Key 和错误脱敏。
仓库回归使用 `npm test`。测试不访问真实音源，不能当作真实接口或播放证据。
`node --test tests/ikun-source.test.cjs` 覆盖 V1/V2 五平台取流请求、音质转换、`ekey` 边界及原生播放描述。
语法与差异检查使用 `node --check plugins/am.js` 和 `git diff --check`。
客户端设计见 BakaMusicFlutter 的 `docs/APPLE_MUSIC_INTEGRATION.md`。
