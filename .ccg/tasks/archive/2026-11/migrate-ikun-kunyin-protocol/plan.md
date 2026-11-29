# Implementation plan and ownership

1. Lead: inspect local Kunyin/HAR and shared source generation; migrate functions/source-config.js, plugin.js, v2-source-handler.js and necessary subscription credential encoding. Preserve other sources and free-plugin URLs.
2. Template worker: manually maintain plugins/{am,wy,qq,kg,kw}.js and their maintained plugins/v2 counterparts; do not use the draft converter. Preserve KG original hashes and separate WY metadata tiers; bump affected versions.
3. Test worker: own tests/; cover both generated protocol families, all platforms/tiers, WY-only conversion, QQ/KW ekey, actual local HTTP capture, Apple contracts, credential fidelity, and unrelated-source regressions.
4. Docs worker: own index.html, README.md, docs/APPLE_MUSIC.md, plugins/v2/README.md. Webpage changes are restricted to quality table data by explicit latest instruction. Restore the ignored AGENTS.md changes rather than committing it.
5. Lead and independent local Codex reviewer: inspect final diff and security/change gates; fix defects and run targeted/full tests. Do not invoke external Claude.
6. Lead: record test/review evidence, feed meaningful conventions back into local spec, archive this task, stage only owned changes, and commit locally.

Final releases: V1 am 0.1.1 / wy 1.2.1 / qq 1.3.5 / kg 1.4.0 / kw 1.2.5; V2 am 1.0.2 / wy 1.0.6 / qq 1.0.5 / kg 1.0.7 / kw 1.0.8.
