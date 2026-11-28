#!/bin/bash
# Bouwt de Mira Infused productiebundel uit de 4 bronbestanden.
# Volgorde is belangrijk: ICPC-tabel vóór de autocomplete die hem gebruikt.
set -euo pipefail
cd "$(dirname "$0")"

OUT="dist/mira-infused-bundle.js"
TMP="$(mktemp).js"

{
  echo '/* Mira Infused — productiebundel (iconen + Woonverband + ICPC-autofill). Auto-geinjecteerd in WebView2. */'
  echo '/* 1) ICPC-tabel (NHG 24 v10) */'
  cat icpc-data.js
  echo '/* 2) menu-iconen */'
  cat mira-iconen.js
  echo '/* 2b) Brieven + gescand-snelkoppeling */'
  cat mira-brieven.js
  echo '/* 3) Evaluatie->ICPC autocomplete */'
  cat mira-episode-icpc.js
  echo '/* 4) Woonverband-menu-item */'
  cat mira-woonverband.js
  echo '/* 4b) ZorgDomein-menu-item (opent Portalen + brug klikt cmdZorgDomein) */'
  cat mira-zorgdomein.js
  echo '/* 5) Tandem-overnemen (SOEP uit de brug) */'
  cat mira-tandem.js
  echo '/* 6) Smart phrases ($buik enz.) */'
  cat mira-smartphrases.js
  echo '/* 7) Instellingenpaneel (window.MiraSettings.open) */'
  cat mira-settings.js
} > "$TMP"

# Syntaxcontrole vóór publicatie
node --check "$TMP"
mv "$TMP" "$OUT"
echo "OK: $OUT ($(wc -c < "$OUT" | tr -d ' ') bytes, $(grep -c '' "$OUT") regels)"
