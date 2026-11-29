# Public Kuwo musicpay details

V1 1.2.8 and V2 1.1.1 use exact-ID musicpay metadata for getMusicInfo. H5 detail, picture-server and cached-record shortcuts are removed from this operation. The independent lyric fallback is unchanged. Only catalog metadata is retained; zero and empty values are distinguished from missing fields.

Large collections deduplicate IDs and use one batch where possible.765 different real catalog IDs were verified in one actual native request. The public text transport also handled2000 full detail entries. Operational initial budget2000 is not the API maximum; oversize/HTTP413/414/431/native allocation failures split into bounded groups, stopping at64 instead of one query per song.

The measured GET route permits a full URL524297 bytes long and rejects524298 with414, around512KiB of request-line size. With the tested parameters40320 distinct IDs fit;40321 do not. Large distinct probes used mostly metadata-light test IDs, plus two real song sentinels;40318 rows returned and the two absent test IDs are also absent alone. No fixed business ID maximum was established below that transport boundary. ID width and query parameters change the maximum count.

The host additionally limits HTTP responses to16MiB and provider JS heap to128MiB. Complete metadata is much larger than authorization-only rows. Bulk requests adapt to these limits and never claim an unavailable row is an empty valid song. No device playback or channel-output claim is implied by these HTTP/native checks.
