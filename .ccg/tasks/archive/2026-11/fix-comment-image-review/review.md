# Review warning closure

All three local review warnings fixed without another release bump because these versions are not published. No request endpoints, signatures, native song identities, sort policies or reply-context contracts changed. External Claude was not called under the machine override.

- KG V1/V2 indexes actual comments and nested reply records within the current response by native id. A matching pid supplies the parent's existing images to a shallow quote, including empty-pcontent image-only references. Unknown parent IDs do not fabricate quotes or fetch other pages. Parent lookup cannot recursively expand quote cycles.
- Bilibili V1/V2 merges both observed pin slots, top_replies and top.upper, before rpid deduplication. Empty top_replies no longer masks upper. V2 admits the bounded41-row combined page (20 array pins,1 upper,20 ordinary) and retains all ordinary rows during limit7/20 slicing. Later native pages retain the existing no-pin behavior.
- KW V1/V2 returns direct HTTP(S) image strings unchanged before shared validation. Only encoded wrapper strings are decoded once. Regression fixtures verify percent-escaped path components and signed query values remain byte-identical, both directly and inside an encoded wrapper.

Validation: targeted public/KG tests122/122 passed with native probe. Final BAKA_V2_PROBE-enabled npm test593total,569passed,24environment-dependent skips,0failures. Real QuickJS HTTP fixture additionally exercises KG image-only parent quotes and Bilibili empty top_replies plus upper. git diff --check passed. No keys, raw upstream bodies or real comment text staged.
