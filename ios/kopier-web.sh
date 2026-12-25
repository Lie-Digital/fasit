#!/bin/sh
# Kopierer nettspillet inn i appen. Kjøres av Xcode ved hver bygging.
# Bruk: kopier-web.sh <mappe>
set -eu
ios=$(cd "$(dirname "$0")" && pwd)
rot=$(dirname "$ios")
ut="$1"
rm -rf "$ut"
mkdir -p "$ut"
cp "$rot"/*.js "$rot"/*.css "$rot"/*.webp "$ut/"
cp -R "$rot/bilder" "$ut/bilder"
cp "$ios"/web/* "$ut/"
# Skriftene hentes fra appen, ikke fra nettet, og broen lastes først.
sed -e 's|<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>|<link rel="stylesheet" href="skrift.css"><script src="skall.js"></script>|' "$rot/index.html" > "$ut/index.html"
grep -q 'skall.js' "$ut/index.html" || { echo "error: fant ikke skriftlenken i index.html, så broen ble ikke lagt inn"; exit 1; }
if grep -q 'https\{0,1\}://' "$ut/index.html"; then echo "warning: index.html henter noe fra nettet, og det virker ikke uten dekning"; fi
