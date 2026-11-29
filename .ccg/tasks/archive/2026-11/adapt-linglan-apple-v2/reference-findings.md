# Linglan Apple Music reference protocol findings

Research date: 2026-11-29. Status: static protocol extraction completed; service responses and device playback are unverified.

## Evidence and scope

- Reference: `D:/Downloads/聆澜-AppleMusic-0.1.1.js`, 1,867,521 bytes, 9,957 lines, SHA-256 `396352b3d64ac30b0fac83fb44c224727c48f367042118519ffc29688500cb6d`.
- The filename is 0.1.1, but the embedded Ceru manifest is version 0.2.0 (`reference:1-15`). Its license is MIT (`reference:8`). Preserve the reference's author/license notices when adapting business code.
- Read task requirements/plan, project AGENTS.md, `.ccg/spec/plugins/index.md`, the bounded readable business code, existing `plugins/v2/am.js`, and relevant current Linglan configuration/generator snippets.
- No complete reference script or embedded WASM was executed. The resource assignment was parsed as JSON, base64 payloads were decoded only in memory, and WASM section headers/import/export names were parsed statically. No resources were saved.
- No online requests were made. No real card, token, key template, or full media URL was printed or saved. Example request values below are placeholders.
- Classification: **observed** means directly present in the supplied static code; **inferred** means an integration conclusion from that code; **unknown** means the supplied readable code does not establish it.

## Files found

| File | Purpose |
| --- | --- |
| Downloaded reference, readable `src/apple.ts` block at 6801-6914 | Official Apple web-token bootstrap and catalog GET transport. |
| Reference `src/catalog.ts` at 6916-7104 | Songs, suggestions, collection/chart requests and minimal metadata conversion. |
| Reference `src/client.ts` at 7106-7206 | Linglan card verification, media URL and account lyric service. |
| Reference `src/quality.ts` at 8680-8685 | Quality ordering; no Apple wire-name conversion. |
| Reference `src/hls/*` at 8687-9656 | Temari sample decryption, HLS/MP4 handling, ALAC decoding and Ceru local media serving. |
| Reference `src/index.ts` at 9658-9940 | Account storage and exposed provider callbacks. |
| `plugins/v2/am.js` | Current Baka Apple V2 template and native `apple-hls` / license callback contract usage. |
| `functions/source-config.js:85-95` | Existing Linglan base is already `https://source.shiqianjiang.cn/api/music`; query source, key required. |
| `functions/plugin.js:216-224` | Existing ordinary query media handler appends `/url`, using `source`, `songId`, `quality`. |

## Dependencies and call chain

```text
tracks.search/suggest/artwork + playlists + charts
  -> catalog.* -> catalogGet -> webTokens -> music.apple.com browse/script
                                  -> amp-api.music.apple.com catalog GET

tracks.resolve
  -> normalizeQuality -> Service.playbackSource [Linglan + user card]
  -> openTrack: CDN master/media text -> final byte-range media playlist
  -> MP4 sample table + per-skd Service-style key POST [Linglan + user card]
  -> Temari template sample decryption
  -> AAC remuxed M4A OR ALAC software decode -> WAV
  -> Ceru loopback server

tracks.lyrics
  -> official Apple song include=lyrics -> parseTtml
  -> if insufficient and active card: Linglan POST lyric -> parseTtml

Baka equivalent boundary (inferred)
  -> source-specific SDK HTTP catalog/media/license helpers
  -> final media playlist URL + adamId + safe keyEndpoint
  -> existing native apple-hls and media.license
  -> native HLS/MP4/Temari/codec handling; do not port Ceru server/WASM
```

## 1. API bases and authentication

### Official public Apple catalog — observed

