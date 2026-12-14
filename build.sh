#!/usr/bin/env bash
set -euo pipefail
mkdir -p /tmp/hara-release
cat release_payload/*.b64 | base64 -d > /tmp/hara-release/hara-dist-only.zip
unzip -oq /tmp/hara-release/hara-dist-only.zip -d .
test -s dist/index.html
test -s dist/style.css
test -s dist/responsive.css
test -s dist/script.js
grep -q 'href="responsive.css"' dist/index.html
