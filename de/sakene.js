// Laget av sprak/bygg.js. Ikke rediger her.
// Hver spesialrunde er en rettssak. [hva saken gjelder, scene på TV]
const LOVBRUDD = {
  bilde: ['Unscharfe Beweise vom Tatort', 'bevis'], sats: ['Grobe Überschätzung der eigenen Fähigkeiten', 'sal'], stjel: ['Schwerer Punktediebstahl', 'vegg'], jury: ['Die Jury muss entscheiden', 'sal'],
  lop: ['Flucht vor der Polizei', 'sal'], sant: ['Lüge im Verhör', 'avhor'], naermest: ['Kreative Buchführung', 'pult'], mermindre: ['Schwerer Wucher', 'bevis'],
  tidslinje: ['Wo waren Sie an jenem Abend?', 'bevis'], rekke: ['Die Beweise sind durcheinander', 'bevis'], hint: ['Anonyme Tipps an die Polizei', 'bevis'], felles: ['Organisierte Kriminalität', 'bevis'],
  omvendt: ['Suggestivfragen vor Gericht', 'sal'], lyn: ['Raserei in der Tempo-30-Zone', 'vegg'], ekspert: ['Ein Sachverständiger wird geladen', 'sal'], skriv: ['Schriftliches Geständnis', 'pult'],
  brems: ['Schläge im Gerichtssaal', 'sal'], bloff: ['Meineid', 'avhor'], hvem: ['Im Doppelleben ertappt', 'oppstilling'], pynt: ['Urkundenfälschung mit Filzstift und Schnurrbart', 'bevis'], mistenkt: ['Gegenüberstellung auf der Wache', 'oppstilling'],
  vitnet: ['Geheimer Zeuge im Zeugenstand', 'avhor'], tilsta: ['Anonymes Geständnis', 'avhor'], tiltale: ['Die Anklage wird verlesen', 'sal'], 
  fange: ['Fototermin in der Zelle', 'oppstilling'], kjenner: ['Identitätsdiebstahl unter Freunden', 'avhor'], sabotor: ['Maulwurf in der Jury', 'sal'],
  forklar: ['Unbrauchbare Zeugenaussage', 'sal'], lyd: ['Ruhestörung nach 23 Uhr', 'celle'], tegner: ['Gesucht: Wer zeichnet den Täter?', 'bevis'], 
  gjor: ['Sozialstunden, nach Wahl', 'celle'], hent: ['Hausdurchsuchung', 'bevis'], hviske: ['Gerüchte im Gerichtssaal', 'sal'],
  kaos: ['Gefängnisaufstand', 'celle'],
};
