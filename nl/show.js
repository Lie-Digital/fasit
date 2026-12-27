// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['het laatste stukje opgegeten', '“ben onderweg” gezegd vanaf de bank', 'ernstig schurkengelach', 'gelijk hebben zonder bewijs', 'de vragen van anderen beantwoord', 'illegaal mutsdragen binnenshuis', 'opa’s horloge verkocht', 'diefstal van de afstandsbediening', 'vol overtuiging de verkeerde tekst gezongen', 'googelen onder de tafel', 'poging tot afkijken', 'lachen voordat de mop af was', 'de beste stoel ingepikt', 'overmatig gebruik van het woord “eigenlijk”', 'de hond de schuld gegeven', 'het smokkelen van snacks', 'vorig jaar gewonnen', 'ieders verjaardag vergeten', 'opzettelijk snurken', 'de popcorn laten aanbranden', 'tien minuten het eten gefotografeerd', '“makkelijk” gezegd voordat de vraag kwam', 'op twee plekken tegelijk geparkeerd', 'stiekem dansen', 'geheimen gedeeld met de kat', 'een ukelele meegenomen', '“nog vijf minuutjes” gezegd', 'het einde verklapt', '“ok” geantwoord op lange berichten', 'overdrijven op het cv', 'aan de thermostaat gezeten', 'een verdacht goed geheugen'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} veegt de vloer aan', '{t} eist nieuwe rechter', 'Crisis bij {t}', '{v} zou stiekem hebben geleerd'],
  jevnt: ['Zenuwoorlog in de rechtszaal', '{v} staat een haartje voor', 'Niemand durft naar de wc', '{t} hijgt {v} in de nek'],
  likt: ['Gelijk! Rechter zweet', 'Nog niemand heeft gelijk', 'Rechtbank tot op het bot verdeeld'],
};
const NOTIS = ['Getuigen beweren dat er gefluisterd is. Niemand wilde op de foto.', 'De hamer houdt zich goed, meldt de technische dienst.', 'Een zak chips is als vermist opgegeven.', 'Volgens experts beslissen geluk en koppigheid de finale.', 'De rechter weigert commentaar op het eigen kapsel.', 'Er is een jas gevonden. De eigenaar durft zich niet te melden.', 'Het weer binnen: hoge temperaturen, kans op bezwaren.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Inval!', x: 'Iedereen legt nu de telefoon op tafel. De laatste verliest één punt.', hva: 'sp', p: -1 },
  { t: 'Verzwarende omstandigheden', x: 'De volgende zaak telt voor iedereen dubbel.', hva: 'dobbel' },
  { t: 'Schikking', x: 'De rechtbank heeft medelijden met wie laatste staat en geeft twee punten.', hva: 'auto', p: 2 },
  { t: 'Omkoping', x: 'Iedereen heeft 20 seconden om de rechter te vleien. De beste krijgt één punt.', hva: 'sp', p: 1 },
  { t: 'Staarwedstrijd', x: 'Kies iemand uit ‹elk team|elke kant van de tafel›. Wie als eerste knippert, verliest. De winst is twee punten waard.', hva: 'side', p: 2 },
  { t: 'Anonieme tip', x: 'De rechtbank kreeg een tip. Word het eens over wie vanavond het meest vals heeft gespeeld. Die verliest één punt.', hva: 'sp', p: -1 },
  { t: 'Vals alarm', x: 'Iedereen staat op, draait één rondje en gaat zitten. De laatste zit de volgende zaak in de cel.', hva: 'arrest' },
  { t: 'Getuigenbescherming', x: 'Iedereen wisselt in tien seconden van plek. ‹Het eerste team dat zit,|Wie als eerste zit,› krijgt één punt.', hva: 'side', p: 1 },
  { t: 'De rechtbank wil muziek', x: 'Wie als eerste een liedje zingt met het woord “recht” of “liefde” krijgt twee punten.', hva: 'sp', p: 2 },
  { t: 'Fotobewijs', x: 'Iedereen trekt het onschuldigste gezicht. De minst geloofwaardige verliest één punt.', hva: 'sp', p: -1 },
  { t: 'Stilte in de zaal', x: 'Wie als eerste iets zegt na de hamerslag, verliest één punt.', hva: 'sp', p: -1 },
  { t: 'Applausmeter', x: '‹Elk team|Iedereen› juicht vijf seconden voor zichzelf. Het hardste gejuich is één punt waard.', hva: 'side', p: 1 },
];
