# Review

Root cause: public QQ operations.entity sent every entity to getMusicInfo. An artist numeric ID could collide with an unrelated song numeric ID; the resulting song/singer/album artwork replaced the requested artist. Internal QQ already branches artist entities before song lookup.

Fix: preserve explicit artist references in the public V2 entities.get route. No artist lookup endpoint, numeric-ID/MID conversion, internal provider changes, or V1 changes. Existing song/album member endpoints continue receiving the selected singerMID. QQ V2 release1.1.0 and current version tables/assertions synchronized.

Regression first reproduced the incorrect unrelated song, singer and artwork before implementation; after the fix it exercises search -> entities.get -> collections.get -> song and album members while verifying identity, name, avatar and opaque context. Ordinary music lookup still requests track details.

Read-only peer review found no blocking issue. No external Claude invoked. npm test with BAKA_V2_PROBE:685 passed,0 failed,24 skipped of709; includes real QuickJS loading/SDK fixtures. git diff --check passed. No device UI proof claimed. Pre-existing dirty .ccg/spec/plugins/index.md and unrelated untracked artifacts excluded.
