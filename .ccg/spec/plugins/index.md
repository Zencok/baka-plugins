# Public plugin protocol maintenance

## Kugou gateway comments

- Keep public cc.baka.kg changes separate from internal LyraMesh providers.
- HTTPS gateway /mcomment/r/v1/rank/topliked and /newest already select the comment service. Do not override those requests with x-router=m.comment.service.kugou.com; the same signed query can return HTTP200 Access Deny !!!.
- Gateway /index.php?r=commentsv2/getReplyWithLike uses x-router=comment.service.kugou.com. Metadata /v3/album_audio/audio uses HTTPS and its existing kmr.service.kugou.com router. Route headers are endpoint specific.
- Preserve response childrenid separately from resolved mixsongId; they identify different native resources.
- Valid reported totals take precedence over short-page length, because root/reply pages can be filtered. Genuine empty pages still terminate; an empty page with a reported positive remaining total must fail with a retry message. Preserve native page numbers.
- Regression tests must exercise real request construction, metadata and signature functions plus the native HTTP SDK. Mapping-only tests with identity/signature overrides cannot prove the transport works. HTTP200 text or malformed business responses must remain errors.

Evidence: archived November2026 public KG comment task; private upstream bodies are excluded from Git.

## Public comment image attachments

- Observed original fields (November 29, 2026): KG `images[].url/width/height`; QQ `Pic` URL and `PicSize` string `972x1296`; KW percent-encoded `bpic` original and `mpic` thumbnail; Bilibili `content.pictures[].img_src/img_width/img_height`. Convert to `images:[{url,thumbnailUrl?,width?,height?}]` recursively in the existing comment/reply/quote mappers. Do not invent fields for unobserved providers. Never include KG `localPath` or other device metadata.
- Decode KW URL strings once only when they are encoded wrappers. Direct HTTP(S) URLs must retain their original percent escapes and signed query bytes. Preserve HTTP when the CDN requires it; HTTPS for the observed KG/KW HTTP image hosts can fail certificate validation. An available KW thumbnail does not prove its original is available.
- KG quote images can be resolved through `pid` pointing to an actual `id` record in the same response (including nested reply records). Build only a shallow quote; do not invent `pimages`, fetch other pages, or recursively traverse quote cycles. An empty `pcontent` must not hide a confirmed image-only parent.
- Bilibili `top_replies` and `top.upper` can carry distinct pictured comments absent from `replies`. Merge both slots and deduplicate by rpid only on the first native page, retaining native ordinary-list continuation. The bounded combined page admits20 top_replies plus1 upper plus20 ordinary rows. V2 can locally slice that41-row first page; test the last ordinary row and avoid repeating pins on later native pages.
- WY `contentResource.resourceType=1014` is observed m4a audio. User decorations, emoji dictionaries and video covers are not image attachments. No image attachment shape was observed in the sampled public MG responses. Missing samples are a verification limitation, not a claim of permanent platform incapability.

## Source-specific V2 Apple integration

- Shared source `plugins` mappings also drive V1. Add V2-only platforms through a
  `v2Plugins` overlay merged into a cloned config in the V2 selector; never mutate
  the shared base mapping or advertise an unimplemented V1 provider.
- Keep source business handlers in a scoped generator and apply the Apple hook
  before cursor binding. Preserve the package ID, sourceId and unrelated source behavior.
- Linglan's base URL already contains `/api/music`. Use the pure approved HTTPS
  origin plus validated `/api/music/` paths for key/lyric/media requests, disable
  API redirects and keep its card out of public Apple catalog and CDN requests.
- Keep official Apple catalog/token/search/playlists/charts/member/TTML and CDN
  handling directly in the AM plugin template. Inject only source-specific
  configuration and non-official media, license and lyric-fallback callbacks.
  Enable official capabilities for every injected AM source; source selection
  must not gate public playlists/charts/suggestions. Preserve source-owned media
  protocols and existing search/member kinds when adding common official routes.
- A source's implemented search/lyrics/catalog handlers take precedence over
  official defaults. Ikun keeps its private search, rich lyrics and album/artist
  collection handlers without official preflight; use official routes for its
  previously missing playlist/chart discovery and sheet/chart collections.
- Capture original source handler functions before decorating them and initialize
  the common official factory exactly once before cursor binding. Keeping a
  reference to a later-mutated handler group can cause recursive delegation.
- Apple term suggestions request at most ten upstream rows. Slice them locally
  for smaller V2 limits and fingerprint the ordered list in continuation cursors
  so a changed response cannot silently duplicate or skip terms. Advertising the
  provider capability does not imply the current client has a suggestions UI.
