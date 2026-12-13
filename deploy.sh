#!/usr/bin/env sh
# Publishing now belongs to the separate Cloudflare package.
printf '%s\n' "This script no longer replaces docs/. Run npm run build for a local preview; the Cloudflare deployment uses the checked-in docs/." >&2
exit 1
