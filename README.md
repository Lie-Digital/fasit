# Fasit – handover

Norsk quiz- og selskapsspill med rettssal som tema. Mobil først, pluss TV-modus. Laget for Emilian, første store bruk er 3. juledag 2026.

- **Spillet:** https://claude.ai/artifact/PAD1PiJz3UYi6Lsc79tire (privat, må deles før andre kan bli med)
- **Kode:** ren HTML, CSS og JavaScript. Ingen rammeverk, ingen byggesteg.

## Kjøre lokalt
Pakk ut zip-filen, gå inn i mappa og kjør `python3 -m http.server 8123`. Åpne `http://localhost:8123`.
Spill på én telefon virker fullt ut lokalt. Rom mellom flere enheter og lagring på konto trenger Claude sine tjenester (`claude.use('room')`, `'db'`, `'user'`). Skal spillet ligge på et eget nettsted, må de to byttes ut, for eksempel med Supabase eller Firebase.

## iPhone og iPad
Appen ligger i `ios/` og bruker de samme filene som nettspillet. Se `ios/README.md`.

## Andre språk
Spillet finnes på tolv språk i tillegg til norsk: engelsk (`en`), svensk (`sv`), dansk (`da`), finsk (`fi`), nederlandsk (`nl`), tysk (`de`), fransk (`fr`), spansk (`es`), italiensk (`it`), polsk (`pl`), gresk (`el`) og tyrkisk (`tr`). `<kode>.html` og mappa `<kode>/` lages av `sprak/bygg.js`, så ikke rediger dem for hånd.
- `sprak/<kode>/tekst.json`: knapper, regler og beskjeder, norsk til språket. `{0}` er noe spillet setter inn, `{0:én:flere}` velger bøyning etter tallet (polsk har tre: `{0:én:få:mange}`)
- `sprak/<kode>/innhold.txt`: spørsmål og kort, skrevet for dem som snakker språket, ikke oversatt fra de norske. Skriptet stopper og sier hvor det er feil
- `sprak/<kode>/oppsett.js`: tallformat, navn på bildene og setninger koden setter sammen
- `sprak/<kode>/skrift/`: egne skrifter, bare for gresk
- `sprak/felles/`: det som er likt for alle, som land, hovedsteder, valuta, filmer og ord. Tekstfilene har én kolonne per språk. Land- og språknavn kommer fra `Intl.DisplayNames`
- Engelsk er eldre og har spørsmålene i `sprak/en/innhold/` i stedet for `innhold.txt`

Har du endret `app.js` eller en annen fil i spillet, må alle språkene bygges på nytt:

    npm install --no-save typescript
    for k in en sv da fi nl de fr es it pl el tr; do node sprak/bygg.js $k; done

Skriptet sier fra om norsk tekst som mangler oversettelse. Nye norske spørsmål trenger ingen oversettelse.

I iOS-appen byttes språket i Innstillinger. Første gang velger appen telefonens språk hvis spillet finnes på det, ellers engelsk. Står telefonen på engelsk i Norge, blir det norsk. Tekstene appen viser selv ligger i `ios/web/tekster.json` og `ios/Fasit/<kode>.lproj`. På nettet åpnes for eksempel `sv.html` direkte. Hvert språk har egne valg, spill og brukte spørsmål. Sletter noen bilder av spillerne, blir de borte fra alle språkene.

**Ingen med språkene som morsmål har lest spørsmålene, kortene eller menyene ennå, heller ikke på engelsk.**