- API origin: `https://amp-api.music.apple.com`; web origin: `https://music.apple.com` (`reference:6802-6803`).
- Default storefront is `cn`; an optional search filter is accepted only when matching two ASCII letters, case normalized (`6808-6812`, `6918`, `6959`). Account/catalog helpers later read stored `am.storefront` and default to `cn` (`9683-9686`). Config locale `zh-CN` exists in the manifest but is not sent as a query parameter by these helpers (`127-129`).
- This path does **not** use the Linglan card. The developer JWT is dynamically extracted from Apple web assets.
- Bootstrap: GET `https://music.apple.com/{storefront}/browse`, timeout 20s; extract main script with `/<script[^>]+src="(\/assets\/index[^"]+\.js)"/`; resolve against web origin; GET that JS, timeout 30s (`6814-6863`).
- Bootstrap headers: Chrome 126 Windows user agent; `Accept: text/html,application/javascript,*/*` (`6821-6824`).
- JWT extraction regex: `/eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g`. Decode the JWT payload as base64url; prefer `iss === "AMPWebPlay"`, otherwise the first JWT (`6838-6849`). This is token discovery, not a user credential or a signing operation.
- Cache: 45 minutes in memory, keyed by storefront and checked against storage key `am.storefront`; one inflight promise (`6804-6807`, `6864-6879`). Do not blindly reproduce its inflight condition: first-time calls may not deduplicate because it checks `cached?.storefront`.
- Catalog GET headers: `Authorization: Bearer <discovered JWT>`, `Origin: https://music.apple.com`, `Referer: https://music.apple.com/`, same Chrome UA; 20s timeout (`6884-6900`). Query values use URLSearchParams.
- Catalog HTTP 401/403 clears cached token and throws NETWORK_ERROR; the reference does not retry in that call. 404 becomes NOT_FOUND; other >=400 becomes NETWORK_ERROR (`6901-6913`).
- **Unknown:** whether the current Apple browse layout/JWT issuer still matches these static extraction assumptions. No live bootstrap was performed.

### Linglan service — observed

- Reference `apiOrigin` is the pure origin `https://source.shiqianjiang.cn`, overrideable in Ceru config (`127`, `9670-9672`). Service paths are absolute `/api/music/...`.
- Shared service headers are `accept: application/json` plus `x-api-key: <trimmed user card>` when present (`7116-7130`). Default GET timeout 30s.
- Existing repository Linglan `API_URL` already includes `/api/music` (`functions/source-config.js:85-95`); its generic `/url` append therefore produces the same media endpoint. Avoid double-prefixing `/api/music/api/music/...` when introducing a helper.
- **No separate Apple-only media URL endpoint was found.** The Apple differentiation is `source=am`, return metadata, HLS processing and key exchange. The supplied reference has no ordinary non-Apple media implementation for comparison.

## 2. Catalog routes and response mapping

All routes below use GET and the official catalog transport/headers above unless otherwise stated.

| Feature | Observed request | Observed result / caveat | Lines |
| --- | --- | --- | --- |
| Song search | `/v1/catalog/{sf}/search?term={query}&types=songs&limit={1..25}&offset={cursor}` | `results.songs.data`; next cursor = offset + items.length only if `results.songs.next` is truthy. Empty query returns empty without HTTP. | 6958-6976 |
| Search suggestions | `/v1/catalog/{sf}/search/suggestions?term={query}&kinds=terms&limit=10` | `results.suggestions`, choose `searchTerm ?? displayTerm`, remove empty, max 10; exceptions become empty list. This is query-dependent suggestion, not a blank-query hot-search list. | 6978-6990 |
| Album detail | `/v1/catalog/{sf}/albums/{encodedId}?include=tracks` | `album=body.data[0]`, but helper reads `body.relationships.tracks.data`; see bug below. | 6991-6996 |
| Artist detail / songs | `/v1/catalog/{sf}/artists/{encodedId}?include=songs&limit=30` | `artist=body.data[0]`, but helper reads `body.relationships.songs.data`; see bug below. | 6997-7003 |
| Featured playlists | `/v1/catalog/{sf}/charts?types=playlists&limit=25` | Flatten `results.playlists[*].data`, preserve Apple playlist IDs. Source comment says bare `/playlists` listing returns 400. | 7004-7021 |
| Playlist metadata | `/v1/catalog/{sf}/playlists/{encodedId}` | `data[0]`; run in parallel with tracks. | 7023-7041 |
| Playlist tracks | `/v1/catalog/{sf}/playlists/{encodedId}/tracks?offset={cursor}&limit=100` | `tracks.data`; helper incorrectly hardcodes `next: undefined`, so the exposed get cannot page past 100. | 7023-7042, 9897-9913 |
| Chart listing | `/v1/catalog/{sf}/charts?types=songs&limit=50` | Nonempty `results.songs` groups become charts with id `{storefront}:{chart||most-played}`; no page cursor. | 7043-7068 |
| Chart tracks | `/v1/catalog/{sf}/charts?types=songs&chart={chart}&limit=100` | First nonempty `results.songs[*].data`; no paging. | 7069-7081, 9920-9926 |
| Song detail | `/v1/catalog/{sf}/songs/{encodedId}` | `body.data[0]`. | 7082-7091 |
| Public lyric | `/v1/catalog/{sf}/songs/{encodedId}?include=lyrics` | `data[0].relationships.lyrics.data[0].attributes.ttml`; exceptions/absence -> null. | 7092-7103 |

