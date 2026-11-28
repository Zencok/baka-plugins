# Requirements and evidence

Restore album search track totals and retain available release dates in public plugins only. Flutter and internal LyraMesh files are outside scope.

Live HTTP on 2026-11-29 with query 周杰伦:
- Kuwo HTTPS search.kuwo.cn/r.s album search returned musiccnt="1", pub="2025-06-06" for 即兴曲.
- QQ musicu.fcg DoSearchForQQMusicDesktop album results returned song_count=13, publicTime="2026-03-25" for 太阳之子, and song_count=12 for 十一月的萧邦.
- NetEase api/search/get album results returned size=13, publishTime=1019750400000 for Partners 拍档. Its existing encrypted search uses the same album mapper; the live probe used the unencrypted metadata endpoint.
- Migu actual signed searchAlbumV3 succeeded with code 000000; returned id/name/singer/publishDate/imgItems and no track-count field. Preserve unknown; no per-row detail requests.
- Bilibili public album search aliases video search. Existing pubdate/created mapping remains. No guaranteed multipart total is available from that search contract, so counts remain unknown.

Consumer read-only inspection: MusicEntity.trackCount reads worksNum; album searchSubtitle reads date. KG already emits worksNum/songcount and publish_time; unchanged.
