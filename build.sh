#!/usr/bin/env bash
set -euo pipefail
mkdir -p dist
cat deploy_payload_final/*.b64 | base64 -d > /tmp/hara-responsive-final.zip
unzip -oq /tmp/hara-responsive-final.zip -d dist
cat mobile-dialog-fix.css >> dist/style.css
test -s dist/index.html
test -s dist/style.css
test -s dist/script.js
