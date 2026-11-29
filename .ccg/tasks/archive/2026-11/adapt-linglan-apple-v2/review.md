# Review and validation

## Independent local code review

Read-only reviewer completed initial and incremental reviews. Final result:
Critical 0, unresolved Warning 0. No external Claude calls were made.

Resolved findings:

1. Discovery short pages must retain the real remote next offset, not assume 25.
2. Included album/artist members with known larger total must not silently finish.
3. Playlist discovery must reject repeated remote pages and changes during slicing.
4. Live Apple bootstrap currently redirects `/cn/browse` to `/cn/new` and serves an
   `index~*.js` asset. Bounded same-origin HTTPS manual redirects are now supported
   for public web requests only; card/Bearer requests remain at maxRedirects zero.

Reviewed boundaries include V2-only distribution, source identity, native descriptor,
license payload/template, credential endpoint/origin/privacy checks, quality forwarding,
HLS master selection and existing Ikun/V1/UI naming parity.

## Automated validation

- Final full `npm test` with the actual client BAKA_V2_PROBE:
  512 total, 488 passed, 0 failed, 24 optional-environment skips.
- Final five-file focused run with the real QuickJS probe: 157 total, 156 passed,
  0 failed, 1 skip for separately unconfigured Netlify bundles.
- Native inspection loads exact distributed artifacts; behavior fixtures remap only
  HTTP transport destinations and are distinguished from unmodified artifact loading.
- Node syntax checks passed for generator, V2 handler/template and new tests.
- Website inline scripts parse; V1 AM and quality UI regression tests passed.
- `git diff --check` passed (only normal configured autocrlf notices).

## Authorized live service evidence

2026-11-29, generated unmodified V2 artifact executed by the current client's real
QuickJS probe. The user supplied the test credential; it is not recorded here.

- Card validation: HTTP 200, business code 200.
- Search and continuation: two items each, distinct next-page IDs.
- Playlist discovery: two items and continuation. Chart discovery: most-played.
- Sample song `1468058171`: raw TTML, 26,613 characters.
- All five media requests returned final native Apple HLS descriptors.
- `128k/320k` sample codec AAC; `flac/flac24bit/hires` sample codec ALAC.
- Upstream did not return actual quality; descriptor correctly leaves it unknown.
- Each tier's public/track license templates: ctx 32,768 decoded bytes, state
  8,448 decoded bytes; all five register strings valid hexadecimal.
- Temporary generated artifacts/response files were removed. No real card, signed
  media URL, JWT or template was copied into source or these reports.

These service/template checks alone do not prove native decryption or device playback.

## Device validation

Authorized adb device detected; BakaMusic package version 0.5.6 (5006).
Existing AM was preserved. The independent temporary provider was imported and
its coexistence with the original AM was confirmed in the UI. The user manually
confirmed playback works. The device agent did not initiate playback or seek and
did not independently collect advancing-position evidence. No download was tested.
The original input method package was retained and its temporary ASCII switch was
restored before import. On the user taking over playback, further device actions
were stopped; the temporary provider remains installed with its local test srcUrl.
The temporary import server exited successfully. Its shutdown handler removed
the adb reverse route and ephemeral files. No further device actions were made.

## Official/template ownership clarification

Per the user clarification, official Apple token discovery, catalog/search,
playlists/charts/members, public TTML and CDN/HLS selection now reside directly
in plugins/v2/am.js. Distribution injects only Linglan configuration and private
media/license/lyric-fallback callbacks. The direct factory has no API_KEY, API_URL
or sourceRequest dependency; Ikun remains on its existing handler path.

Three added regressions load the checked-in template with small explicit fake
callbacks, without the production Linglan injector, and exercise official catalog,
collections, discovery, TTML, HLS and callback boundaries. An independent read-only
incremental review found Critical 0, Warning 0, and confirmed earlier paging,
redirect and credential protections remained intact. The suite totals above are
after this split and the subsequent search-suggestions increment. No external
Claude calls were made.

## Live recheck after template split, before search suggestions

