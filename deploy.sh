#!/usr/bin/env bash
# Build the static bundle and publish it to Cloudflare.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist
cp index.html hardware.html dist/
cp -r assets dist/
cp -r templates dist/
npx --yes wrangler@latest deploy
