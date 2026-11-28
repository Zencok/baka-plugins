# Local review and verification

## Confirmed cause

The existing rank request returns non-JSON Access Deny !!! when x-router=m.comment.service.kugou.com overrides gateway routing. An otherwise identical request without that header returns 20 valid comments. Both the active LX hash protocol and the existing public mixsongid protocol work when routed correctly, so the public query/signature contract is preserved. A gateway reply request requires comment.service.kugou.com instead of the rank service.

## Scope and checks

- Public V1/V2 only. No internal plugin or Flutter client edits. V1 1.3.9 / V2 1.0.6, release docs and displayed versions synchronized. V2 includes preceding lyric repair commit 2dc5d42.
- Shared metadata lookup uses the existing HTTPS endpoint/payload. Separate childrenid and mixsongId thread identities preserved.
- Short filtered pages use valid reported totals for continuation, while genuine empty pages still terminate. Contradictory empty pages with a positive remaining reported total now fail explicitly with a retry message. Real upstream first pages were 17 root comments and 19 replies with additional pages available.
- New tests execute actual metadata lookup code and actual MD5 function, without replacing either function. Cover rank/reply routing, hot/latest, 19+20 replies, avatars/newlines, and explicit errors for HTTP200 text denial. Actual lean native SDK fixture included. Before the routing patch all five initial new tests failed. Seven final tests now pass, including contradictory-empty-page and actual-native raw-text-denial coverage.
- Related comments/lyrics regression: 95 passed, 0 skipped with actual native probe.
- Four bounded unmodified-script native live calls: hot20/20 avatars, latest17/17 avatars, reply page1=19/19 avatars and page2=20/20 avatars. The two reply pages have zero duplicate IDs and valid continuation. Raw bodies and identifiers are private ignored artifacts. No further device navigation is needed to establish interface validity.
- Full public suite with native probe: 325 tests, 300 passed, 24 skipped, 1 pre-existing WY tag-helper static assertion failure. Its test, WY source and paging template are unchanged against the pre-task HEAD. This failure is not claimed as a green full suite.
- Version-sync worker checked webpage syntax and all seven V1/V2 displayed version mappings, ran 39 tests successfully, and reviewed its scoped diff without findings.
- Root local diff review: no Critical finding. Independent read-only review found one pre-existing empty-page Warning in the touched pagination logic; it has been fixed with V1/V2 regressions. Also strengthened fixed protocol-parameter assertions and native naked-text denial coverage. Independent increment review closed the Warning and found no new Critical/Warning; its six V1/V2 VM tests passed. External Claude explicitly disabled and not invoked.
- git diff --check passed. No source credentials, lyrics, raw comments, device captures or build output are staged.

## Delivery

Signed atomic commit; separate mandatory task archive commit. Authorized Git push triggers both production and Netlify backup deployments. Installed plugin remains a separate update action and is not represented as updated by a server push.
