# Final requirements

- Migrate both V1 and V2 ikun media resolution to POST https://c.wwwweb.top/app/getUrl, with JSON fields in this order: platform, musicId, quality, authst. Preserve source=ikun and subscription URLs.
- Match the supplied HAR and local Kunyin source: Content-Type application/json, User-Agent okhttp/5.5.1, Accept-Encoding gzip. Suppress Axios default Accept. Do not send media X-API-Key, Origin, or Referer. Host and Content-Length are transport-generated; never copy captured credentials or framing lengths.
- Map wy to wyy, tx/qq to qq, kg to kugou, kw to kuwo, am to apple. QQ uses songmid, KG uses the original lowercase hash, KW strips MUSIC_.
- Final user correction: ONLY NetEase (wy/wyy) swaps client atmos -> upstream atmos_plus and client atmos_plus -> upstream atmos; inverse-map response quality. All other platforms pass quality identifiers through unchanged.
- Keep client metadata je/jyeffect -> atmos, sk/sks.it=c51/sky -> atmos_plus for WY, so the WY-only wire conversion selects the matching native upstream tier.
- Only QQ and Kuwo retain a nonempty string ekey. Empty/null ekey and ekey on WY/KG/AM are omitted.
- Explicit client qualities: WY/QQ/KW 128k,320k,flac,hires,atmos,atmos_plus,master; KG 128k,320k,flac,hires,master; AM 320k,flac,hires. Remove the separate flac24bit tier from ikun.
- Apple catalog, lyrics, and key-template calls retain their existing /music/* authentication and native apple-hls descriptor.
- The webpage may change ONLY its ikun quality table data; do not change labels, explanations, placeholders, or version displays. Keep other-source and free-plugin URL behavior.
- Read local Kunyin/HAR as evidence without copying secrets into repository or logs. Use fictitious fixtures only. External Claude is forbidden. Review and test locally, archive this task, and make a scoped local commit; no push.
