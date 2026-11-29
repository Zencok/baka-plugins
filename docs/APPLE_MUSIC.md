# Apple Music 插件协议

状态（2026-11-29）：ikun 的 V1/V2 媒体取流统一使用坤音 `/app/getUrl` 协议；聆澜新增 V2 适配，已通过实际接口及真实 QuickJS 验证。
客户端已实现 `apple-hls` v1 原生 AAC/ALAC 流式播放及合成主机测试；真实媒体解密及设备播放按下文验证记录区分。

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
ikun 的 Apple Music 仅支持客户端 `320k`、`flac`、`hires`，不透传取流响应的 `ekey`；保留上游音质和有效期等播放元数据以及 `apple-hls` 原生描述。

同一 ikun 适配的其他平台映射为 wy→wyy、tx/qq→qq、kg→kugou、kw→kuwo。仅网易云（wy→wyy）的客户端 `atmos` 请求上游 `atmos_plus`，
客户端 `atmos_plus` 请求上游 `atmos`，响应反向转换为客户端词汇；QQ、酷我等其他平台的音质标识按原值透传。仅 QQ / 酷我透传非空 `ekey`。

V1 订阅地址：`/api/subscription.json?source=ikun&key=YOUR_KUNYIN_CARD.json`。
V1 独立插件：`/plugins/am.js?source=ikun&key=YOUR_KUNYIN_CARD`。
V2 使用 `/api/v2/subscription?source=ikun&key=YOUR_KUNYIN_CARD` 和 `/v2/plugins/am?source=ikun&key=YOUR_KUNYIN_CARD`，凭据参数仍为 `key`。
聆澜仅 V2 开放 AM，协议见下节；其他未适配音源不开放 AM。
不要提交真实 Key 或含真实 Key 的插件产物；订阅下载链接本身包含凭据，应按私有配置处理。

## V2 官方能力与音源优先级

所有已支持 AM 的音源均可使用模板中的 Apple 官方歌单、榜单、搜索联想，以及歌单/榜单详情和成员能力；当前包括 ikun 和聆澜。
这不向尚未支持 AM 的音源新增平台分发。搜索联想按 `discovery.searchSuggestions` 返回 V2 分页，客户端暂未展示。
音源已经提供的能力优先：ikun 的搜索、歌词、专辑/歌手详情及作品仍请求 ikun，不先请求 Apple 官方接口。
模板中的官方实现补齐来源方未提供的能力；取流、密钥和音源歌词回退各自保留原协议。

## 聆澜 V2

Apple Music V2 `1.0.3` 的官方直连逻辑位于 `plugins/v2/am.js` 模板；
`functions/linglan-apple-source.js` 仅在分发时注入聆澜专用请求与配置。
共享配置的 `v2Plugins` 仅在 V2 选择器合并；V1 聆澜仍不发布 AM，下载返回 404。
插件 ID `cc.baka.am`、sourceId `am.v1` 和显示作者 `BakaMusic` 保持不变。
参考为用户提供的 `聆澜-AppleMusic-0.1.1.js`；内部清单版本实际为 `0.2.0`，作者聆澜、许可证 MIT。
业务来源与摘要见 `plugins/v2/ATTRIBUTION.md`；不分发 Ceru 执行器、图像或 WASM。

订阅：`/api/v2/subscription?source=linglan&key=YOUR_KEY`。
独立插件：`/v2/plugins/am?source=linglan&key=YOUR_KEY`。
五档标识 `128k`、`320k`、`flac`、`flac24bit`、`hires` 按原值请求，返回有效的实际音质时以响应为准。
档位名称不证明实际码率、位深或某首歌可用；AAC/ALAC 仍由原生初始化段识别。

| 功能 | 请求与边界 |
| --- | --- |
| 目录 | Apple 官网 `/{storefront}/browse` → 同源 `/assets/index*.js` 动态发现公开目录 JWT，缓存 45 分钟；目录请求到 `amp-api.music.apple.com/v1/catalog/{storefront}`，不携带聆澜卡密 |
| 搜索 | `/search?types=songs&term=...&offset=...&limit=...`；仅声明歌曲及基于歌曲的歌词搜索 |
| 搜索联想 | 官方 `/search/suggestions?term=...&kinds=terms&limit=10`；V2 `discovery.searchSuggestions` 返回词条页，最多 10 项并支持本地分页；客户端暂未展示 |
| 歌单与榜单 | 公开 Apple charts/playlists 及成员接口；保留 `pl.*` 歌单 ID，按 V2 limit 和绑定游标分页 |
| 歌词 | 公开歌曲 `include=lyrics` 的 TTML 优先；缺失时 POST 聆澜 `/api/music/lyric`，JSON `{source:"am",musicId}` |
| 取流 | GET `https://source.shiqianjiang.cn/api/music/url?source=am&songId=...&quality=...`，`Accept: application/json` 与 `x-api-key` |
| 模板 | POST 同源 `/api/music/key`，JSON `{source:"am",musicId,uri}`，`Content-Type: application/json` 与 `x-api-key`；返回模板对象本体 |

API 基址已经包含 `/api/music`，不得重复拼接。模板端点仅允许固定聆澜 HTTPS 同源下的
`/api/music/` 纯路径，不接受跨域、凭据、协议相对地址、路径穿越或 query/fragment。
API 卡密不进入 Apple catalog/CDN 请求、媒体描述符或日志。
公开 SKD sentinel 使用 `musicId:"0"`，其他请求使用有效 adamId。

