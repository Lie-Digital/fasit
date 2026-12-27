// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['das letzte Stück gegessen', '„Bin unterwegs“ vom Sofa aus geschrieben', 'schweres Schurkenlachen', 'recht haben ohne Beweis', 'Fragen anderer Leute beantwortet', 'illegales Mützetragen in Innenräumen', 'Opas Uhr verkauft', 'Diebstahl der Fernbedienung', 'falscher Text mit großem Selbstvertrauen gesungen', 'Googeln unter dem Tisch', 'versuchtes Spicken', 'gelacht, bevor der Witz fertig war', 'den besten Stuhl genommen', 'übermäßiger Gebrauch des Wortes „eigentlich“', 'dem Hund die Schuld gegeben', 'Snackschmuggel', 'Sieg im letzten Jahr', 'alle Geburtstage vergessen', 'vorsätzliches Schnarchen', 'das Popcorn verbrannt', 'das Essen zehn Minuten lang fotografiert', '„Leicht“ gesagt, bevor die Frage kam', 'auf zwei Parkplätzen geparkt', 'heimliches Tanzen', 'Geheimnisse mit der Katze geteilt', 'eine Ukulele mitgebracht', '„Nur noch fünf Minuten“ gesagt', 'das Ende verraten', '„Ok“ auf lange Nachrichten geantwortet', 'im Lebenslauf übertrieben', 'die Heizung angefasst', 'verdächtig gutes Gedächtnis'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} macht alle platt', '{t} will neuen Richter', 'Krise total: {t} am Boden', '{v} soll gelernt haben'],
  jevnt: ['Nervenkrieg im Gerichtssaal', '{v} führt hauchdünn', 'Niemand traut sich aufs Klo', '{t} sitzt {v} im Nacken'],
  likt: ['Gleichstand! Der Richter schwitzt', 'Noch hat niemand recht', 'Das Gericht ist gespalten'],
};
const NOTIS = ['Zeugen behaupten, jemand habe geflüstert. Niemand wollte fotografiert werden.', 'Der Hammer hält gut durch, meldet die Technik.', 'Eine Tüte Chips wird vermisst.', 'Experten glauben, dass Glück und Sturheit das Finale entscheiden.', 'Der Richter will die eigene Frisur nicht kommentieren.', 'Eine Jacke wurde gefunden. Der Besitzer traut sich nicht.', 'Wetter drinnen: hohe Temperaturen, Gefahr von Einsprüchen.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Razzia!', x: 'Alle legen sofort das Handy auf den Tisch. Wer zuletzt kommt, verliert einen Punkt.', hva: 'sp', p: -1 },
  { t: 'Erschwerende Umstände', x: 'Der nächste Fall zählt für alle doppelt.', hva: 'dobbel' },
  { t: 'Vergleich', x: 'Das Gericht hat Mitleid mit der letzten Position und schenkt ihr zwei Punkte.', hva: 'auto', p: 2 },
  { t: 'Bestechung', x: 'Alle haben 20 Sekunden, um dem Richter zu schmeicheln. Die beste Schmeichelei bringt einen Punkt.', hva: 'sp', p: 1 },
  { t: 'Blickduell', x: 'Wählt eine Person aus ‹jedem Team|jeder Tischhälfte›. Wer zuerst blinzelt, verliert. Der Sieg bringt zwei Punkte.', hva: 'side', p: 2 },
  { t: 'Anonymer Tipp', x: 'Das Gericht hat einen Tipp bekommen. Einigt euch, wer heute am meisten geschummelt hat. Das kostet einen Punkt.', hva: 'sp', p: -1 },
  { t: 'Fehlalarm', x: 'Alle stehen auf, drehen sich einmal und setzen sich. Wer zuletzt sitzt, ist im nächsten Fall in Haft.', hva: 'arrest' },
  { t: 'Zeugenschutz', x: 'Alle tauschen in zehn Sekunden die Plätze. ‹Das erste Team, das sitzt,|Wer zuerst sitzt,› bekommt einen Punkt.', hva: 'side', p: 1 },
  { t: 'Das Gericht will Musik', x: 'Wer zuerst ein Lied mit dem Wort „Recht“ oder „Liebe“ singt, bekommt zwei Punkte.', hva: 'sp', p: 2 },
  { t: 'Fotobeweis', x: 'Alle machen ihr unschuldigstes Gesicht. Das unglaubwürdigste kostet einen Punkt.', hva: 'sp', p: -1 },
  { t: 'Ruhe im Saal', x: 'Wer nach dem Hammerschlag zuerst etwas sagt, verliert einen Punkt.', hva: 'sp', p: -1 },
  { t: 'Applausmesser', x: '‹Jedes Team|Jede Person› jubelt fünf Sekunden lang für sich selbst. Der lauteste Jubel bringt einen Punkt.', hva: 'side', p: 1 },
];
