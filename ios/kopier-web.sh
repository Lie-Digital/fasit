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
cp -R "$rot/en" "$ut/en"
# Skriftene hentes fra appen, ikke fra nettet, og broen lastes først. en.html er den engelske utgaven.
for side in index.html en.html; do
  sed -e 's|<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>|<link rel="stylesheet" href="skrift.css"><script src="skall.js"></script>|' "$rot/$side" > "$ut/$side"
  grep -q 'skall.js' "$ut/$side" || { echo "error: fant ikke skriftlenken i $side, så broen ble ikke lagt inn"; exit 1; }
  if grep -q 'https\{0,1\}://' "$ut/$side"; then echo "warning: $side henter noe fra nettet, og det virker ikke uten dekning"; fi
done
