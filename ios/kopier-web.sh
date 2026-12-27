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
# Skriftene hentes fra appen, ikke fra nettet, og broen lastes først. De andre språkene, som en.html og mappa en/, lages av sprak/bygg.js.
sider=index.html
for s in "$rot"/sprak/*/; do
  s=$(basename "$s")
  [ -f "$rot/$s.html" ] || continue # sprak/felles er ikke et språk
  cp -R "$rot/$s" "$ut/$s"
  sider="$sider $s.html"
done
for side in $sider; do
  sed -e 's|<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>|<link rel="stylesheet" href="skrift.css"><script src="skall.js"></script>|' "$rot/$side" > "$ut/$side"
  grep -q 'skall.js' "$ut/$side" || { echo "error: fant ikke skriftlenken i $side, så broen ble ikke lagt inn"; exit 1; }
  if grep -q 'https\{0,1\}://' "$ut/$side"; then echo "warning: $side henter noe fra nettet, og det virker ikke uten dekning"; fi
done
