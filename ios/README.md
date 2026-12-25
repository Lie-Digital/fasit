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

Appen og nettspillet kan ikke være i samme rom.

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
Cmd+U i Xcode prøver forsiden, lagringen, TV-bildet og en spiller over lokalt nett i simulatoren. GitHub gjør det samme når noe i `ios/` endres.