## Regler Emilian har satt
- Lett å forstå. Rød tråd. Det samme skal ikke vises flere steder.
- Luksuriøs og realistisk rettssal. TV-en skal være et show (Kahoot møter That's You), ikke PowerPoint.
- På én telefon spiller alle. Trykk på profilen din, så på svaret, så «Vis svaret». Poeng gis automatisk.
- Fasit skal aldri vises når man blar i eller lager quizer.
- Rundene mellom spørsmålene heter **spesialrunder**. Velg svar, sant/usant, tall, skriv og klubba er bare svarmåter, ikke spesialrunder
- Spesialrundene bryter opp quizen ujevnt: Litt, Passe eller Mye.
- Ingen logojobbing. Ikke bilder av kjente personer.
- Spørsmålene skal være varierte og morsomme, ikke bare «hvilket land»-maler.
- Når noen velger 15 spørsmål i et tema, skal de få 15 nye neste gang.
- Vanskelighetsgraden skal passe runden. Sabotør trenger litt vanskeligere spørsmål.

## Filene
| Fil | Innhold |
|---|---|
| `index.html` | Laster filene. Rekkefølgen er viktig: alle spørsmålsfiler må ligge før `bank.js` |
| `app.js` | Alt av skjermer, regler, rom og TV |
| `stil.css` | Plassering og grunnstil |
| `rett.css` | Utseendet «Retten, bygd på nytt»: farger, treverk, messing, skilt. Lastes etter `stil.css` og vinner over den |
| `grafikk/` | Kilden til 3D-bildene, se egen README. Trengs ikke for å kjøre spillet |
| `innhold, tabeller, land, sosialt, mer, fakta, moro, flere, enda1, enda2 .js` | Spørsmål og kort |
| `ulik.js` | Tar ut spørsmål som gjentar et eldre. Lastes rett etter `bank.js` |
| `bank.js` | Bygger hele spørsmålsbanken `QUIZ` |
| `slik.js`, `poeng.js` | Forklaring og poeng for hver runde |
| `sakene.js` | Hvilket lovbrudd og hvilken scene hver spesialrunde har |
| `bilder.js`, `bildemotor.js` | Bildespørsmål, kreditering og avsløring litt etter litt |
| `show.js` | Lyd og scener for TV-showet |
| `bilder/` | Scener og klubbe (3D), `bilder/flate/` er knapper og rammer som strekkes, `bilder/q/` er 117 bilder til bildespørsmål |

### Spørsmålsformater
- `QUIZ`: `[tema, nivå 1–4, spørsmål, fasit, forklaring, [3 gale svar], flaggkode]`
- `TABELLER`: `['Tema', nivå, 'mal med {}', 'venstre=fasit;…', omvendt, 'apen']`
- `TALL`: `[spørsmål, tall, enhet, forklaring, tema]`
- `PASTAND`: `[påstand, true/false, forklaring]`
- `enda1.js` og `enda2.js`: én linje per spørsmål, `nivå|spørsmål|fasit|gale;gale;gale|forklaring`, under `#Tema`

### Viktige deler i `app.js`
- `R`: alle rundene (navn, regel, minste antall spillere, start, vis, poeng)
- `A`: alle knapper (`data-a`). `SKJERM`: skjermene. `ARK`: arkene som glir opp
- `V`: varige valg (`localStorage` `fasit.v1.valg`). `S`: spillet som pågår. `K`: rommet
- `plukkSp`, `plukkBland`, `spmSett`, `trekkQuiz`, `trekk`: velger spørsmål
- `skyStart`, `skyLagre`: lagrer profil, historikk og egne quizer på kontoen

## TV
TV-bildet er en egen visning av nettsiden. Bruk PC med HDMI, skjermdeling fra PC eller nettbrett (Google Cast eller AirPlay), eller nettleseren på TV-en. Det er ingen innebygd Chromecast- eller AirPlay-knapp. Ikke testet på ekte TV.

## Status 25. desember 2026
**Ferdig:**
- Profilbilder overalt, 117 bilder, åstedsscener og sakstitler på TV
- Over 5300 quizspørsmål i 60 temaer, pluss påstander, tallspørsmål, hint og sosiale kort
- Hukommelse: brukte spørsmål lagres i `V.minne` (nøkkel og tidspunkt) og på kontoen i `data/users/<id>/minne`. Nye kommer alltid først. Er temaet tomt, kommer de som er lengst siden. Se `husk`, `ubrukt`, `nyeForst`, `plukkSp`
- Hovedtemaene kan hukes av samlet (`temavelger`, `PAKKER`)
- Nivå per runde (`RNIVA`, `nivFor`): raske runder er lette, Sabotøren er vanskeligere og viser fire svar
- Avisforside med ansikt og en liten straff i «Hvem av oss?» (`domKort`, `SMAADOM`)
- Den som ligger sist, velger mellom tre spesialrunder (`lagValg`, `tilSak`, skjermen `velgrunde`, valget `V.velger`)
- TV: løype øverst (`lope`), ansikter lander på svarene (`hv`), duell-visning i Mer eller mindre, store kort når noen velger
- Alle 38 runder er spilt gjennom på én telefon, i lag og hver for seg, uten feil

**Gjenstår:**
- Prøve med ekte mobil og TV
- Dele spillet
- Se gjennom spørsmålene. Fasitsvarene er ikke slått opp ett for ett

## Bildene av spillerne
- `brett.js`: 16 tittebrett (`Brett`), spørsmålene til Hvem av oss? (`ROLLER`), oppdragene til Forfalskeren (`PYNT`) og klistremerkene (`KLISTRE`)
- Hvem av oss? (`hvem`): den som får flest stemmer, titter fram i brettet. Forfalskeren (`pynt`): flere tegner på samme bilde, den avbildede velger. Fangebildet (`fange`): ekte selfier, én spiller velger
- I rom tegner og fotograferer alle på egen mobil. På én telefon går mobilen rundt, og tre tegner i Forfalskeren
- Bildene som lages, ligger bare i minnet (`K.bilder`, nøkkel `x...:navn`) og forsvinner når siden lastes på nytt. De beste samles i `S.album` og vises på dommen som Kveldens album
- `lagValg` har alltid med minst én bilderunde når den kan

## Siste endringer
- Tatt ut: Frys, Kjeden, Kryssforhøret, Aktor og forsvarer og Tablået (`UTGATT` rydder dem ut av gamle quizer)
- **Spesialrunder ligger ikke i egne quizer.** Quizen lagrer bare hvor ofte de kommer i `m.sr`: 0, `litt` (1 per 5 spørsmål), `passe` (1 per 3) eller `mye` (1 per 2). `settSaker` legger dem inn når spillet starter. Gamle quizer med runder i ryddes av `minKv`. Ferdige quizer bruker samme valg gjennom `V.takt` og `planFor`
- **Skjulte poeng**: `S.hemP` og `hemP()`. TV og mobiler får aldri de ekte tallene før dommen (`sd` er 0). Ingen finale, ingen avis, og en tilfeldig spiller velger spesialrunden
- **Hvem avgjør**: `AVGJOR` og `avgjor(id)`. Appen når det finnes en fasit, dommeren når dere svarer høyt, personen når det handler om én, flertallet når det handler om alle. Den som styrer, heter alltid dommeren, aldri verten eller quizmasteren
- **Tiltalen** er skriftlig: alle unntatt den tiltalte skriver (`tiSkriv`), svarene stokkes og vises uten navn (`tiVis`), den tiltalte velger (`tiVelg`), og først da kommer navnene. På én mobil trykker man på profilen sin og skriver
- **Svar høyt** går likt i Stjel, Fellesnevneren, Bildebeviset og Først til klubba: `hoytV`, `hoA`, `hoRett`, `hoIngen`, `godt`. Hvem svarte, hva sa de, rett eller feil, og så kan andre prøve
- **Hemmelig stemming** i appen: `stemV`, `stKo`, `stTell` (Hvem av oss? og Sabotøren). Ingen peking lenger
- **Hintstigen**: alle skriver, fire forsøk (`HFORS`), andre ord som godtas ligger i `HINTVAR` i `hint.js`
- **Lynrunden** og **Ekspertstolen** går av seg selv, og alle får like mange spørsmål. **Siste som står** har tilfeldig oppleser og rund tommelknapp (`tommel`)
- Alle får like mange turer i rundene som går på tur (`HVER`)
- `enda3.js`: påfyll til de tynneste temaene. `bilder/i/`: 31 3D-gjenstander, laget i Blender
