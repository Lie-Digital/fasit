// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['att ha ätit den sista biten', 'att ha sagt ”jag är på väg” från soffan', 'grovt skurkskratt', 'att ha haft rätt utan att kunna bevisa det', 'att ha svarat på andras frågor', 'att ha burit hatt inomhus utan tillstånd', 'att ha sålt morfars klocka', 'stöld av fjärrkontrollen', 'att ha sjungit fel text med stort självförtroende', 'googling under bordet', 'försök till tjuvkik', 'att ha skrattat innan skämtet var slut', 'att ha tagit den bästa stolen', 'överdrivet bruk av ordet ”faktiskt”', 'att ha skyllt på hunden', 'snackssmuggling', 'att ha vunnit förra året', 'att ha glömt allas födelsedag', 'uppsåtlig snarkning', 'att ha bränt popcornen', 'att ha fotograferat maten i tio minuter', 'att ha sagt ”lätt” innan frågan kom', 'att ha parkerat över två rutor', 'dans i smyg', 'att ha delat hemligheter med katten', 'att ha tagit med en ukulele', 'att ha sagt ”bara fem minuter till”', 'att ha avslöjat slutet', 'att ha svarat ”ok” på långa meddelanden', 'överdrifter i sitt cv', 'att ha rört termostaten', 'misstänkt gott minne'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} krossar alla', '{t} kräver ny domare', 'Total kris för {t}', '{v} misstänks ha pluggat'],
  jevnt: ['Nervkrig i rätten', '{v} leder med en hårsmån', 'Ingen vågar gå på toa', '{t} flåsar {v} i nacken'],
  likt: ['Helt lika! Domaren svettas', 'Ingen har rätt än', 'Rätten är splittrad på mitten'],
};
const NOTIS = ['Vittnen hävdar att någon viskade. Ingen ville vara med på bild.', 'Klubban håller bra, meddelar tekniska avdelningen.', 'En påse chips har anmälts försvunnen.', 'Experter säger att finalen avgörs av tur och envishet.', 'Domaren vägrar kommentera sin egen frisyr.', 'En jacka har hittats. Ägaren vågar inte ge sig till känna.', 'Inomhusväder: höga temperaturer, risk för protester.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Razzia!', x: 'Alla lägger mobilen på bordet, nu. Den sista förlorar ett poäng.', hva: 'sp', p: -1 },
  { t: 'Försvårande omständigheter', x: 'Nästa mål räknas dubbelt för alla.', hva: 'dobbel' },
  { t: 'Förlikning', x: 'Rätten tycker synd om den som ligger sist, och ger två poäng.', hva: 'auto', p: 2 },
  { t: 'Mutor', x: 'Alla har 20 sekunder på sig att smickra domaren. Den bästa får ett poäng.', hva: 'sp', p: 1 },
  { t: 'Stirrtävling', x: 'Välj en från ‹varje lag|varje sida av bordet›. Den som blinkar först förlorar. Vinnaren får två poäng.', hva: 'side', p: 2 },
  { t: 'Anonymt tips', x: 'Rätten har fått ett tips. Kom överens om vem som har fuskat mest ikväll. Den personen förlorar ett poäng.', hva: 'sp', p: -1 },
  { t: 'Falskt larm', x: 'Alla reser sig, snurrar ett varv och sätter sig. Den sista är gripen i nästa mål.', hva: 'arrest' },
  { t: 'Vittnesskydd', x: 'Alla måste byta plats på tio sekunder. ‹Laget som sitter|Den som sitter› först får ett poäng.', hva: 'side', p: 1 },
  { t: 'Rätten vill ha musik', x: 'Den första som sjunger en låt med ordet ”rätt” eller ”lag” får två poäng.', hva: 'sp', p: 2 },
  { t: 'Bildbevis', x: 'Alla tar på sig sin mest oskyldiga min. Den minst trovärdiga förlorar ett poäng.', hva: 'sp', p: -1 },
  { t: 'Tystnad i salen', x: 'Den första som pratar efter klubbslaget förlorar ett poäng.', hva: 'sp', p: -1 },
  { t: 'Applådmätare', x: '‹Varje lag|Varje spelare› hejar på sig själv i fem sekunder. Den som låter mest får ett poäng.', hva: 'side', p: 1 },
];
