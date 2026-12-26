# Fasit for iPhone og iPad

Dette er det samme spillet som på nettet, pakket i en liten Swift-app. Reglene, spørsmålene og utseendet ligger fortsatt i filene i rota av prosjektet. Xcode kopierer dem inn hver gang appen bygges, så endringer i nettspillet følger med av seg selv.

## Kjøre på egen iPhone
1. Hent koden: `git clone https://github.com/lie-digital/fasit`
2. Åpne `ios/Fasit.xcodeproj` i Xcode.
3. Trykk på Fasit øverst til venstre, så **Signing & Capabilities**, og velg teamet ditt. Får du beskjed om at navnet er opptatt, bytt `com.liedigital.fasit` til noe eget.
4. Koble til iPhonen, velg den øverst og trykk på avspillingsknappen.

Første gang må du slå på Utviklermodus på iPhonen (Innstillinger, Personvern og sikkerhet). Med en gratis Apple-konto virker appen i sju dager før den må legges inn på nytt.

## Dette virker annerledes enn på nettet
| | På nettet | I appen |
|---|---|---|
| Lagring | Nettleseren og Claude-kontoen | På telefonen |
| Rom med flere mobiler | Claude | Lokalt nett mellom telefoner med appen, uten internett |
| TV | Egen nettleser på PC | Skjermdeling (AirPlay) eller kabel rett fra telefonen |
| Dommen som bilde | Nedlasting | Delingsarket |

Appen og nettspillet kan ikke være i samme rom. Alle i et rom må ha en utgave av appen med lås på meldingene (se under).

## Hvem ser hva i et rom
- Meldingene mellom telefonene er kryptert med Apples CryptoKit. Hver forbindelse lager nye nøkler (Curve25519, HKDF og ChaChaPoly) som bare finnes i minnet.
- Andre på samme nett kan se at det finnes et rom, og koden, men ikke innholdet. Koden er ikke nøkkelen. Den som har den, kan bli med, og en som lager et falskt rom med samme kode, blir ikke avslørt.
- Svar, stemmer og bilder går bare til vertens telefon. Den vet hvem som svarte hva, fordi den teller. De andre får bare det verten viser.
- Forfalskeren sender tegningene ut med nummer, og Falskt vitnemål sender løgnene uten navn, til svaret vises for alle.
- Dette gjelder appen. På nettet går alt gjennom Claude-rommet, der alle i rommet får det mobilene sender.

## Prøve med to iPhoner
1. Legg samme utgave på begge, og ha dem på samme trådløse nett. Si ja til lokalt nettverk.
2. Lag en kode på den første, og bli med på den andre. Navnet skal dukke opp på den første i løpet av noen sekunder.
3. Spill Tilståelsen, Falskt vitnemål og Forfalskeren. Svarene skal telle, og tegningene skal komme fram uten navn før favoritten er valgt.
4. Lås den andre i ti sekunder og åpne den igjen. Den skal komme tilbake i rommet av seg selv.
5. Slå av trådløst nett på ruteren, men la Wi-Fi stå på i telefonene. De skal finne hverandre igjen.

## Filene
- `Fasit/App.swift`: oppstart, vindu på mobilen og på TV-en
- `Fasit/Skjermer.swift`: mobilskjermen og TV-skjermen
- `Fasit/Nettside.swift`: leverer spillfilene og tar kopi av lagringen
- `Fasit/Rom.swift`: meldingene mellom mobil, TV og andre iPhoner
- `web/skall.js`: broen på nettsiden. Bytter ut det spillet ellers får fra Claude
- `web/skrift.css`: skriftene, så appen ikke trenger nett
- `kopier-web.sh`: kopierer nettspillet inn i appen

Nye `.js`-, `.css`- og `.webp`-filer i rota og alt i `bilder/` blir med automatisk. Appen bytter ut skriftlenken i `index.html` med broen, så den linja må stå der.

## Tester
Cmd+U i Xcode prøver forsiden, lagringen, TV-bildet, låsen på meldingene og spillere over lokalt nett i simulatoren. GitHub gjør det samme når noe i `ios/` endres.
