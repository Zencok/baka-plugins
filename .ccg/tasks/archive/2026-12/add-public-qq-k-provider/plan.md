# Plan
1. Read reference QqcProvider and QQ MusicUrlHelper; verify authenticated session helper compatibility through local fixtures.
2. Worker owns new plugins/qq-k.js + tests/qq-k-provider.test.cjs: cloned QQ functionality, cloud music search, batch metadata and ordered fallback, retained artist/collection/comment/media correctness.
3. Root owns source overlays, V2 platform/routing/injection/subscription wiring, webpage/README, related existing distribution/version/count tests and task documents.
4. Review generated provider with real native QuickJS, run targeted then full Node suite. Read-only peer review, address issues, explicitly stage coherent changes and archive+commit. No Claude or publication absent request.
