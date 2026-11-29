# Integration plan

1. Independently extract the reference script's catalog, media, quality and key protocols, and inspect the current V2/native Apple contract.
2. Record the bounded integration design and exact file ownership before writes.
3. Implement the minimum source-specific handler and V2 distribution/template changes, with separate scoped regression tests and documentation updates.
4. Run relevant local suites, the available real QuickJS probe, and an independent local review. Keep service/device evidence distinct.
5. Record findings, archive the task, commit coherent changes and report verified results.

## Design

- Keep shared Linglan V1 plugin mapping unchanged; merge `v2Plugins` only in the V2 selector.
- Explicit `appleSource: 'linglan'` selects the V2-only source adapter.
- Preserve the common Apple package identity and Ikun behavior; apply source-specific handlers before cursor binding.
- Keep catalog token discovery and Apple HTTP requests free of Linglan credentials. Send the card only to the fixed Linglan API origin.
- Resolve master HLS variants to a bounded final media playlist; return the strict native Apple descriptor and direct license template.
- Advertise only reference-backed capabilities and five unchanged quality identifiers. Preserve actual returned quality.
- Website support/quality data follows the selected V1/V2 version without changing established labels or adding prose.

## Ownership

- Lead: task records, functions/source-config.js, functions/v2-plugin.js, index.html, README.md, plugins/v2/README.md, plugins/v2/ATTRIBUTION.md, docs/APPLE_MUSIC.md, .ccg/spec/plugins/index.md, final integration.
- Reference analyst: read-only reference extraction; completed findings in reference-findings.md.
- Contract analyst: read-only V2/native contract extraction; completed findings returned to lead.
- Runtime implementer: functions/linglan-apple-source.js, functions/v2-source-handler.js, plugins/v2/am.js.
- Test implementer: tests/linglan-apple-v2.test.cjs and necessary V2 release/distribution/native/quality-table regression tests; no runtime writes.

## Validation

- Deterministic generated-artifact request, paging, quality, privacy, media and license tests.
- Preserve V1 Linglan exclusion and all existing Ikun behaviors.
- Execute real QuickJS artifact loading and local HTTP fixtures using the existing client probe.
- Run full npm test, syntax checks and git diff --check; locally review source changes independently.
- No live-service, native Temari decryption or device-playback claim without corresponding evidence.

The user subsequently authorized a private test card and connected adb device.
Live service validation uses ephemeral generated artifacts and in-memory responses;
credentials, signed media URLs and templates are not persisted in task records.
Inspect installed provider/backup state before replacing any device provider.

## Official/source boundary clarification

The user confirmed official direct requests belong in the plugin template, including
Apple playlists/charts. Move public Apple catalog/token/search/collections/discovery
and official lyrics into plugins/v2/am.js. Keep Linglan card-authenticated media,
license and lyric fallback requests in source distribution injection. Preserve
validated pagination, redirect restrictions, credential isolation and Ikun behavior.
Repeat focused regression, affected full-suite checks and independent local review
after this movement, then resume reversible device validation with the final artifact.

## V2 search suggestions preparation

The user additionally requested a protocol entry for search suggestions while the
client UI is not yet available. Add the official `search/suggestions` request to
the AM template and advertise `discovery.searchSuggestions` only for Linglan.
Return at most ten ordered terms with standard local pagination, bind cursors to
the query/source/account, and reject changed lists across continuation requests.
Blank input performs no HTTP request; transport and malformed responses remain
errors. Add focused and real QuickJS fixture tests, update the parity inventory,
and review the increment without repeating device playback or changing the client.

## Shared official capabilities clarification

The user clarified that official Apple APIs must be enabled regardless of the AM
source being injected. Initialize common official template capabilities once for
every supported AM source. Source injection supplies only private callbacks and
source quality policy; it must not gate official playlists/charts/suggestions.
Preserve Ikun's existing album/artist search and artist-album members, rich lyric
fallback, three media tiers, media authentication and key endpoint protocol.
Keep Linglan's five media tiers and private endpoints unchanged. Do not add AM
to unsupported source subscriptions or change V1/client UI. Update deterministic
and real QuickJS regression expectations for Ikun and Linglan, run final tests,
review this increment, and revise docs before committing and archiving.

Source priority was subsequently clarified: common official routes fill missing
capabilities and must not replace a source's existing implementation. Preserve
Ikun's entire original search/lyrics and album/artist catalog paths, with no
official preflight. Route its new sheet/chart collections through the official
template while retaining original album/artist dispatch. Linglan retains its
existing official catalog path. Test the actual source/official request split,
not only manifest capabilities.
