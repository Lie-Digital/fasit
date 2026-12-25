# Grafikken i «Retten, bygd på nytt»

Bildene i `bilder/` (salen, klubba, vekta, teppet, knappene og rammene) er tegnet i 3D med Python og Blender. Ingenting her trengs for å kjøre spillet.

```sh
pip install bpy==5.2.6 fonttools pillow numpy
python3 grafikk/game.py 1.5 20 sal        # lager grafikk/ut/sal.png
python3 grafikk/pakk.py bilder sal        # gjør den om til bilder/sal.webp
```

- `game.py` har alle scenene og delene. Kjør den uten argumenter for å se navnene. Første tall er størrelse, andre er kvalitet.
- `lib.py` og `scene.py` har materialer, lys og byggeklosser.
- `pakk.py` klipper, krymper og legger bildene på plass. Deler som strekkes i CSS med `border-image` havner i `bilder/flate/`.
- `rekvisitter.py` ble brukt én gang, for å gjøre det lakserøde i `bilder/i/` om til rettens røde.
- `VEKT_Y` i `app.js` må følge tallene `game.py` skriver ut for `vekt0` til `vekt6`, ellers står poengene feil på skålene.
- Tekst skal aldri inn i bildene. Unntaket er ringen rundt klubbeskiva (`segl`).

Skriftene i `f/` er åpne (SIL OFL), se lisensfilene.
