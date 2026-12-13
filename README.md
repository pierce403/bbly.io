# BBLY.IO

## Local preview

Use Node.js 22.12+ and npm. Install with `npm ci`, run tests with `npm test`,
and start the preview with `npm start`. `npm run build` writes to `build/`;
`npm run preview` serves that build.

This development build uses Vite and React instead of Create React App. It can
create, filter, and vote on posts locally and can read the previous bubbleList
browser storage. It does not connect to other browsers or send posts and votes
to a network. The old js-IPFS pubsub adapter depended on an obsolete WebSocket
star discovery service and is not included in the new toolchain. A future
networked release needs a maintained transport, browser-reachable discovery or
relays, and two-browser interoperability tests.

## Public hosting

Cloudflare native Git continues to publish the existing checked-in `docs/`
tree from the isolated `/cloudflare` package on `master`. This upgrade does
not regenerate those assets, change the deploy settings, or remove the old
published artifact. Do not copy the local preview over `docs/` as a substitute
for restoring peer sync. `deploy.sh` deliberately refuses to replace it.

The Cloudflare check is `cd cloudflare && npm ci && npm run check:deploy`; the
local Vite build does not deploy. Git history retains the old CRA source and
tooling for recovery.
