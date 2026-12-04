# Review

Scope: QQ V2 music search switches to original 3g XML; QQ-K cloud search and V1 remain unchanged. Release 1.1.1.

Official Android anonymous SearchId uses BigInt, local-year seconds and type 2; Calendar milliseconds are retained. Deterministic boundary vectors pass. Correct identifiers do not guarantee permanent exemption from server risk controls.

Public3g uses UTF8Base64 XML CID205360860, bytes/prefix/zlib parsing, positive safe numeric IDs, authoritative nextpage/native15 and local slice continuation. Supplementary matching QQ detail batches(max100) enrich full title/artist/album/duration/MV and qualities while preserving source identity/order and basic fallback. The QQ-K template is untouched; only its whole-template parity test now excludes independent search/ID/pagination implementations.

Independent static review found no blocking issue in both transport paths; reviewer recommendations for safe numeric legacyIDs and valid reported total implemented. Supplemental review checked official ID and full detail enrichment, and found malformed optional singer data could fail an entire page. Per-row formatting validation now falls back to original legacy metadata; a broken-row/valid-row regression verifies isolation. No external Claude invoked.

Validation:
- Public full suite with BAKA_V2_PROBE and --test-concurrency=2:710 passed,0 failed,24 skipped of734; default-concurrency rerun encountered VM timeouts/distribution 500s under host load; reduced-concurrency full rerun passed without source changes; covers generated distribution, actual QuickJS SDK compressed HTTP fixtures and batch metadata.
- Public original local HTTP/nativeSDK:3g code0/meta.ret0 with five-byte-prefix+zlib; representative two native pages15 each with noMID overlap. After officialID/full-enrichment,15 valid songs returned;12 carried advanced quality data. Missing native IDs not invented.
- git diff --check passed; standalone research directory is outside a Git repo. No device playback verification, push or deployment performed. Pre-existing dirty public spec/index and unrelated outputs excluded.