- Native Apple accepts final byte-range VOD SAMPLE-AES media playlists, not
  master HLS. Resolve the reference's codec-based variant in the plugin; native
  owns ranges, MP4, AES-128-CBC and audio decoding. MAP is optional when native can
  infer a compatible init prefix from the first media range.
- Public catalog resources require Apple `attributes`/`relationships` mapping;
  preserve `pl.*` playlist IDs, never fabricate artist or album IDs from names,
  and keep missing expected response structures distinct from genuine empty lists.
- Apple public `/cn/browse` can redirect to `/cn/new`; allow only bounded same-origin
  HTTPS redirects in the unauthenticated webpage/bootstrap path. Asset names can
  contain `~`. Keep card and catalog Bearer requests at zero automatic redirects.
- Real QuickJS fixture execution and generated-artifact loading prove runtime
  transport compatibility, not remote account authorization, real AES-128-CBC decryption
  or device playback. Current playback/download license calls wrap data as `{payload}`;
  prefer client source over stale developer source-map warnings.

## Static source-parity checks

Normalize CRLF to LF before comparing generated helper bodies with checked-out templates. Git autocrlf can produce different working-tree line endings for otherwise identical tracked content. Keep actual helper content/behavior assertions intact; do not rewrite runtime providers merely to satisfy checkout-specific bytes.

## Album search metadata

- Album rows expose authoritative track totals as `worksNum` (Flutter album search does not read artist `songCount`). Public search fields verified 2026-11-29: Kuwo `musiccnt`, QQ desktop `song_count`, NetEase `size`.
- Use the shared integer count validator; preserve explicit zero and leave absent/invalid totals unknown. Do not substitute result-page totals, preview lengths, video duration or artist song totals.
- Migu signed album search currently returns `publishDate` but no track count; Bilibili album search aliases video search without a guaranteed multipart count. Avoid per-result detail fanout or invented counts.
- Public V1 and maintained V2 templates are separate sources: update both explicitly, never regenerate live V2 using the draft converter.

## Plugin release numbering

Changed plugin releases follow the user's decimal carry convention: `1.0.9` becomes `1.1.0`, and `1.1.9` becomes `1.2.0`. Keep manifest, catalog, documentation and version assertions synchronized.

## Kuwo artist images

- Artist search `hts_PICPATH` can be a relative size/path such as `120/s4s56/58/291211030.jpg`; normalize it through `artistPicShort2Long` before returning `avatar`. Verified the resulting HTTPS starheads/500 JPEG with a real GET. Keep V1 and V2 exported-search regression coverage.

## Ikun Kunyin media protocol

- V1 and maintained V2 media requests use `POST /app/getUrl` with ordered JSON fields `platform`, `musicId`, `quality`, `authst`. The API card belongs in the body, not the media `X-API-Key` header. Apple catalog/lyrics/key `/music/*` calls retain their separate header authentication.
- Match the November 29, 2026 HAR headers: `Content-Type: application/json`, `Accept-Encoding: gzip`, `User-Agent: okhttp/5.5.1`. Set Axios `Accept` to `undefined` to suppress its default without emitting a header through the native V2 JSON bridge. Leave `Host` and `Content-Length` to the transport.
- Only `wy`/`wyy` swaps client `atmos` with upstream `atmos_plus`, and vice versa; reverse the returned quality as well. QQ/Kuwo and all other platforms keep the same names. WY metadata `je`/`jyeffect` is client `atmos`; `sk`/`sks.it=c51`/`sky` is client `atmos_plus`.
- Send QQ `songmid`, Kuwo's ID without `MUSIC_`, and Kugou's original lowercase hash, not its quality-specific hash. Preserve the original KG item before host-facing quality selection; other sources keep their existing quality-hash behavior.
- Keep nonempty string `ekey` only for QQ and Kuwo. Empty HAR fields do not imply encryption for WY, KG, or Apple.
- Source capability lists must follow Kunyin's enabled platform quality policy, not every key parsed from legacy song metadata. `PlaybackQualityOptions.kt` excludes `atmos_plus` outside WY; do not advertise it for ikun QQ/Kuwo. Keep generated V1/V2 declarations and the webpage table in sync.
- Preserve the user's client-facing `atmos_plus` label `Atmos 2.0`, including WY after its wire conversion. A wire ID swap does not authorize changing display names.
- Use replacement callbacks when injecting generated handlers: card strings containing JavaScript replacement tokens such as `$&` must survive exactly. URL-encode credential query parameters. Tests use fake cards and local HTTP capture; never commit captured cards or media URLs.

## Authenticated Kuwo playlist imports

