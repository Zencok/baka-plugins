# Requirements

- Align ikun V1/V2 declarations and the webpage quality table with Kunyin enabled platform tiers, not legacy metadata fields or a global enum.
- Kunyin PlaybackQualityOptions.kt filters atmos_plus outside WY. The user's latest instruction preserves the existing Atmos 2.0 label for client atmos_plus.
- Keep WY client atmos -> upstream atmos_plus, and client atmos_plus -> upstream atmos. Keep all transport headers, authentication and other platform mappings unchanged.
- QQ and Kuwo advertise 128k, 320k, flac, hires, atmos, master; no atmos_plus. WY keeps seven tiers, KG five, Apple three.
- Webpage changes only correct the ikun QQ/Kuwo quality lists. Keep QUALITY_INFO and renderQualityGrid unchanged; WY retains its Atmos 2.0 tag. Other sources and free-plugin behavior remain unchanged.
- Update QQ/Kuwo V1/V2 release versions and matching docs/tests. Do not copy private HAR cards or media URLs.
- Validate generated V1/V2 lists, rendered labels, protocol regressions and full local suite. No external Claude calls.
