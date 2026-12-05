#!/usr/bin/env bash
# Stage the standalone game build as the Devvit post client. UNVERIFIED on Devvit: asset paths, MIME types and bundle limits still need auditing.
set -euo pipefail
cd "$(dirname "$0")/.."
SKIP_CLIPS=1 ./build.sh
rm -rf reddit/client && mkdir -p reddit/client
cp -r dist/. reddit/client/
rm -rf reddit/client/clips reddit/client/cutscenes     # no campaign cinematics or how-to clips for daily entry (spec section 09)
sed -i 's#</head>#<script>window.__GS_PLATFORM="reddit"</script></head>#' reddit/client/index.html
echo "staged reddit/client ($(du -sh reddit/client | cut -f1))"
