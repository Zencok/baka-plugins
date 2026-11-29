# Requirements

- Adapt linglan Apple Music using D:/Downloads/聆澜-AppleMusic-0.1.1.js as read-only business reference, D:/Github/Music/baka-plugin-dev as V2 authoring authority, and D:/Github/Music/BakaMusicFlutter as native client contract evidence.
- Reference file SHA-256: 396352b3d64ac30b0fac83fb44c224727c48f367042118519ffc29688500cb6d. Embedded Ceru manifest is version 0.2.0 despite the filename 0.1.1.
- Deliver Baka V2 source in the existing provider/distribution architecture; do not ship Ceru runtime/assets or introduce a new legacy executor.
- Preserve existing platform identity, complete metadata, author notices and unrelated sources. Keep webpage naming and explanations unchanged, only update source/plugin/quality data as required.
- Inspect actual response, media and key-template protocols before implementing. Do not assume standard Linglan query endpoints implement Apple catalog or Apple key exchange.
- The developer and Flutter repositories are read-only references unless a demonstrated compatibility blocker requires a minimal change.
- Use synthetic credentials for deterministic tests; never copy private keys or reference credentials to source, logs or Git.
- Distinguish structure/offline tests, real QuickJS, native HTTP, service validation and device playback. Do not claim unperformed live validation.
- No external Claude calls. Preserve pre-existing untracked workspace files and stage only task-owned paths.
- User clarification: official Apple direct APIs, including playlists/charts, belong in the AM plugin template. Only non-official Linglan source behavior is injected during distribution. Preserve Ikun behavior and V1 isolation.
- Prepare Linglan search suggestions through the V2 `discovery.searchSuggestions` capability, using the original official endpoint in the AM template and the standard paged result. The client UI does not support it yet and must remain unchanged.
- Latest clarification supersedes source-gated official capabilities: enable all official Apple template capabilities for every injected AM source, including Ikun. Keep each source's private media/key/lyric-fallback protocol and existing Ikun album/artist functionality; do not add AM distribution to sources without Apple playback support.
- Final priority clarification: source-provided search, lyrics and other existing catalog capabilities take precedence over official implementations. Ikun keeps all its original search kinds, rich lyrics, album/artist metadata and members on its own endpoints, without an official preflight. Share official playlists/charts/suggestions and their sheet/chart members to fill missing capabilities.
