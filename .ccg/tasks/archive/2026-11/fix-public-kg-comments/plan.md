# Public KG comment routing repair

## Evidence and scope

A controlled identical HTTPS rank request succeeds without x-router and returns Access Deny !!! with x-router=m.comment.service.kugou.com. The current legacy mixsongid/clienttoken query succeeds unmodified once routing is corrected. Preserve that query and signature rather than inventing an SSO protocol. KG car6.1.1 local research did not establish an SSO comment endpoint; LX hash-based comments also succeeded but a protocol migration is not required for this fix.

Reply endpoint gateway/index.php succeeds with x-router=comment.service.kugou.com and returns multiple replies and user_pic avatars. The rank gateway path already routes itself and must not be overridden. Use HTTPS for shared metadata lookup (same existing endpoint/payload). Existing thread identity separates top-level childrenid and resolved mixsongId; keep it intact. A real first reply page returned 19 items with total2197, so reported totals must control continuation even for short filtered pages.

## Ownership

Root: public V1/V2 KG source, new transport regression tests and task persistence. Local version-sync worker: README/index and four V2 version-expectation tests only. Local read-only research/review worker: public KG protocol and regression review. Scope is one provider across the public plugin family. No internal providers or client changes. No overlapping file ownership. External Claude analysis/review is explicitly disabled.

## Verification and release

1. Node fixture uses actual metadata lookup, actual MD5 signature, native-compatible headers; assert rank has no x-router and replies use comment.service.kugou.com. Cover hot/latest, replies and short-page continuation, denial stays an error.
2. Actual lean native SDK fixture plus bounded live hot/latest/reply calls. Check nonempty comments, multiple replies and avatars; exclude private raw responses.
3. Relevant tests, local code review and diff check. Note unrelated baseline tag-adapter failure from lyric task rather than expanding scope.
4. V1 1.3.9 and V2 1.0.6, README/index and expectations in same signed atomic commit; archive task, authorized push triggers public production/backup deployment.
