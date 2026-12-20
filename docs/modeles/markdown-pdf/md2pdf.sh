#!/usr/bin/env bash
# Convert a Markdown file to a branded PDF (pandoc + headless Chrome/Chromium).
# Usage: ./md2pdf.sh document.md [output.pdf]
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: $0 document.md [output.pdf]" >&2
  exit 1
fi

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
input="$1"
output="${2:-${input%.*}.pdf}"
srcdir="$(cd "$(dirname "$input")" && pwd)"

command -v pandoc >/dev/null || { echo "pandoc is required: https://pandoc.org/installing.html" >&2; exit 1; }

chrome="${CHROME:-}"
if [ -z "$chrome" ]; then
  for c in google-chrome google-chrome-stable chromium chromium-browser microsoft-edge \
           "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
           /opt/pw-browsers/chromium-*/chrome-linux64/chrome; do
    if command -v "$c" >/dev/null 2>&1 || [ -x "$c" ]; then chrome="$c"; break; fi
  done
fi
[ -n "$chrome" ] || { echo "Chrome/Chromium not found: set CHROME=/path/to/chrome" >&2; exit 1; }

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
html="$tmp/document.html"

pandoc "$input" \
  --from markdown+pipe_tables+grid_tables+fenced_divs+footnotes+smart \
  --to html5 --standalone --embed-resources \
  --template "$here/template.html" \
  --css "$here/style.css" \
  --resource-path "$srcdir:$here" \
  --toc --toc-depth 2 \
  --metadata lang=fr \
  --output "$html"

"$chrome" --headless --disable-gpu --no-sandbox --no-pdf-header-footer \
  --run-all-compositor-stages-before-draw --virtual-time-budget=5000 \
  --print-to-pdf="$output" "file://$html" 2>/dev/null

echo "PDF: $output"
