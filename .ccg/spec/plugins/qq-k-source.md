# QQ source variants

- QQ音乐[K] is a distinct V2 provider. Keep its package and cursor identity separate while retaining native QQ song IDs and MIDs for catalog and media requests.
- Cloud music search sends only keyword, one-based page and limit. Match optional official details by requested numeric song ID, batch at most100 IDs, preserve source order and keep standard-quality placeholders when details fail. Missing total does not imply another page.
- Share one lazy native session across explicit cloud search and media requests. Validate operation/platform and reconstruct the search body; unrelated API helpers can add source/authentication fields and are not interchangeable.
- Source-specific variants belong in V2 overlays and both distribution adapters. Preserve V1 and unrelated sources, and verify webpage visibility, update URLs and declared qualities against generated packages.
- When a generated adapter adds an export, synchronize guarded binding adapters and verify both deployment generators produce identical maintained source boundaries. Keep authoring/build inputs outside distributed artifacts.
