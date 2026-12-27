// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['at have spist den sidste bid', 'at sige ”jeg er på vej” fra sofaen', 'grov skurkelatter', 'at have ret uden at kunne bevise det', 'at svare på andres spørgsmål', 'ulovlig brug af hue indendørs', 'at have solgt bedstefars ur', 'tyveri af fjernbetjeningen', 'at synge forkert tekst med stor selvtillid', 'at have googlet under bordet', 'forsøg på snydekig', 'at grine, før vittigheden var færdig', 'at have taget den bedste stol', 'overdreven brug af ordet ”faktisk”', 'at give hunden skylden', 'smugling af snacks', 'at have vundet sidste år', 'at have glemt alles fødselsdag', 'forsætlig snorken', 'at have brændt popcornene på', 'at fotografere maden i ti minutter', 'at have sagt ”let”, før spørgsmålet kom', 'at have parkeret på to pladser', 'hemmelig dans', 'at dele hemmeligheder med katten', 'at have taget en ukulele med', 'at sige ”bare fem minutter mere”', 'at have spoilet slutningen', 'at svare ”ok” på lange beskeder', 'at have overdrevet på sit cv', 'at have rørt ved termostaten', 'mistænkeligt god hukommelse'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} knuser alle', '{t} kræver en ny dommer', 'Total krise for {t}', '{v} mistænkes for at have læst lektier'],
  jevnt: ['Nervekrig i retssalen', '{v} fører med et nødskrig', 'Ingen tør gå på toilettet', '{t} puster {v} i nakken'],
  likt: ['Helt lige! Dommeren sveder', 'Ingen har ret endnu', 'Retten er delt på midten'],
};
const NOTIS = ['Vidner hævder, at nogen hviskede. Ingen ville fotograferes.', 'Hammeren holder sig godt, oplyser den tekniske afdeling.', 'En pose chips er meldt savnet.', 'Eksperter mener, at finalen afgøres af held og stædighed.', 'Dommeren nægter at kommentere sin egen frisure.', 'En jakke er fundet. Ejeren tør ikke melde sig.', 'Vejret indendørs: høj temperatur, fare for protester.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Razzia!', x: 'Alle lægger mobilen på bordet nu. Den sidste mister ét point.', hva: 'sp', p: -1 },
  { t: 'Skærpende omstændigheder', x: 'Næste sag tæller dobbelt for alle.', hva: 'dobbel' },
  { t: 'Forlig', x: 'Retten har ondt af den, der ligger sidst, og giver to point.', hva: 'auto', p: 2 },
  { t: 'Bestikkelse', x: 'Alle har 20 sekunder til at smigre dommeren. Den bedste får ét point.', hva: 'sp', p: 1 },
  { t: 'Stirrekonkurrence', x: 'Vælg én fra ‹hvert hold|hver side af bordet›. Den, der blinker først, taber. Vinderen får to point.', hva: 'side', p: 2 },
  { t: 'Anonymt tip', x: 'Retten har fået et tip. Bliv enige om, hvem der har snydt mest i aften. Den person mister ét point.', hva: 'sp', p: -1 },
  { t: 'Falsk alarm', x: 'Alle rejser sig, drejer én gang rundt og sætter sig. Den sidste ryger i arresten i næste sag.', hva: 'arrest' },
  { t: 'Vidnebeskyttelse', x: 'Alle skal bytte plads på ti sekunder. ‹Det første hold, der sidder,|Den første, der sidder,› får ét point.', hva: 'side', p: 1 },
  { t: 'Retten vil have musik', x: 'Den første, der synger en sang med ordet ”ret” eller ”lov” i, får to point.', hva: 'sp', p: 2 },
  { t: 'Fotobevis', x: 'Alle laver deres mest uskyldige ansigt. Den mindst troværdige mister ét point.', hva: 'sp', p: -1 },
  { t: 'Ro i salen', x: 'Den første, der siger noget efter hammerslaget, mister ét point.', hva: 'sp', p: -1 },
  { t: 'Bifaldsmåler', x: '‹Hvert hold|Hver spiller› hepper på sig selv i fem sekunder. Den højeste lyd giver ét point.', hva: 'side', p: 1 },
];
