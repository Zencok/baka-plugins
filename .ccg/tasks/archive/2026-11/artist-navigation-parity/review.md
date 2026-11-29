# Public provider review

Local review only; external Claude analysis/review is disabled by the user. Reviewed all runtime, release metadata and fixture changes. No Critical/Warning issue remains in the requested public scope. AM and internal providers are unchanged.

## Changes

- KW V1 1.2.9 / V2 1.1.2: original artistinfo JSON with pcjson=1; native ID-based entities/collection metadata hydration and relative artist-pic normalization. Verified server JSON flag rather than evaluating single-quoted responses.
- Bilibili V1 2.1.4 / V2 1.0.4: original uploader card endpoint hydrates mid-based artist images for both detail operations. No WBI/auth search detour.
- KG V1 1.4.1 / V2 1.0.8: keep the existing signed author-image fallback reachable after metadata transport/business failures; exact author identity matching remains intact.
- MG V1 1.3.8 / V2 1.0.7: parse the original malformed artist-song template inside the operation, since the native V2 adapter ignores Axios transformResponse. Narrow repair only removes malformed unused subtitle text before actionUrl; fail if repair crosses song/subTitle1 boundaries. Preserve native page continuation/total and songId/copyrightId identities. Artist metadata no longer routes to song detail lookup.
- WY unchanged: original public artist detail already returns a real avatar; client hydration fixes the missing song-reference image.

## Verification

- Final full npm test with BAKA_V2_PROBE native executable after all runtime/test edits: 561 total, 537 passed, 24 optional external skips, 0 failed (full-tests.txt). Native fixture HTTP and generated distribution inspections ran.
- Source-shaped V1/V2 exported-operation regression tests include apostrophe names in exact JSON, opaque artist metadata, KG metadata outage and real MD5 signed image request, malformed MG text, crossing-record rejection, actual client music limit100. Native QuickJS fixture HTTP verifies all changed operations.
- Real native search(kind artist,limit30) -> raw search artist reference -> entities.get -> collections.members(music,limit100)/(album,limit30); real song search limit30 -> returned singerList[0] -> entities.get, all five requested platforms. Retained sanitized output: live-evidence.txt; reproducible native script: live-probe.cjs. Temporary raw result files are deleted and never committed.
- Original live artist IDs agreed between direct artist search and song references: WY6452, KG3520, KW336, MG112, Bilibili546195. All five hydrated avatars were nonempty.
- Separate real image GETs: WY HTTP200 PNG signature, 1,860,868bytes; KW HTTP200 JPEG, 51,663bytes; KG HTTP200 JPEG, 39,515bytes; Bilibili HTTP200 JPEG, 8,143bytes. Content-type alone was not treated as image evidence.

## Limits

Native live results varied between immediate runs: Bilibili upload listing initially returned30 songs, later original endpoints returned risk-control/HTTP412; KG initially returned100 songs and20 albums, later song request had upstream response-decoding error. Existing failures remain visible and original public collection protocols are preserved. Bilibili album browsing is currently unimplemented and returns empty. MG now returned50 native songs/next cursor/total407 and20 albums; KW30 songs/30 albums; WY50 hot songs/end and30 albums. These are provider/network evidence, not Android UI/device evidence.

Task remains active for root integration and archive. No push/deploy performed by this worker.

## Additional NetEase thumbnail follow-up

Root found large artist images exceeding the former client10MiB limit; public original artist3684 confirmed the same PNG12,132,197bytes (HTTP200), while original CDN param=500y500 returned PNG285,041bytes (HTTP200). Client cap is separately increasing to20MiB at the user's request. Public thumbnailing remains useful for bandwidth/latency and consistent artist image sizes.

V1 1.2.2 / V2 1.0.7 normalize original music.126.net CDN artist images in search, both song singer mappers and artist detail. Other image hosts stay unchanged. Existing param is replaced, unrelated query/host/path/hash preserved. V1/V2 exported detail tests cover missing/already-sized/query/hash URLs, and native QuickJS fixture HTTP now also executes WY detail. Full final native-enabled suite recorded in wy-thumbnail-tests.txt. No external review was run.

Root integration completed: pushed/deployed and production native variants verified. Internal:5changed templates,7exact readbacks,12personalized native admissions,4healthy origins; actual KG/Soda two-page source traversals pass. Public:Vercel success,10V1/V2version checks,5native lean admissions,5actual artist avatars and MG50songs pass. Client20MiB loading and native/Dart identity/header fixes committed locally; details in client archived review.