### Exposed versus merely defined — observed

- Registered `tracks` callbacks: search, suggest, resolve, lyrics, artwork (`9803-9889`). Search only requests songs. Album and artist search are **not** present in this reference.
- `catalog.albums` and `catalog.artist` are defined but never called by the final registered provider. Their top-level `body.relationships` reads are suspicious and must not be copied as verified response mapping. A robust normalizer can inspect `body.data[0].relationships` as well, but that is an implementation extension until fixture/service validation.
- Playlists and charts are important exposed callbacks, not dormant bundled utilities (`9890-9927`); playlists are also a Ceru home section (`110-124`).
- The minimal metadata adapter only maps tracks and playlists (`6924-6956`). `toTrack` reads `song.id` and `attributes.{name,artistName,albumName,durationInMillis,artwork}`. Artists are inferred by splitting artistName on comma; there are no reliable artist IDs or album ID obtained here. Artwork replaces `{w}` and `{h}` with 600, or 1400 for dedicated artwork (`6920-6939`, `9884-9888`).
- Reference attaches all five advertised qualities to every catalog track (`6919`, `6938`), without per-track availability evidence. Do not treat this as measured availability or bitrate/sample rate.

### Mapping to current Baka AM template — inferred

Current `amSong` consumes flat fields, not Apple `attributes` (`plugins/v2/am.js:194-220`). A source helper reusing this template must normalize:

| Apple catalog field | Existing flat AM field |
| --- | --- |
| `row.id` | `id` / `songId` |
| `row.attributes.name` | `name` / `songName` |
| `row.attributes.artistName` | `artistName` |
| `row.attributes.albumName` | `albumName` |
| `row.attributes.durationInMillis` | `durationInMillis` (template converts milliseconds to seconds) |
| `row.attributes.artwork.url` | `coverUrl` (replace size placeholders through current image helper) |
| Related artist IDs or album IDs, when actually returned | Populate `artists` / `albumId` only from real relationship data; do not invent them from names. |

- Normalize search response to `{code:200,data:<flat rows>,hasNext:<truthful upstream next>}` for current `amResult`; preserve validated total only when actually reported. Missing/malformed expected result groups must remain distinguishable from a real empty list.
- Existing album/artist search declarations cannot be justified solely by this reference. Using search `types=albums/artists`, artist albums and broader relationship traversal is a plausible Apple API extension, but its request and response contract is **unknown in this supplied script** and requires separate evidence/tests.
- Playlist IDs such as `pl.*` are not positive decimal song IDs. Existing `amCollection` only accepts decimal IDs (`plugins/v2/am.js:222-225`), so playlist support requires a distinct ID validator and callbacks/capabilities.

## 3. Media request, quality and returned source

### Exact readable request — observed

```javascript
// Reference 7155-7171, reduced to protocol-relevant original code
const envelope = await this.get(operation, "/api/music/url", {
  source: "am", songId: input.songId, quality: input.quality
});
const payload = envelope.data ?? envelope;
const url = payload.url ?? payload.hlsPlaylistUrl ?? payload.hls_playlist_url ?? payload.m3u8;
const adamId = String(payload.adamId ?? payload.adam_id ?? input.songId);
const keyEndpoint = payload.keyEndpoint ?? payload.key_endpoint
  ?? new URL("/api/music/key", this.apiOrigin).href;
return { url, adamId, keyEndpoint, codec: payload.codec, quality: payload.quality };
```

