# QQ song search

- Keep QQ and QQ-K music searches independent. QQ uses legacy3g XML, while QQ-K retains its configured cloud request. Other QQ search kinds retain their existing contracts.
- Encode the query as UTF-8 Base64 inside XML and decode only documented Base64 result fields. Read bytes before handling the five-byte prefix and zlib payload. Reject HTTP/business/structure failures explicitly.
- Source pagination uses15-row native pages and authoritative nextpage. Consume local slices before advancing, retain overflow and preserve terminal markers despite estimated totals.
- Batch supplementary QQ details at most100 requested songs per call, require ID and MID matches, retain source order and identity, merge full metadata and qualities, and keep basic results if optional detail lookup fails.
- Official Android anonymous search IDs use local-calendar year-start seconds, UID0/type2 and exact integer arithmetic: seconds *2147483647*10+2. Preserve milliseconds on the cloned year-start time and never generate this large integer through floating-point multiplication. Same-second equality is allowed.