- Public V1/V2 must preserve the supplied pl3_getlist query byte-for-byte on the first request; only advance pn for later native pages. Keep existing V2 HTTPS transport policy. Do not inject rn or reserialize account fields.
- Use pl3 pagenum/pn for source traversal. The catalog total may include unavailable source slots; a fully returned source page set can have fewer distinct music IDs. Preserve worksNum while snapshot total describes the actual validated unique members. Never weaken native completeness checks or infer completeness from an early short page.
- errcode0 with info=null does not prove an empty playlist. Account links must fail with a refresh action rather than silently switching to anonymous getlistinfo. Anonymous HTTP/HTTPS getlistinfo can expose different filtered totals.
- RADIO songlist contains station IDs without track metadata. Do not reinterpret those as music IDs or hydrate them speculatively through music.pay. Request a music playlist link.

## Artist reference hydration and Migu templates

- Hydrate artist references through native IDs using `entities.get` / `collections.get`; dispatch artist kinds before song detail handlers. Preserve input metadata and never use album art as artist art. Public Kuwo original `r.s?stype=artistinfo&artistid=...&pcjson=1` returns valid JSON with `pic`, `musicnum`, `albumnum`; normalize its relative image through `artistPicShort2Long`. Public Bilibili `/x/web-interface/card?mid=...` returns uploader `data.card.face` without WBI signing.
- Kugou image lookup must remain reachable after singer metadata errors, including native transport failures. Match author_id exactly in signed container/v2/image output; keep image lookup failure nonfatal.
- Migu original template/song-list/release may return invalid JSON text with unescaped JSON inside `subTitle1`. The maintained V2 SDK adapter does not run Axios `transformResponse`; parse/repair this endpoint explicitly in its operation. Only remove that unused field before its immediate actionUrl and reject any repair crossing song/subTitle1 boundaries. Keep songId separate from copyrightId and preserve native continuation metadata.
- Native fixture HTTP/QuickJS and real original endpoint probes establish provider behavior, while screenshots/device UI remain separate evidence. Bilibili anonymous upload searches can be intermittently risk-controlled; preserve that error.

- NetEase artist images from the original music.126.net CDN use param=500y500 consistently in artist search, song singer references and detail hydration. Preserve host/path/unrelated query/hash data and replace existing param; do not append CDN transforms to other hosts. Real artist3684 original PNG was12,132,197bytes versus285,041bytes thumbnail (2026-11-29).

## Independent V2 providers and PC audio

- Register V2-only source-independent providers in `V2_FREE_PLUGINS`; keep the V1 free-plugin list and shared source mappings unchanged. Subscription metadata and source-free update links must use the same V2 list.
- Soda audio resolves exclusively through signed PC `track_v2`. Reject preview/malformed/error responses without switching to Android media, SEO audio or UGC video. Separate comments signing and video operations keep their own contracts.
- Client `key`/`sessionid` override deployment defaults, which override built-in defaults. Keep PC cookies on PC requests and signing keys on the signer; neither belongs in update URLs or logs. Invalid explicit overrides must not silently switch accounts.
- QuickJS provider fixtures must run without browser globals or timers. Keep retries bounded without introducing unsupported `setTimeout`.

## Maintenance scope

- Future plugin features and fixes target V2 only; V1 stays frozen unless the user explicitly requests a V1 exception. Keep the existing V1 distribution available.
- Apple key endpoint validation must admit the observed same-source `/app/key` route as well as legacy `/music/*` routes. Never accept a foreign origin, URL query/fragment, path traversal or arbitrary `/app/*` route. Preserve the default legacy path when no endpoint is supplied.

## Versioned distribution compatibility

- Physical template layout does not select the public API version. Keep V2 templates in plugins/ and V1 in plugins/v1/, while /api/v2/subscription(.json) and /v2/plugins serve V2. Original /api/subscription(.json), /plugins and /plugin URLs remain V1 compatibility endpoints. Retain /v1 aliases.
- Regression tests must fetch both exact versioned subscription URLs for the same source and follow a returned plugin URL to assert the actual package format; a JSON plugins list alone cannot distinguish V1 from V2.


## Protected recognition distribution

Maintain one implementation per supported main provider. Keep request construction
and source protocols in local private build inputs; distribute validated protected
artifacts while preserving the V2 marker, synchronous exports and standard SDK.
Public tests cover transport-independent contracts. Keep protocol fixtures private.
Do not confuse missing plaintext with resistance to runtime observation.

Release history checks include standalone headers/constants in old white-box
fixtures, commit messages and advertised PR references, not just current files
or complete endpoint strings. Record explicit legacy exceptions without copying
their values into reports. After history rewriting, obtain push leases from the
actual remote, not rewritten tracking refs; verify a fresh remote clone afterward.

## Kuwo playlist zones

Kuwo digest 43 zones mix songlists with other entity types and stale links.
Validate playlist IDs and availability before display. Page by the next
unexamined card after deduplication, since filtered cards consume positions.