- Method GET, query `source=am`, `songId`, `quality`; 30s, JSON accept and x-api-key (`7120-7131`, `7155-7171`). Card is not a query parameter or body field.
- Response may be `{code, data:{...}}` or flat `{code,url,...}`; `code` is optional. A present code >=400 yields NOT_FOUND only for exactly 404, otherwise UNSUPPORTED. Missing URL yields NOT_FOUND. String bodies use safeJson; malformed JSON becomes empty and then missing-URL error (`7133-7138`, `7162-7171`, `7200-7205`).
- Quality names are exactly `128k`, `320k`, `flac`, `flac24bit`, `hires`; no wire swap/mapping exists (`6919`, `8680-8685`). `selectQuality` chooses requested known quality, otherwise highest advertised choice, so absent/unknown quality normalizes to hires in this reference (`6734-6743`). The `?? flac` fallback is effectively unreachable with this nonempty quality set.
- Actual returned `quality` and `codec` are read and returned from Service, but resolve passes only codec to openTrack and ultimately does not expose actual quality in its playback response (`7171`, `9823-9841`). Preserve actual quality in Baka if valid, but do not invent it when absent.
- **audioGroup/group: unknown/not observed.** The readable media logic neither reads nor returns an audio group field. Strings named group elsewhere belong to catalog, lyrics or XML infrastructure.
- **Direct plaintext media: not supported by the reference path.** All successful URL results enter openTrack and are parsed as HLS; no direct-MP3/FLAC/MP4 branch exists (`9824-9835`, `8993-9008`). Actual URL content/format returned by service remains unverified.

## 4. Master selection and native handoff blocker

### Reference does manual selection — observed

- First GET `source.url`; parse lines `#EXT-X-STREAM-INF` and following URI (`8846-8865`, `8993-9007`). Resolve variant URLs relative to the initial URL.
- Extract `AVERAGE-BANDWIDTH` with BANDWIDTH fallback, CODECS, SAMPLE-RATE and BIT-DEPTH, but do not use bandwidth/rate/depth to choose a variant.
- If returned codec lowercases to `alac`, choose the first variant whose comma-separated CODECS includes exactly `alac`; otherwise choose the first non-alac variant. Fallback is first variant with URI, then first variant. Download chosen URI and parse media playlist (`8998-9007`). There is no requested-quality sorting or audio-rendition GROUP-ID selection.
- Media parser expects byte-range fragments backed by one file; handles #EXT-X-MAP and #EXT-X-KEY skd URIs; rejects absent media fragments, mixed files and incompatible init mappings (`8867-8916`).
- CDN text request headers are only `Accept: application/vnd.apple.mpegurl, application/x-mpegURL, */*`. Byte requests send only Range and `Accept: application/octet-stream`; no card/JWT headers are forwarded to CDN (`8946-8957`).
- Byte-range reads require status 206, exact Content-Range and exact byte count (`8968-8982`).
- **Unknown:** whether the upstream media API always returns a final media playlist or sometimes a master. The explicit master parser proves the reference tolerates either, but no captured response proves which service currently returns.

### Integration consequence — inferred, cross-check with client analyst

- Parent reports current Baka native contract only accepts final byte-range VOD SAMPLE-AES media playlists and does not select a master using codec/audioGroup. Directly forwarding a possible master is therefore a compatibility gap.
- Minimum source-specific helper should safely fetch the initial playlist text through SDK HTTP, choose a supported variant as above if a master is present, resolve the chosen HTTPS URL, and give the final media playlist URL to native apple-hls.
- Do not claim an exact quality/codec relation from variant order. Reject unsupported/malformed master/media content rather than substituting a direct encrypted URL.
- Do not port reference Range fetcher, MP4 reconstruction, local server, Temari or ALAC decoder; those are native responsibilities in the existing V2 design (`plugins/v2/am.js:133-138`, `315-358`).

## 5. License/key-template request and response

### Exact request — observed

```javascript
// Reference 9184-9201, protocol-relevant fields
await ctx.http.request({
  url: spec.keyEndpoint,
  method: "POST",
  timeoutMs: 20000,
  headers: { "content-type": "application/json", ...spec.headers },
  body: JSON.stringify({
    source: "am",
    musicId: keyUri === "skd://itunes.apple.com/P000000000/s1/e1" ? "0" : spec.adamId,
    uri: keyUri
  })
});
// response body parsed as JSON; template = payload.data ?? payload
```

