Move frozen V1 templates byte-for-byte to plugins/v1 and consolidate subscription/plugin implementations into root functions. Retain all public routes and serverless V1 aliases. Resolve templates through explicit asset paths for serverless tracing; return an error when deployment assets are missing.

Ownership: root owns runtime handlers, routing/configuration, build helper and design documentation. Test worker owns tests/** reference migration and structural regression checks. No external Claude calls.

Verify exact xinghai.json subscriptions and follow every V1 download, exercise handler relocation and missing assets, run complete suite and local quality/security/change checks. Review template hashes against HEAD before archiving the task.
