# Public KG lyric header repair

## Scope and evidence

Observed on the physical phone: selecting a public KG lyric result reports bad axios config, integer 1 expected string. Only the public V2 KG lyric requests contain numeric KG-RC headers; its regular song-detail path already uses a string. The owning layer is plugin request construction, before native HTTP dispatch.

## Implementation ownership

- Root: plugins/v2/kg.js; new tests/v2-kg-lyric.test.cjs; task documents. Preserve the baseline under ignored artifacts, reproduce in the actual native HTTP SDK, change only three KG-RC values to strings, release public KG V2 1.0.5.
- Local version-sync agent: README.md, index.html, tests/v2-native.test.cjs, tests/v2-packaged.test.cjs, tests/v2-providers.test.cjs. Only synchronize KG V2 version references and the short user/developer explanation. Do not alter other platform versions or implementation.
- External Claude analysis/review is explicitly disabled. Use local review and native checks.

## Verification and delivery

1. Regression: strict SDK request-header fixture plus actual lean native KRC and LRC fallback tests, failing before the fix and passing after it.
2. Bounded live retrieval: two known songs, actual native search/lyrics.get, assert nonempty returned lyrics. No authenticated media/catalog requests; stop on rate limiting.
3. Relevant/full plugin test suite with the native probe enabled; inspect the staged scope and review locally.
4. Signed atomic plugin fix commit, task archive commit and authorized push. Public Git push triggers deployment.
5. Verify the deployed KG script version/header patch and use a bounded phone plugin update/retry if the existing UI permits it. No client rebuild or internal-plugin changes are needed for this header defect.

Private captures and credentials are excluded from all commits.