- spec.headers is `{ "x-api-key": key }` at resolve time (`9828-9833`). It is used for the key POST, not CDN requests.
- Public `skd://itunes.apple.com/P000000000/s1/e1` maps to `musicId: "0"`; all other skd keys use returned adamId (fallback song id).
- Default endpoint is pure-origin `/api/music/key`; response may override with camelCase or snake_case keyEndpoint. The reference blindly trusts that endpoint. Preserve Baka's credential-origin guard while extending normalization to the approved `/api/music/key` route; never send card to a playlist skd URI or arbitrary service-supplied origin.
- HTTP >=400 throws an ordinary Error. It does not inspect business envelope code in this key path; `payload.data ?? payload` must merely be object before WASM validation. This weak error handling should not be copied (`9197-9201`).
- Template cache is per skd URI per opened track; samples without keyUri pass unchanged; encrypted subsamples preserve clear bytes and decrypt protected spans (`9164-9221`).
- Temari constructor JSON-serializes the entire template object into `tmpl_from_json`. Samples are decrypted with `decrypt_sample_ffi`; full 16-byte blocks are processed and trailing bytes retained unchanged (`8720-8729`, `8742-8758`). This is a template payload, not a 16-byte raw AES key or a FairPlay SPC/CKC exchange in the JS plugin.
- Current Baka adapter already validates template data as object with nonempty string `ctx` and `state` (`plugins/v2/am.js:344-358`). Static Temari binary strings include `no ctx field`, `no state field`, `ctx too short`, `state too short`, plus base64_decode and parse_hex function names (resource assignment `reference:9950`).
- **Unknown:** exact accepted ctx/state encoding, minimum decoded lengths, and optional template fields from readable JS alone. Do not guess or transform template content; return the native contract's validated object intact and let the native implementation validate its schema. No real key-template response was inspected.

## 6. Lyrics and WASM purpose

### Lyrics — observed

- Try official public TTML first through song include=lyrics; parseTtml in JS converts it to Ceru's `crlyric` representation (`7092-7103`, `8362` onward, `9860-9882`).
- If the public result has timed lines, return it. If not and an active card exists, POST Linglan `https://source.shiqianjiang.cn/api/music/lyric`, timeout 35s, headers JSON content-type/accept + x-api-key, body `{source:"am", musicId:<id>}` (`7173-7197`).
- Linglan lyric envelope code, when present, must equal 200. Read `envelope.data.lyric ?? envelope.data.ttml` as TTML. Errors return null. The comment explains the wrapper can take about 30s (`7173-7197`).
- Existing Baka `getLyric` can retain raw TTML for native parsing; no Ceru DOM/XML/TTML converter package is needed (`plugins/v2/am.js:299-312`). Preserve timing/translation/duet data in raw TTML instead of a lossy line-only conversion.

### Embedded resources — observed by static resource parsing

| Resource | Decoded size | Purpose established by readable callers |
| --- | --- | --- |
| icon.plugin | 82,293 bytes | Image icon; no protocol dependency. |
| temari.wasm | 158,208 bytes | Media key-template/sample decryption. Exports include tmpl_from_json, tmpl_destroy, decrypt_sample_ffi and streaming functions. Not a lyrics parser. |
| librempeg.wasm | 878,472 bytes | ALAC audio decoder. Caller opens decoder with frameLength/bitDepth/channels/sampleRate and obtains Float32 PCM, then WAV wrapper. Not a lyrics parser. |

- Temari calls: `8687-8766`; ALAC calls: `9377-9451`; WAV wrapper: `9453-9508`; local publishing and identity transform: `9510-9656`.
- Reference AAC path strips encryption metadata and reconstructs M4A; ALAC path software-decodes to PCM/WAV. This is a Ceru runtime implementation detail, not a requirement to ship those binaries with Baka.

## 7. Card lifecycle and error handling

