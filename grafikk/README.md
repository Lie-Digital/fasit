# Grafikken i «Retten med lys» (utseende 12)

Bildene i `bilder/` (salen, klubba, vekta, teppet, knappene og rammene) er tegnet i 3D med Python og Blender. Ingenting her trengs for å kjøre spillet.

```sh
pip install bpy==5.2.6 fonttools pillow numpy
python3 grafikk/game.py 1.5 20 sal        # lager grafikk/ut/sal.png
python3 grafikk/pakk.py bilder sal        # gjør den om til bilder/sal.webp
```

- `game.py` har alle scenene og delene. Kjør den uten argumenter for å se navnene. Første tall er størrelse, andre er kvalitet.
- `lib.py` og `scene.py` har materialer, lys og byggeklosser.
- `pakk.py` klipper, krymper og legger bildene på plass. Deler som strekkes i CSS med `border-image` havner i `bilder/flate/`.
- `ting.py` har rekvisittene i `bilder/i/` og de 21 bildespørsmålene som er 3D (`bilder/q/96` til `116`). `python3 grafikk/ting.py 1 26 alt` lager alle.
- `lys` og `av` er rammen med pærer, tent og slukket. `pakk.py` klipper dem til ni ruter med én pære per side, og CSS gjentar pæra (`border-image-repeat: round`), så rammen passer i alle størrelser. Tallet 110 i `rett.css` er bredden på hjørnet i bildet.
- Pærer betyr «se her»: spørsmålet, spilleren det gjelder, klubbeskiva, riktig svar og benken. Ikke på vanlige knapper, lister eller i Innstillinger.
- Logoen er `bilder/logo.svg`. Dommen som lagres som bilde, tegner sin egen i `bilde()` i `app.js`.
- `VEKT_Y` i `app.js` må følge tallene `game.py` skriver ut for `vekt0` til `vekt6`, ellers står poengene feil på skålene.
- Tekst skal aldri inn i bildene. Tallene på målestrekene og myntene er unntakene.

Skriftene i `f/` er åpne (SIL OFL), se lisensfilene.
