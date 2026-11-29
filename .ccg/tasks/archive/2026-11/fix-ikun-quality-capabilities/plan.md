# Plan

1. Lead: remove only QQ/Kuwo atmos_plus from the ikun source capability configuration and webpage quality lists in functions/source-config.js and index.html. Preserve the shared Atmos 2.0 label and renderer exactly.
2. Release/docs agent: update QQ/Kuwo V1/V2 versions and README quality lists in assigned files.
3. Test agent: add rendered table/declaration regression coverage and update release assertions in assigned tests.
4. Lead: inspect combined diff and run targeted/full tests. Use independent local Codex review; address findings.
5. Record verification, archive this task, commit only owned paths and push the correction. Preserve unrelated untracked files.

## Ownership

- Lead: functions/source-config.js, index.html, .ccg/spec/plugins/index.md if evidence merits a maintenance rule, this task directory.
- Release/docs: plugins/qq.js, plugins/kw.js, plugins/v2/qq.js, plugins/v2/kw.js, README.md, plugins/v2/README.md.
- Tests: tests/ikun-source.test.cjs, tests/ikun-quality-table.test.cjs, tests/v2-distribution.test.cjs, tests/v2-native.test.cjs, tests/v2-packaged.test.cjs, tests/v2-providers.test.cjs.

No developer-owned or pre-existing untracked files may be staged. No broad git add. Do not regenerate V2 templates.