The unmodified distributed artifact was executed by the real client QuickJS
probe again after the official/source movement and before search suggestions
were added. Search/continuation, playlist
discovery and members, chart discovery and members, and raw TTML all succeeded.
All five media tiers and both public/track license templates succeeded with the
same AAC/ALAC and 32,768/8,448-byte template evidence described above. One initial
media-stage attempt failed without sufficient transport detail; an immediate
isolated check and the subsequent complete five-tier pass did not reproduce it.
No production change was made in response to that transient observation.

The device already has an AM provider. Its installation is preserved. A temporary
copy uses only a separate manifest id/sourceId/name and local srcUrl; the original
and this identity-only diagnostic copy both passed native provider inspection.
The isolated copy was imported and the user subsequently confirmed manual
playback works. This is user-reported device evidence, not an agent-observed seek
or download test. The existing AM provider remained intact.

## Original feature parity boundaries

The reference searches songs only. It does not expose album, artist or playlist
search. Current music/lyric search both use songs; lyric is not full-text lyric
search. Playlists/charts are separate discovery and collection capabilities.

Not all reference features were ported one for one: a separate 1400px artwork
lookup and storefront selection remain
unimplemented. Current list artwork uses 600px and catalog is CN. Ceru-specific
card login/profile/validation/logout/no-card browsing is replaced by the existing
subscription-card distribution mechanism. Media runtime/WASM duties are fulfilled
by the native client rather than copied into the provider. No full feature-parity
claim is made. These differences are documented in docs/APPLE_MUSIC.md.

## V2 search suggestions increment

The user requested a protocol entry while the client UI is unavailable. The AM
template now calls official `/v1/catalog/cn/search/suggestions` with `kinds=terms`
and `limit=10`; only Linglan advertises `discovery.searchSuggestions`. Returned
terms preserve source order, are locally paged, and have query/source/account
cursor binding plus a list fingerprint across pages. Blank queries make no HTTP
request; malformed responses and transport failures remain errors. Client/UI and
Ikun behavior are unchanged.

Thirteen focused regressions were added and the real QuickJS HTTP fixture was
extended for suggestions, continuation, blank input and failures. The updated
Linglan suite passed 51/51 with no skips. The complete suite passed 482 tests
with zero failures and 24 optional-environment skips (506 total). Syntax and
diff whitespace checks passed. An independent read-only incremental review found
Critical 0 and Warning 0. This suggestions increment has fixture/QuickJS evidence;
no additional device or live-official-suggestions result is claimed.

## Shared official capabilities and source-first final result

The user subsequently clarified that official Apple capabilities must be enabled
for all injected AM sources, including Ikun. The earlier Linglan-only discovery
and suggestions boundary is superseded. The final totals in Automated validation
include this follow-up; earlier incremental totals are retained as historical
evidence rather than the final verification result.

The final user clarification further requires source-first behavior: Ikun's
existing search, lyrics and album/artist catalog handlers remain on source-owned
endpoints. Official routes fill previously missing discovery and sheet/chart
collection capabilities, rather than replacing existing source implementations.

The template captures original source callbacks, initializes the common official
factory exactly once, and then binds cursors. Ikun keeps all four search kinds,
rich lyrics, album/artist metadata and music/album members on source endpoints
without an official preflight. Its original operations and initial handler block
are unchanged, preserving the complete native media descriptor, three tiers,
default 320k and private media/key protocol. Linglan retains five tiers, its
existing official catalog/TTML and private media/key/lyric callbacks.

Both generated sources execute official playlists/charts/searchSuggestions and
sheet/chart detail/member requests. Real QuickJS loads both original artifacts;
fixture diagnostic copies remap only HTTP destinations to test these paths and
the private source callbacks. No extra AM source mapping, V1 or client UI change
was introduced. The independent final static review found Critical 0, Warning 0.
The final npm suite passed 488 tests with zero failures and 24 environment skips.
No additional live service or device result is claimed for this final increment.

## Delivery

Implementation committed locally as `25c70267de87241a47b453be1fe0c9b835f5624d`. Only the eighteen owned
implementation/documentation/test paths were staged. The six task records were
archived separately; unrelated untracked workspace files were preserved. No push
was performed. The owned-file privacy scan found zero private-card patterns.
