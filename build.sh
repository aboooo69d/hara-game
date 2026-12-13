#!/usr/bin/env bash
set -euo pipefail
mkdir -p dist
cat deploy_payload_final/*.b64 | base64 -d > /tmp/hara-responsive-final.zip
unzip -oq /tmp/hara-responsive-final.zip -d dist
cat mobile-layout-overrides.css >> dist/style.css
sed -i 's|href="style.css"|href="style.css?v=mobile-layout-20261213-2"|' dist/index.html
test -s dist/index.html
test -s dist/style.css
test -s dist/script.js
grep -q 'mobile-layout-20261213-2' dist/index.html
grep -q 'Touch-device adaptation' dist/style.css
