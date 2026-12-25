// Tekstene til showet på TV-en
const TILTALT = ['å ha spist den siste biten', 'å si «er på vei» fra sofaen', 'grov skurkelatter', 'å ha rett uten å kunne bevise det', 'å svare på spørsmål til andre', 'ulovlig bruk av lua innendørs', 'å ha solgt klokka til bestefar', 'tyveri av fjernkontrollen', 'å synge feil tekst med stor selvtillit', 'å ha googlet under bordet', 'forsøk på jukseblikk', 'å le før vitsen var ferdig', 'å ha tatt den beste stolen', 'overdreven bruk av ordet «egentlig»', 'å ha skylda på hunden', 'smugling av snacks', 'å ha vunnet i fjor', 'å ha glemt alles bursdag', 'forsettlig snorking', 'å ha brent popkornet', 'å ta bilde av maten i ti minutter', 'å ha sagt «lett» før spørsmålet kom', 'å ha parkert på to plasser', 'hemmelig dansing', 'å dele hemmeligheter med katta', 'å ha tatt med ukulele', 'å si «bare fem minutter til»', 'å ha spoilet slutten', 'å svare «ok» på lange meldinger', 'å ha overdrevet på CV-en', 'å ha rørt termostaten', 'mistenkelig god hukommelse'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} knuser alt', '{t} ber om ny dommer', 'Full krise for {t}', '{v} mistenkes for å ha lest'],
  jevnt: ['Nervekrig i rettssalen', '{v} leder med et nødskrik', 'Ingen tør å gå på do', '{t} puster {v} i nakken'],
  likt: ['Helt likt! Dommeren svetter', 'Ingen har rett ennå', 'Retten er delt på midten'],
};
const NOTIS = ['Vitner hevder at noen hvisket. Ingen ville la seg avbilde.', 'Klubba holder seg godt, melder teknisk avdeling.', 'En pose potetgull er meldt savnet.', 'Eksperter mener finalen avgjøres av flaks og stahet.', 'Dommeren nekter å kommentere sin egen frisyre.', 'En jakke er funnet. Eieren tør ikke melde seg.', 'Været inne: høy temperatur, fare for protester.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Razzia!', x: 'Alle legger mobilen på bordet, nå. Den siste mister ett poeng.', hva: 'sp', p: -1 },
  { t: 'Skjerpende omstendigheter', x: 'Neste sak teller dobbelt for alle.', hva: 'dobbel' },
  { t: 'Rettsforlik', x: 'Retten synes synd på den som ligger sist, og gir to poeng.', hva: 'auto', p: 2 },
  { t: 'Bestikkelse', x: 'Alle har 20 sekunder på å smigre verten. Den beste får ett poeng.', hva: 'sp', p: 1 },
  { t: 'Stirrekonkurranse', x: 'Velg en fra hver side. Den som blunker først, taper. Vinneren får to poeng.', hva: 'side', p: 2 },
  { t: 'Anonymt tips', x: 'Retten har fått et tips. Pek på den som har jukset mest i kveld. Den med flest fingre mister ett poeng.', hva: 'sp', p: -1 },
  { t: 'Falsk alarm', x: 'Alle reiser seg, snurrer en gang og setter seg. Den siste havner i arresten i neste sak.', hva: 'arrest' },
  { t: 'Vitnebeskyttelse', x: 'Alle må bytte plass på ti sekunder. Første side på plass får ett poeng.', hva: 'side', p: 1 },
  { t: 'Retten vil ha musikk', x: 'Første som synger en sang med ordet «rett» eller «rom» i, får to poeng.', hva: 'sp', p: 2 },
  { t: 'Fotobevis', x: 'Alle lager sitt mest uskyldige ansikt. Den minst troverdige mister ett poeng.', hva: 'sp', p: -1 },
  { t: 'Stille i salen', x: 'Den første som sier noe etter klubbeslaget, mister ett poeng.', hva: 'sp', p: -1 },
  { t: 'Applausmåler', x: 'Hver side heier på seg selv i fem sekunder. Den høyeste får ett poeng.', hva: 'side', p: 1 },
];
