#!/usr/bin/env bash
# Stage the standalone game build as the Devvit post client and bundle the Devvit server. UNVERIFIED on Devvit: asset paths, MIME types and bundle limits still need auditing.
set -euo pipefail
cd "$(dirname "$0")/.."
SKIP_CLIPS=1 ./build.sh
rm -rf reddit/client && mkdir -p reddit/client
cp -r dist/. reddit/client/
rm -rf reddit/client/clips reddit/client/cutscenes     # no campaign cinematics or how-to clips for daily entry (spec section 09)
sed -i 's#</head>#<script>window.__GS_PLATFORM="reddit"</script></head>#' reddit/client/index.html
node tools/externalize_scripts.mjs reddit/client/index.html   # Devvit CSP is script-src 'self': no inline scripts
rm -f reddit/client/bundle.js   # duplicate of inline bundle
(cd reddit && { [ -d node_modules ] || npm install --no-audit --no-fund; } && npm run build:server)   # server bundle -> reddit/dist/server/index.cjs (devvit.json server.entry)
echo "staged reddit/client ($(du -sh reddit/client | cut -f1))"
