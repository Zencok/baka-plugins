# QQ song search

- Keep QQ and QQ-K searches independent. QQ uses legacy 3g XML for music, album, playlist and lyric matching with their own native containers and fields; artist search retains the desktop endpoint. QQ-K retains its configured cloud music search and desktop searches for other types.
- Encode the query as UTF-8 Base64 inside XML and decode only documented Base64 result fields. Read bytes before handling the five-byte prefix and zlib payload. Reject HTTP/business/structure failures explicitly.
- Source pagination uses15-row native pages and authoritative nextpage. Consume local slices before advancing, retain overflow and preserve terminal markers despite estimated totals.
- Batch supplementary QQ details at most100 requested songs per call, require ID and MID matches, retain source order and identity, merge full metadata and qualities, and keep basic results if optional detail lookup fails.
- Official Android anonymous search IDs use local-calendar year-start seconds, UID0/type2 and exact integer arithmetic: seconds *2147483647*10+2. Preserve milliseconds on the cloned year-start time and never generate this large integer through floating-point multiplication. Same-second equality is allowed.

- All maintained QQ RPC requests to musicu.fcg carry zzc. Sign the exact serialized POST body or decoded GET data value; preserve other query bytes and replace any old sign. Signed desktop requests use musics.fcg.

- Catalog list thumbnails and detail originals have separate image policies. On detail lookups, remove R dimensions from returned T001/T002/T011 image URLs without altering the PMID; remove modern songlist imageView2 transforms. Legacy qpic uses verified1000images, never0. Page metadata must not downgrade an original header.

- Emit collection song counts as validated `worksNum`, never `worksNums`. The 3g album container omits counts: preserve supplied totals including zero, deduplicate missing album MIDs from the native 15-row page, and multiplex `AlbumSongList.GetAlbumSongList` operations into one signed RPC with `num:1`. Read validated `totalNum` only after exact returned `albumMid` matching; the one returned song is not the album total. Keep base results and unknown counts when optional supplementation fails.
