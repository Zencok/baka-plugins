# QQ song search

- Keep QQ and QQ-K music searches independent. QQ uses legacy 3g XML, while QQ-K retains its configured cloud request. Album, playlist and lyric matching use the same 3g transport with their own native containers and fields; artist search retains the desktop endpoint.
- Encode the query as UTF-8 Base64 inside XML and decode only documented Base64 result fields. Read bytes before handling the five-byte prefix and zlib payload. Reject HTTP/business/structure failures explicitly.
- Source pagination uses15-row native pages and authoritative nextpage. Consume local slices before advancing, retain overflow and preserve terminal markers despite estimated totals.
- Batch supplementary QQ details at most100 requested songs per call, require ID and MID matches, retain source order and identity, merge full metadata and qualities, and keep basic results if optional detail lookup fails.
- Official Android anonymous search IDs use local-calendar year-start seconds, UID0/type2 and exact integer arithmetic: seconds *2147483647*10+2. Preserve milliseconds on the cloned year-start time and never generate this large integer through floating-point multiplication. Same-second equality is allowed.

- All maintained QQ RPC requests to musicu.fcg carry zzc. Sign the exact serialized POST body or decoded GET data value; preserve other query bytes and replace any old sign. Signed desktop requests use musics.fcg.

- Catalog list thumbnails and detail originals have separate image policies. On detail lookups, remove R dimensions from returned T001/T002/T011 image URLs without altering the PMID; remove modern songlist imageView2 transforms. Legacy qpic uses verified1000images, never0. Page metadata must not downgrade an original header.
