# Public Kuwo info audit

Read-only runtime audit, public family kept separate from internal. V1 and V2 getQualityByMusicId use exact-ID musicpay batch matching, so there is no first-keyword-hit quality lookup in current public source.

Remaining accuracy/completeness limits: H5 songinfo failure or missing row returns null before musicpay fallback; cached artwork+qualities returns existing metadata unchanged; minfo field aliases are inconsistent across handlers; no ZPGA714/24000/mgg parser branch exists. Thus exact-ID quality selection is sound where fetched, but availability/completeness and new Pro metadata are not guaranteed.

Actual native V2 entities.get on current source:550531871 returned matching ID/title with128k,320k,flac;47026856 returnednull. Separate actual musicpay request in same session earlier established47026856 exact valid row with N_MINFO/Pro. These are provider HTTP/native checks, not device proof. Private raw outputs ignored under tools/public-kuwo-info-audit. No runtime source or deployment changes performed. External Claude not invoked.
