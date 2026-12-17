# Public QuickJS V2 providers

These eight templates implement the public V2 catalog, collection, discovery,
media, lyrics, comments and link handlers. Current releases are Kuwo `1.1.4`,
Kugou `1.1.0`, NetEase `1.0.7`, QQ `1.0.7`, Apple Music `1.0.8`,
Migu `1.0.7`, Bilibili `1.0.5` and Soda `1.0.9`. Stable package IDs are:
`cc.baka.am`, `cc.baka.wy`, `cc.baka.qq`, `cc.baka.kg`, `cc.baka.kw`,
`cc.baka.mg`, `cc.baka.bilibili` and `cc.baka.soda`. Their source protocol
IDs are `{platform}.v1`; that suffix versions the catalog protocol, not the plugin
API. The manifest API version is 2. The public display author is `BakaMusic`;
upstream credits remain in [ATTRIBUTION.md](ATTRIBUTION.md).

Soda is V2-only and source-independent. Its audio uses the PC playback path.
Plugin variables `key` and `sessionid` override deployment defaults `SODA_KEY`
and `SODA_SESSIONID`, which override the built-in defaults. Blank plugin values
use the default; invalid explicit values fail rather than selecting another
account. Keep credentials out of update URLs and logs. Retain the native signing
and byte SDK for request and playback-key handling.

## NetEase recognition

Call `recognition.identify({payload})` with `{audioFP, duration: 3, chain?}`.
Supply a standard Base64 shazam_v2 fingerprint (up to 8192 characters)
generated from three seconds of mono 8000 Hz audio. The caller provides
the fingerprint. Raw PCM is unsupported by this handler. Results use
`{candidates: [entity]}` in service order. An empty array indicates no match.
Preserve distinct track IDs even when titles coincide.

## QQ Music recognition

Call `recognition.identify({payload})` with
`{audioBase64, format:"s16le", sampleRate:8000, channels:1}`.
Supply exactly six seconds of raw mono signed 16-bit little-endian PCM
(96000 bytes), without a WAV header, as standard Base64.
The handler returns `{candidates:[entity]}`, preserving numeric track IDs and
`songmid`. It accepts both modern metadata and Base64-encoded legacy metadata.
An empty array indicates a completed query with no match. Short or unfinished
requests, access denial and service failures remain errors.
Fetch `entities.get` to complete metadata before playback.

## Kuwo recognition

Call `recognition.identify({payload})` with
`{audioBase64, format:"s16le", sampleRate:8000, channels:1}`.
Supply exactly three seconds of raw mono signed 16-bit little-endian PCM
(48000 bytes), without a WAV header, as standard Base64.
Results use `{candidates:[entity]}` in service order, with the original track
ID and optional `matchOffsetMs`. The match offset is measured in milliseconds.
Fetch `entities.get` to complete quality metadata before playback.
An empty array indicates no match. Access denial, rate limiting and other
service failures throw separate errors.

## Kugou recognition

Kugou declares `recognition.identify({payload})`. The payload is
`{audioBase64, format:"s16le", sampleRate:8000, channels:1}`: base64 of raw mono
signed 16-bit little-endian PCM, without a WAV header, bounded to 16 MiB.
Requests use current App parameters with an anonymous per-request device marker.
The result is `{candidates:[entity]}`. Candidates retain original playback hashes,
album and artist IDs, available quality hashes, and duration in seconds.
`confidence`, when supplied, is `1 - dist` clamped to `[0,1]`; absent distances
remain unknown. Quality hashes alone do not imply known file sizes; fetch
`entities.get` before displaying complete quality metadata. A valid empty service
result returns an empty candidate array; invalid input and failed service responses
throw errors.

## Distribution and authoring

Use `/api/v2/subscription.json` and `/v2/plugins/qq.js` (the extensionless
`/api/v2/subscription` and `/v2/plugins/qq` aliases also work).
Public download and update URLs use HTTPS. Responses, not filenames or MIME types, identify imports. Source and
key parameters are encoded without adding or stripping suffixes. V2 templates
remain directly under `plugins/`; archived V1 templates remain under `v1/` with
their original versions. The original `/api/subscription.json` and `/plugins/`
routes continue to serve V1; `/v1/` routes are compatibility aliases.

Distributed files export `manifest` and grouped `handlers`. They use QuickJS
JavaScript plus the HTTP, byte, text, crypto, storage and logging SDK; no npm,
browser or Node globals are installed. Provider-owned lyric/key protocols remain
independently updatable. Keep `// @baka-provider 2` as the first line, including
after obfuscation. Preserve exported manifest/handler and SDK property names.
Pure-JS protection can run if compatible with this environment; arbitrary VMP
outputs require testing and still obey memory/execution limits.

Manifests and handlers follow catalog/search, collection, discovery, media,
lyrics, comments and links order. Format with two spaces, double quotes, 100
columns and LF. `build.cjs` is a development-only static migration tool: it reads
the preserved public V1 business functions, emits direct V2 handlers and SDK
calls, and is never loaded by a distributed plugin. The maintained V2 files are
authoritative: migration output predates V2 fixes and must only be used as drafts.
Set `BAKA_V2_DRAFT_DIR` to a separate directory; overwriting this directory is rejected.
Review and manually port upstream protocol changes, preserving V2 handlers and tests.
Set `BAKA_PRETTIER_MODULE` to the installed Prettier module when regenerating:

```sh
BAKA_V2_DRAFT_DIR=/tmp/baka-v2-drafts node plugins/build.cjs
node --test tests/v2-providers.test.cjs tests/v2-distribution.test.cjs
```

## Ikun / Kunyin media contract

