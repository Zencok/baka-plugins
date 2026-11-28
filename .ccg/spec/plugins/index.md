# Public plugin protocol maintenance

## Kugou gateway comments

- Keep public cc.baka.kg changes separate from internal LyraMesh providers.
- HTTPS gateway /mcomment/r/v1/rank/topliked and /newest already select the comment service. Do not override those requests with x-router=m.comment.service.kugou.com; the same signed query can return HTTP200 Access Deny !!!.
- Gateway /index.php?r=commentsv2/getReplyWithLike uses x-router=comment.service.kugou.com. Metadata /v3/album_audio/audio uses HTTPS and its existing kmr.service.kugou.com router. Route headers are endpoint specific.
- Preserve response childrenid separately from resolved mixsongId; they identify different native resources.
- Valid reported totals take precedence over short-page length, because root/reply pages can be filtered. Genuine empty pages still terminate; an empty page with a reported positive remaining total must fail with a retry message. Preserve native page numbers.
- Regression tests must exercise real request construction, metadata and signature functions plus the native HTTP SDK. Mapping-only tests with identity/signature overrides cannot prove the transport works. HTTP200 text or malformed business responses must remain errors.

Evidence: archived November2026 public KG comment task; private upstream bodies are excluded from Git.

## Static source-parity checks

Normalize CRLF to LF before comparing generated helper bodies with checked-out templates. Git autocrlf can produce different working-tree line endings for otherwise identical tracked content. Keep actual helper content/behavior assertions intact; do not rewrite runtime providers merely to satisfy checkout-specific bytes.

## Album search metadata

- Album rows expose authoritative track totals as `worksNum` (Flutter album search does not read artist `songCount`). Public search fields verified 2026-11-29: Kuwo `musiccnt`, QQ desktop `song_count`, NetEase `size`.
- Use the shared integer count validator; preserve explicit zero and leave absent/invalid totals unknown. Do not substitute result-page totals, preview lengths, video duration or artist song totals.
- Migu signed album search currently returns `publishDate` but no track count; Bilibili album search aliases video search without a guaranteed multipart count. Avoid per-result detail fanout or invented counts.
- Public V1 and maintained V2 templates are separate sources: update both explicitly, never regenerate live V2 using the draft converter.

## Plugin release numbering

Changed plugin releases follow the user's decimal carry convention: `1.0.9` becomes `1.1.0`, and `1.1.9` becomes `1.2.0`. Keep manifest, catalog, documentation and version assertions synchronized.

## Kuwo artist images

- Artist search `hts_PICPATH` can be a relative size/path such as `120/s4s56/58/291211030.jpg`; normalize it through `artistPicShort2Long` before returning `avatar`. Verified the resulting HTTPS starheads/500 JPEG with a real GET. Keep V1 and V2 exported-search regression coverage.
