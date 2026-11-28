# Public KG lyric retrieval

- Inspect physical-device ADB logs and current lyric-search page.
- Fix the public cc.baka.kg search-to-lyric path; keep internal lyra.mesh KG separate.
- Prefer repository/KG research evidence and the actual native plugin runtime.
- Add regression coverage, validate a bounded live request where appropriate, update affected versions/docs.
- Review locally; external Claude is disabled by the machine-wide override.
- Signed atomic commit, task archive and authorized push/deployment.
- Exclude raw device logs, identifiers, credentials and build output.

Observed device snackbar after selecting a lyric-search result: cc.baka.kg lyrics.get rejected numeric header value 1 (expected string). Deliverable: public V2 KG lyric retrieval sends string-valued headers and returns nonempty lyric content in the native runtime. Upstream budget: two known songs, bounded search/download requests, no authenticated catalog/media calls.
