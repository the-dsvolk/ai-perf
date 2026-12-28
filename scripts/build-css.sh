#!/bin/sh
# Rebuild assets/tw.css (static Tailwind) from all pages. Needs Node (npx).
set -e
cd "$(dirname "$0")/.."
npx --yes tailwindcss@3.4.19 -c tailwind.config.js -i assets/tw-input.css -o assets/tw.css --minify
