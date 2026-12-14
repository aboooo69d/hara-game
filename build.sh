#!/usr/bin/env bash
set -euo pipefail

mkdir -p dist
cp index.html style.css responsive.css script.js dist/

for file in index.html style.css responsive.css script.js; do
  test -s "dist/$file"
done

grep -q 'href="responsive.css"' dist/index.html

