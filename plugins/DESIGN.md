# Independent public provider design

V2 is the primary distribution under `plugins/`, using stable `cc.baka.*`
identities, source protocols and named handlers. V1 remains the frozen public
upstream baseline under `plugins/v1/`. The client permits these public V2 providers to
bind compatible external LX resolvers.

The development compiler statically ports business functions, retaining public
QQ uniform playlist requests, Kugou command/gcid imports, Kuwo lyric/key handling,
NetEase cryptography, Migu binary decoding, Bilibili DASH and Apple native license
envelopes. Generated HTTP adapters default to text with opportunistic JSON parsing
so HTML/text endpoints remain usable with the strict SDK. Explicit JSON requests
retain strict parsing. No runtime V1 module or npm shim is shipped.

The source-handler generator shares trusted public source wire algorithms at
server generation time, then emits direct SDK calls. Subscription metadata comes
from the current templates, preserving author information. Provider updates keep
their package ID and canonical `/v2/plugins/` update route; source/key selectors
never change ownership. Subscription and update links use HTTPS for public hosts.
V2 subscriptions use `/api/v2/subscription.json`, with `/api/v2/subscription`
as an extensionless alias. The original `/api/subscription.json` and `/plugins/`
routes remain V1-compatible; `/v1/` routes are aliases. These public routes are
independent of the template directories: V2 stays in `plugins/`, V1 in `plugins/v1/`.

Page boundaries respect the current request limit. Complete import snapshots
remain provider-local and bounded, with opaque reference tokens. Native imports
enumerate that exact snapshot; they never reinterpret imported command IDs through
ordinary browsing endpoints. Ordinary upstream page refetches can still observe
remote changes; no provider claims a server revision where the upstream has none.

Netlify explicitly rewrites generated plugin endpoints and
packages runtime-read generator/templates using zisi. Personalized responses use
private/no-store/no-transform. All manifests retain author and injected update
URLs. Cursor scopes include query/entity/source/account revisions; upstream
failures reject rather than producing empty success. Ordinary Apple albums,
NetEase charts and Kugou global collections fetch bounded pages. Complete
explicit imports remain separate. The V1 migration tool writes only
to an explicitly selected draft directory, protecting maintained V2 fixes.

Kuwo catalog requests use HTTPS for search, album metadata and artist songs/albums.
Transport changes preserve query parameters, typed IDs and cursor behavior.

The tag-only paging adapter preserves the
public V1 category group/member order, typed IDs and all filter fields. Pins are
returned separately on the first page, preserving their independent V1 order and
pins absent from categories. Moving matching pins to the beginning of the flat
category list would corrupt category order. Chart/hot-search behavior is unchanged.
The maintained providers and migration draft helper share this adapter.
Regression checks cover strict SDK response parsing, bounded cursors, import
snapshot ownership, source wire packets, secure distribution, author metadata,
category order and native HTTP/QuickJS imports.
