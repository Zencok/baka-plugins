# Review

Scope: public QQ V2 music search only switches to original3g XML; internal QQ maintained separately uses exact e.y SearchBroker POST; QQ-K cloud search and V1 remain unchanged. Public release1.1.1, internalrelease1.0.8.

Both implement official Android20.5.0.8 SearchUtil.u() anonymous/noSessionUID branch using exact BigInt local-year seconds and type2, retain Calendar milliseconds and cover deterministic boundary vectors. Official APK algorithm and source references documented in standalone result MD under user-named Vkey directory; existing original search document includes e.y parameters, real observations and linked algorithm. Executable doc vectors pass. Do not promise permanent absence of risk control.

Public3g uses UTF8Base64 XML CID205360860, bytes/prefix/zlib parsing, positive safe numeric IDs, authoritative nextpage/native15 and local slice continuation. Supplementary matching QQ detail batches(max100) enrich full title/artist/album/duration/MV and qualities while preserving source identity/order and basic fallback. The QQ-K template is untouched; only its whole-template parity test now excludes independent search/ID/pagination implementations.

Independent static review found no blocking issue in both transport paths; reviewer recommendations for safe numeric legacyIDs and valid reported total implemented. Supplemental review checked official ID and full detail enrichment, and found malformed optional singer data could fail an entire page. Per-row formatting validation now falls back to original legacy metadata; a broken-row/valid-row regression verifies isolation. No external Claude invoked.

Validation:
- Public full suite with BAKA_V2_PROBE and --test-concurrency=2:710 passed,0 failed,24 skipped of734; default-concurrency rerun encountered VM timeouts/distribution 500s under host load; reduced-concurrency full rerun passed without source changes; covers generated distribution, actual QuickJS SDK compressed HTTP fixtures and batch metadata.
- Public original local HTTP/nativeSDK:3g code0/meta.ret0 with five-byte-prefix+zlib; representative two native pages15 each with noMID overlap. After officialID/full-enrichment,15 valid songs returned;12 carried advanced quality data. Missing native IDs not invented.
- Internal QQ-related/native-contract suite74 passed,0 failed/skip. Full suite569 passed4 failed; remaining failures are baseline stale KG/KW/Soda/Soda-K version snapshots, verified at HEAD and documented in internal task.
- Internal original e.y direct HTTP and nativeSDK:two pages30 each, total997 with distinct firstIDs and fullmetadata; initial inherited-proxy decode failures distinguished from direct success. No production proxy behavior changed.
- git diff --check passed; standalone research directory is outside a Git repo. No device playback verification, push or deployment performed. Pre-existing dirty public spec/index and unrelated outputs excluded.
