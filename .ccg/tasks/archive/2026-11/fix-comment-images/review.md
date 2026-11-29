# Local review and evidence

External Claude was not called, as required by the machine-wide user override. Local review verified public transport/signature/identity functions were retained. Only confirmed attachment fields are mapped; no recursive URL scraping or guessed KG quote-image fields. Malformed/relative/non-HTTP attachments are discarded, positive dimensions are retained, device paths are excluded, and image-only comments are preserved.

## Original HTTP observations

| Provider | Original interface evidence | Result |
|---|---|---|
| KG | Public search first result for the supplied query resolved hash2A2E06DADEFD8E8825462E4B53F84514. Existing signed top-liked/newest gateway calls and metadata lookup executed. | First hot20 contained8 pictured comments; latest20 contained1. `images` is an array of descriptors with `url/width/height` plus device metadata. Reply endpoint also executed; sampled replies had no image. Root `replys` may be an empty string; quote `pcontent` was a string and no parent-image field was observed. |
| QQ | Existing `music.globalComment.CommentRead/GetNewCommentList`, BizId101555425, PageSize20. | Nonempty `Pic` is one HTTPS URL string; `PicSize` is `972x1296`. Additional sampled songs had empty fields. Existing SubComments/RepliedComments use the same recursive mapper; nested pictured shapes are fixture validation rather than a claim all sampled replies carried images. |
| KW | Existing ncomment `get_comment`, sid228908 and7149583, bounded diagnostic count100. | Nonempty `bpic/mpic` are once-percent-encoded original/thumbnail URLs. Runtime page size remains20. Existing child/parent mappings reuse this shape. |
| Bilibili | Existing WBI main; current popular aid117693361424905. | `data.top_replies` and `data.top.upper` contained `content.pictures` with `img_src/img_width/img_height`. Ordinary sampled replies had no picture. First-page pin inclusion now preserves the actually pictured comment. |
| WY | Existing encrypted weapi hot/latest/floor routes; songs347230,186016,1901371647, bounded diagnostic100. | `contentResource` was null or resourceType1014 with m4a URL; richContent was text. No confirmed attachment shape. Not mapped as images. |
| MG | Existing original stack hot/latest/reply endpoints, song1125329711/copyright60054704101. | Valid commentInfo/replyInfo responses without attachment fields. No guessed mapper. |
| Apple | Existing manifest/operations audit. | No comments capability; no new interface added. |

Raw upstream bodies were stored only in OS temporary files and are excluded from Git. Committed fixtures keep actual shapes while replacing URLs, comments and device metadata with synthetic values.

## Image GET evidence

Actual GETs used only `User-Agent: Mozilla/5.0`, no account credentials or custom per-image headers. KG returned200 image/jpeg512868bytes; QQ200 image/jpeg596039bytes; Bilibili200 image/png1285339bytes. KW thumbnail GETs returned200 image/jpeg73259bytes and31391bytes; originals repeatedly reset the connection on this host. The observed KW HTTP host failed HTTPS certificate host validation, so no protocol rewrite or TLS bypass was introduced. A successful thumbnail is not evidence that its original works. These are host network results, not device/UI proof.

## Pagination review

Bilibili deduplicates pins and ordinary comments by rpid on the first provider page. Native continuation remains derived from the original replies cursor. V2 local slices retain overflow ordinary rows before moving to the next native page; tests cover limit7, limit20, overlapping pins, a distinct21st row and both hot/latest. Later native pages do not prepend pins.

## Validation

- `node --test tests/public-comments.test.cjs tests/v2-kg-comments.test.cjs` with BAKA_V2_PROBE pointing to the local example executable:113/113 passed before the additional four-provider native image test was added.
- `BAKA_V2_PROBE=<local v2_probe> npm test` after all final changes:585tests,561passed,24environment-dependent skips,0failures. This includes real QuickJS/native HTTP image round trips for KG/QQ/KW/Bilibili and actual KG metadata/signing/reply-continuation tests.
- `git diff --check` passed. Versions, distribution expectations, README and webpage synchronized. No private keys, real comment text, account identity, raw upstream responses or fetched image binaries staged.
