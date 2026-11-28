# Checkout-independent tag adapter assertion

## Cause and scope

No WY tag-adapter behavior regression was found. Git stored both source and template with LF, but Windows working-tree checkout used CRLF for WY/QQ/KW/MG/Bilibili and LF for paging.txt/KG. The static source.includes(helper) assertion compared line endings literally, failing at the first provider WY. After newline normalization all six helper bodies match exactly.

Only normalize CRLF in the two strings used by this static comparison. Keep exact helper content comparison, chart-adapter assertion and playlist-tag assertion intact. Runtime providers, protocol parameters, versions and UI are unchanged.

## Verification and local review

- Before repair: full suite had one failure in this assertion; git ls-files --eol confirmed mixed working-tree line endings.
- After repair: all 16 playlist-tag tests passed, including actual native QuickJS tag pins/typed IDs/filter checks, with zero skips.
- Full public suite with BAKA_V2_PROBE: 325 tests, 301 passed, 24 environment-dependent skips, zero failures.
- Local diff review: only two test read strings normalized plus one explanatory comment; no weakened business assertions or changed provider source. No Critical/Warning finding. External Claude disabled and not invoked.
- Prior public KG release verified online: V2 1.0.6, correct reply-router patch, numeric lyric headers absent.

## Delivery

Signed atomic test/spec/task commit and mandatory archive commit, followed by authorized push. Source plugin release remains unchanged.
