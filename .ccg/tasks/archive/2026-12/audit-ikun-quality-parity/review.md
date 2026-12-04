# Review

Scope: public ikun maintained V2 only. Reference analysis confirmed WY Dolby/Vivid and QQ Dolby were missing in capability lists. WY db/vi metadata was inconsistent across list, detail and batch paths. QQ Dolby now requires a positive finite numeric/string size. KG/Kuwo/Apple remote tiers already match; client HSR/viper_master is not a new server tier.

Reference: PlaybackQualityOptions.kt, NeteaseMusicItem.kt, QQMusicItem.kt, MusicUrlHelper.kt and HsrPolicy.kt in the user-specified local reference. Preserve client WY atmos/atmos_plus names and existing bidirectional wire conversion. V1 mappings/templates/versions remain frozen via v2Plugins overlay. Other source declarations remain unchanged. WY/QQ V2 releases are1.0.9.

Read-only independent analysis and final review completed without blockers; no external Claude was invoked. Public README and page updated in place with current capabilities, version switching and decoding requirements; no research history added.

Validation: npm test with BAKA_V2_PROBE enabled passed683, failed0, skipped24 (707 total). Includes actual native QuickJS inspection/loading, HTTP SDK fixture checks, declared-tier request capture, exported media-handler Dolby/Vivid passthrough, typed metadata availability, V1 preservation, source isolation and rendered quality-table checks. No real account authorization, remote media playback or device decoder proof claimed. git diff --check passed. Pre-existing dirty .ccg/spec/plugins/index.md and unrelated untracked artifacts excluded.