- Card is entered via password form field `card`, trimmed, verified before save; not built into source (`9754-9767`). Card storage key is `am.card`; active card is restored separately (`9660`, `9687-9711`).
- Verification: GET `/api/music/sources`, accept JSON + x-api-key, timeout 15s. HTTP 401/403 is AUTH_REQUIRED; >=400 NETWORK_ERROR; a business code >=400 is AUTH_REQUIRED (`7133-7153`). There is no dedicated login exchange/token.
- No-card allows catalog/playlists/charts/lyrics; resolve is intercepted/stopped with AUTH_REQUIRED and a prompt (`9791-9820`). Baka distribution can continue using its existing user-provided source card path; no Ceru account/UI abstraction is necessary.
- Logout/card change clears local tracks/templates (`9691-9695`, `9764`, `9786-9788`). Account validation treats network failures as still valid and only explicit auth failures as invalid (`9775-9784`).
- Fault code allowlist is AUTH_REQUIRED, NOT_FOUND, NETWORK_ERROR, UNSUPPORTED, CANCELLED; unknown errors become INTERNAL (`9930-9940`). Some key/CDN errors are plain Error and therefore become INTERNAL.
- Robust Baka helpers should reject malformed/HTTP200 textual error responses as errors, preserve auth/not-found distinction where feasible, and avoid propagating raw upstream messages/URLs containing card or token. Current AM request wrappers already sanitize transport errors (`plugins/v2/am.js:154-172`).

## 8. Compatibility differences and minimal implementation

### Existing patterns to follow

1. Keep `plugins/v2/am.js` identity/native media boundary and source injection architecture (`am.js:1-27`, `133-138`, `315-358`). A Linglan source overlay or source-specific helper factory is less invasive than rewriting Ikun's catalog logic.
2. Reuse generic SDK HTTP/URL/base64/storage capabilities where the V2 SDK supports them. Verify QuickJS availability of URL, URLSearchParams, atob and TextEncoder; these are Ceru host assumptions, not automatically V2 guarantees.
3. Normalize pure origin versus `/api/music` base once. Use card only for approved Linglan media/lyric/key requests; public Apple token only for Apple catalog.
4. Normalize accepted media envelope/aliases without dropping adamId, keyEndpoint, codec or actual valid quality. Check final playlist/master handling before native handoff.
5. Extend key endpoint allowlist narrowly: current `amKeyEndpoint` permits only `/music/...` and will reject the reference default `/api/music/key` (`am.js:247-255`). Preserve same-origin credential protection.
6. Return raw TTML and key-template object to existing native consumers; ship no Ceru runtime/assets.

### Feature scope and extension cost

- Reusing requestAppleMusicApi to map current search/album/artist/lyrics calls is feasible for catalog transport and row normalization, but the reference only proves songs search and has dormant detail bugs. Preserve existing other-source contracts and mark unverified Apple extensions clearly.
- Playlists/charts cannot be retained solely by returning different flat rows from requestAppleMusicApi: existing AM manifest/handlers do not advertise/expose them (`am.js:17-27`, `258-361`). Source-specific optional factory configuration can install these callbacks with bounded scope, but needs the V2 collection/browse capability mappings and pagination contract checked by the client analyst.
- Cost is moderate: playlist ID validation, metadata mapping, collection listing/members, chart listing/tracks, cursor/offset behavior, and source-only capability exposure. Do not copy the reference's hardcoded 100-track termination. Do not invent hot-search functionality from nonempty-query suggestions.
- An Apple supported-quality overlay needs five quality names and manifest/metadata consistency. Existing AM template fixes three qualities in both manifest and operations (`am.js:18`, `137`); changing only distribution manifest does not update runtime validation.

## Risks and unresolved evidence

1. **Playback blocker:** possible master URL must be resolved to final media playlist for the current native client; service final-playlist guarantee is unknown.
2. **Credential leak risk:** service-supplied keyEndpoint is untrusted. Retain same-origin and route validation; do not copy reference's blind endpoint trust.
3. **Data loss risk:** copying current flat mapper onto raw Apple attributes silently loses names/artwork/duration; numeric-only IDs drop playlists.
4. **Pagination bug:** reference explicitly truncates playlist tracks at 100 and charts at 100; album/artist helper relationship reads are suspect and dormant.
5. **Protocol uncertainty:** no live media, auth, key-template, bootstrap, actual returned quality/codec/group or device playback was validated. Local fixture/QuickJS tests cannot prove current service behavior.
6. **Unknown group/codec policy:** no audioGroup field or numeric quality-to-bitrate/depth table is established. Preserve known fields; do not invent them from display labels.
7. **Scope:** this analyst only wrote this findings file; no provider/source, downloaded reference, native/developer repo, Git commit or push was modified/performed.