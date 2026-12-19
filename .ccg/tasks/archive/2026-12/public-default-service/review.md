# Public account service review

The V2 account server now defaults to mc.vsaa.cn and accepts qz.xisb.cn, with previous hosts still selectable. The existing normalization accepts a bare hostname or an HTTPS address with or without a trailing slash. The same origin is used for daily recommendations, personal playlist account requests and connection links. V1 and playback routing are untouched.

Before implementation the five V2 defaults failed the extended assertions. The added host also failed independently before being registered. After the changes the complete Node suite with native inspection passed 767 tests with 24 optional checks skipped and zero failures. An offline check covered 650 combinations across 25 generated packages, including all four origins, the default, both handlers and both empty and synthetic account settings. No live account requests were exercised.

Reviewed the version and website changes, test expectations, exact staged file list and whitespace checks. No new parsing or API conventions were needed.
