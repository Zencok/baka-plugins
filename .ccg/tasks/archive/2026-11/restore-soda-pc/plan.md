1. Provider worker owns plugins/v2/soda.js and tests/soda-pc.test.cjs. Copy maintained template; replace identity, add distribution injection, retain only PC playback, implement key/session overrides and fixture tests.
2. Lead owns V2 distribution/subscription integration, website/README and distribution tests. Add a V2-only independent provider without changing V1 source mappings.
3. Run targeted and full Node checks, local diff review and security scanner; fix issues. Archive task and create coherent Git commit. No external Claude calls.
