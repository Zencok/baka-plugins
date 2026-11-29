# V2/native contract findings

Read-only analysis completed against baka-plugin-dev `c3024d26b062faa907b8efa669e2c8f6b987e453`
and BakaMusicFlutter `23aa99601586098f3f554d4bf901570c7628f755`.

- Native `baka-proxy/src/apple/mod.rs` strictly accepts `appleMusic` fields version,
  playlistUrl, adamId, keyEndpoint, optional codec/audioGroup. Do not add source or headers.
- Native `apple/playlist.rs` requires final byte-range VOD SAMPLE-AES media HLS;
  master selection belongs in the provider. Descriptor codec/quality do not select variants.
- Playback `baka-ffi/src/apple_playback.rs` and download `download_source.rs` both call
  `media.license` with `{payload:{adamId,uri,keyEndpoint}}`. The older developer
  source-map warning about missing payload wrapping is stale.
- Return the direct `{ctx,state,rdx,rcx,rax,r9,rbp}` object. Native validates decoded
  ctx 32–64 KiB, state 8–32 KiB and hexadecimal registers. Short mock strings only
  validate JS request transport, not native decryption.
- Native Apple HTTP does not currently apply descriptor playback headers. Keep the
  API card out of catalog/CDN requests and out of the descriptor entirely.
- V1 distribution shares base source config. Add Apple through a V2-only overlay
  so V1 continues rejecting Linglan AM.
- Existing native probe at
  `D:/Github/Music/BakaMusicFlutter/rust/target/debug/examples/v2_probe.exe` was
  launched successfully and returned its expected CLI usage. No rebuild is required.
- Probe CLI: `v2_probe SOURCE [CAPABILITY REQUEST_JSON_FILE]`; optional env
  BAKA_PROVIDER_SETTINGS_FILE, BAKA_PROVIDER_STORAGE, BAKA_PROVIDER_RESULT_FILE.

No client/developer source edits, live account requests, Claude calls or real
media/decryption validation were performed during contract analysis.