Keep `source=ikun` in subscription and plugin URLs. The `key` query parameter
contains the user's Kunyin card; media resolution sends it as `authst` in
`POST https://c.wwwweb.top/app/getUrl` with `Content-Type: application/json`
and body `{platform,musicId,quality,authst}`. Media requests do not send
`X-API-Key`. Explicit media headers match Kunyin: `Content-Type: application/json`,
`Accept-Encoding: gzip` and `User-Agent: okhttp/5.5.1`. Do not send `Accept`,
`Origin` or `Referer`; the transport generates `Content-Length` and `Host`.
Platform IDs map `wy -> wyy`, `tx/qq -> qq`, `kg -> kugou`,
`kw -> kuwo` and `am -> apple`. This contract applies to V1 and V2.

Client quality lists are explicit and exclude `flac24bit`:

| Providers | Client qualities |
| --- | --- |
| NetEase | `128k`, `320k`, `flac`, `hires`, `atmos`, `atmos_plus`, `master` |
| QQ, Kuwo | `128k`, `320k`, `flac`, `hires`, `atmos`, `master` |
| Kugou | `128k`, `320k`, `flac`, `hires`, `master` |
| Apple Music | `320k`, `flac`, `hires` |

Only ikun NetEase (`wy` -> `wyy`) swaps these tiers: client `atmos` maps to upstream
`atmos_plus`; client `atmos_plus` maps to upstream `atmos`. Convert NetEase response
quality identifiers back to client vocabulary. All other platforms, including
QQ and Kuwo, pass quality identifiers through unchanged.
Preserve nonempty `ekey` only for QQ and Kuwo; ignore it for NetEase, Kugou and
Apple Music. Apple catalog, lyrics and key `/music/*` requests retain
their existing `X-API-Key` authorization; media retains the native `apple-hls`
descriptor. Other sources and free-plugin URL rules are unchanged.

The AM provider uses the selected storefront for search, collections and discovery.
Song qualities reflect catalog availability within the supported tiers. For a
single track, call `media.prepare` with `{ entity, quality: null, qualityDetails: true }`
to read `qualities`. Each entry may include a media size in bytes. Display an
approximation mark when `estimated` is true. The final exported file can differ
in size. Keep the original choices if detail lookup fails or returns no tiers.

## Linglan Apple Music (V2 only)

Linglan adds `cc.baka.am` to V2 subscriptions only. Use
`/api/v2/subscription.json?source=linglan&key=YOUR_KEY` or
`/v2/plugins/am.js?source=linglan&key=YOUR_KEY`. V1 Linglan remains unchanged.
The five quality identifiers are `128k`, `320k`, `flac`, `flac24bit` and `hires`;
they pass through without a wire mapping. A returned quality takes precedence
over the requested quality.

The AM plugin template implements Apple public catalog token discovery, song
search, search suggestions, playlists, charts, collection members and raw TTML directly.
`discovery.searchSuggestions` returns standard V2 pages of up to ten terms; its
plugin entry is ready while the client UI does not yet expose it. Distribution
injects only Linglan source configuration and non-official media, license and
lyric-fallback requests. It sends the user's card only to Linglan's
`https://source.shiqianjiang.cn/api/music/` API: GET `url`, POST `lyric` fallback,
and POST `key`. Apple catalog/CDN requests never carry the card. Master HLS
variants are selected in the AM template by the reference codec rule before the final media playlist
is handed to the native `apple-hls` pipeline. Decryption and audio decoding stay
in the client; no Ceru executor or embedded WASM is distributed.

The supplied reference is credited to 聆澜 and declares MIT; its embedded version
is `0.2.0` despite the filename `聆澜-AppleMusic-0.1.1.js`.
Local fixture and native QuickJS tests do not establish remote account access,
AES-128-CBC decryption or device playback. See [Apple protocol](../../docs/APPLE_MUSIC.md).

## Paging and imports

The current host accepts request limits 1–100 and defaults to 30. This is not a
fixed 30-song protocol. Providers must return at most the requested limit. Opaque
cursors retain the upstream page and offset so a 100-song source response can
be consumed in smaller requests without losing songs. Grouped charts retain their
category labels. Invalid/nonprogressing pages fail explicitly.

Playlist category pages retain the original group and member order, typed IDs and
opaque filter metadata. The first page also returns the legacy `pinned` array in
its own original order, including pins outside the category groups. Later pages
omit `pinned`; the client retains the first-page selection while paging categories.
Keep this separate from chart/hot-search flattening. Clients must support both
flat category `group` labels and page-level pins.

Explicit imports preserve the public provider's complete import protocol. A
single active snapshot per SDK instance (maximum 100,000 tracks, ten-minute
expiry) lets the native importer enumerate bounded pages without refetching the
collection, changing a Kugou command code into a curated playlist ID, or dropping
Kuwo share URL authorization. Expired/superseded references require a fresh import.
Ordinary collection browsing continues to use upstream pages.

Page cursors are bound to the provider, capability, query, typed entity,
source URL, revisions and account settings. Reusing a cursor after these change
fails explicitly; account values are hashed rather than embedded in cursors.
Upstream network and authorization errors remain errors, never successful empty
pages. Apple album browsing fetches one upstream page per request.

## Native validation

Set `BAKA_V2_PROBE` to the built client's `v2_probe` executable, then run:

```sh
node --test tests/v2-native.test.cjs tests/v2-public-parity.test.cjs
python tests/v2-native-import.py PATH_TO_BAKA_FFI_DLL
```

These execute the real lean QuickJS SDK and native import enumerator against local
HTTP fixtures. They do not establish remote service uptime, account authorization
or device playback. See [DESIGN.md](DESIGN.md).


Plugin version increments follow the maintained decimal carry convention: after 1.0.9 comes 1.1.0, not 1.0.10. Bump every modified package and synchronize distribution versions.
