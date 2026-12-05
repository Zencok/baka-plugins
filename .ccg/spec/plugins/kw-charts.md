# Kuwo chart pagination

- Public V2 chart content uses HTTPS kbangserver ksong.s, zero-based pn and native rn100. Keep host slicing independent: consume the current source page before advancing pn.
- Validate musiclist and the canonical nonnegative integer num total. Return isEnd, total and sheetItem.worksNum; a known-total page must contain its expected source slots, including the final remainder. Reject malformed and prematurely short replies rather than silently truncating. If the source omits its total, only a short native page proves completion.
- Preserve native track IDs, existing music.pay batch enrichment and chart metadata. Keep V1 frozen. Verify traversal with both100and smaller host limits, empty/unknown totals and rejected incomplete source pages.