媒体 URL 若为 master HLS，先按参考规则选择首个与 `codec=alac` 匹配的 ALAC 变体，
否则选择首个非 ALAC 变体，找不到时使用首个变体；解析相对 URL，并限制嵌套与循环。
不按带宽或请求档位猜选。交给原生的是最终媒体清单 URL，CDN 请求不带卡密。
原生仅接收当前支持的 byte-range VOD SAMPLE-AES 媒体清单；解密和音频解码继续由客户端负责。
不声明 Atmos、MV、评论或账号曲库能力。

## 原脚本能力对照

- 已接入：单曲搜索、搜索联想 V2 入口、歌单/榜单及其成员、五档取流、密钥模板、官方 TTML 与聆澜歌词回退、列表封面。
- 原脚本搜索固定 `types=songs`，没有专辑、歌手或歌单搜索；V2 的 `lyric` 搜索同样复用歌曲结果，不是歌词正文检索。
- 尚未对等接入：原脚本的独立 1400px 封面补全入口，以及按搜索参数指定 storefront；当前目录固定中国区、列表封面为 600px。
- 原 Ceru 卡密账号表单、校验/登出和无卡浏览流程，改用本项目既有的订阅卡密注入机制，未逐项复刻其账号 UI。
- 原脚本的本地媒体服务、Temari 与 ALAC WASM 由客户端原生播放链路承担，不随插件分发。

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
媒体链路只承诺 AAC/ALAC；目录能力由当前音源处理器声明，聆澜 V2 提供歌单与榜单。

原生层解析清单后，在所属插件实例调用：

```js
getAppleMusicKey({ adamId: "123456", uri: "skd://itunes.apple.com/...", keyEndpoint: "/music/key" })
// 返回 {ctx, state, rdx, rcx, rax, r9, rbp} 模板数据，不含外层 code/data。
```

公开分片 URI `skd://itunes.apple.com/P000000000/s1/e1` 使用 musicId=0，其他使用 adamId。
keyEndpoint 仅接受当前音源允许的同源路径：ikun 为 `/music/`，聆澜 V2 为 `/api/music/`；不能把鉴权头发到 SKD URI 或任意返回的主机。
模板结构和长度由 Rust 再校验，JS 不承担解密。模板不进入歌曲 JSON、日志、Dart 状态或持久缓存。
插件请求失败只返回固定错误，不透传可能携带 Key 的 Axios config/服务端错误文本。

## 元数据与歌词

ikun search 支持 music/album/artist/lyric，聆澜 V2 支持 music/lyric；lyric 搜索使用歌曲结果，歌曲 ID 保持字符串。
时长输出秒：显式 durationInMillis 优先，其余 duration 沿用 kunyin 的数值/冒号时间兼容。
专辑详情返回 `{albumItem,musicList}`，歌手作品返回 `{isEnd,data,total?}`。
hasNext 是布尔字段；测试覆盖真实形状的分页。

getLyric 优先保留完整 TTML 为 rawLrc，format=ttml，同时透传 translation、romanization、
ttml、chroma、chase；不在 JS 中把双声部、背景声或逐字时间降级成行歌词。
没有 TTML 时依次选择 chroma/chase/lyric；宿主对后两种富歌词格式的实际识别须在客户端接入中验证。
ikun 保留既有音源目录与歌词接口，不额外引入官方登录态或第三方歌词 API。
聆澜 V2 使用上文公开目录 token 发现及歌词回退协议；官方搜索、歌单、榜单、成员和 TTML 由 AM 模板直连。
聆澜取流、密钥模板和歌词回退等非官方接口由分发注入，官方目录/CDN 逻辑不随音源重复生成。

## 验证

`node --test tests/am.test.cjs` 验证分发隔离、分页、时长、音质、TTML 原文、
播放描述、公开分片、同源模板回调、空 Key 和错误脱敏。
仓库回归使用 `npm test`。测试不访问真实音源，不能当作真实接口或播放证据。
`node --test tests/ikun-source.test.cjs` 覆盖 V1/V2 五平台取流请求、音质转换、`ekey` 边界及原生播放描述。
`node --test tests/linglan-apple-v2.test.cjs` 覆盖聆澜 V2 目录、搜索联想、分页、五档音质、HLS 变体、密钥请求和凭据边界。
设置 `BAKA_V2_PROBE` 为客户端 `v2_probe` 可执行文件后，同一专项测试通过真实 QuickJS 执行本地 HTTP fixture；生成原件的加载验证与改写测试地址的诊断副本分开记录。
离线检查不等同真实音源可用、真实 Temari 模板解密或设备播放验证。

2026-11-29 使用用户授权测试卡，生成后的原件通过客户端真实 QuickJS 完成目录搜索及续页、歌单/榜单、TTML，以及五档媒体取流与公开/歌曲 SKD 模板回调。
样本 `1468058171`：`128k/320k` 返回 AAC，`flac/flac24bit/hires` 返回 ALAC；这些结果不证明每首歌、每档位的实际码率或位深。
上游样本未返回实际 `quality` 字段，因此描述符保持未知，不把请求档位伪报为实测档位。
真实模板的 ctx/state 解码长度分别为 32,768/8,448 字节，寄存器格式有效；未保存模板、媒体 URL 或测试卡。
以上是接口与模板结构证据，不单独证明原生解密、seek 或设备播放。
用户随后手动确认真机播放正常。验证使用与原件仅 id/sourceId/name/srcUrl 不同的独立临时副本；未覆盖已有 AM。
本代理未独立采集连续进度或 seek 恢复证据，也未实测下载，不把用户的播放确认扩展为这些结论。
语法与差异检查使用 `node --check plugins/am.js` 和 `git diff --check`。
客户端设计见 BakaMusicFlutter 的 `docs/APPLE_MUSIC_INTEGRATION.md`。
