# Local review and verification

QQ-K playlist search now uses validated canonical worksNum instead of worksNums, retaining zero and rejecting invalid totals. QQ 3g album search still uses its original matching and continuation; only absent counts are supplemented through the existing signed AlbumSongList.GetAlbumSongList endpoint. A native 15-row page is deduplicated and multiplexed into one HTTP request. Each operation requests one track and reads explicit totalNum after exact albumMid validation. Existing source counts, order and identity survive; partial/business/transport failures leave unknown counts without hiding albums. No count is inferred from the returned track list.

Regression cases cover zero, invalid/missing counts, duplicate MIDs, mismatched MID replies, per-operation errors, transport failure, exported SDK mapping and signed batch routing. Existing QQ-K cloud song search and nonmusic matching routes stay unchanged. README and the distribution page only update their current versions (QQ1.1.4,QQ-K1.0.3); historical records and V1 remain untouched. Local review and scoped whitespace checks found no outstanding issue. No external Claude review ran under the machine override.

Actual upstream/native QuickJS verification: QQ album, QQ-K playlist, QQ playlist and QQ-K album each returned15items, all with valid nonnegative song totals. The album page batch independently returned15correct MID-keyed totals,13/12/10for the first three albums. Evidence stays in local ignored diagnostic storage, with no credentials in committed files. No publication or device validation claimed.

Final native-enabled suite:754tests,730passed,24optional skips,0failures. Targeted exported-provider/search regression:35passed,0skips,0failures.
