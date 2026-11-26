#!/usr/bin/env bash
# Verify the deployed GitHub Pages site is set up to stay out of search. Usage: ./check-noindex.sh https://<site>
# GitHub Pages can't send X-Robots-Tag headers, so PDFs/audio/images rely on the page's nofollow
# and on nobody linking them publicly; those lines are reported as "note", not failures.
set -u
base="${1:?usage: $0 https://<site>}"; base="${base%/}"; fail=0
curl -s "$base/" | grep -qi 'name="robots" content="noindex' && echo "ok    meta robots noindex on page" || { echo "FAIL  meta robots missing"; fail=1; }
origin=$(echo "$base" | sed -E 's#^(https?://[^/]+).*#\1#')
if curl -s "$origin/robots.txt" | grep -q 'GPTBot'; then echo "ok    robots.txt at domain root"
else echo "FAIL  robots.txt not at $origin/robots.txt (project sites can't use it; use a <user>.github.io repo or custom domain)"; fail=1; fi
for path in /files/wells-criteria.pdf /files/podcast/ep1.m4a; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$base$path"); echo "note  $path served ($code), no noindex header possible on GitHub Pages"
done
exit $fail
