// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['eating the last piece', 'saying “on my way” from the sofa', 'aggravated villainous laughter', 'being right without being able to prove it', 'answering other people’s questions', 'wearing a hat indoors without a licence', 'selling Grandad’s watch', 'theft of the remote control', 'singing the wrong lyrics with great confidence', 'googling under the table', 'attempted peeking', 'laughing before the joke was over', 'taking the best chair', 'excessive use of the word “actually”', 'blaming the dog', 'snack smuggling', 'winning last year', 'forgetting everyone’s birthday', 'snoring with intent', 'burning the popcorn', 'photographing the food for ten minutes', 'saying “easy” before the question came', 'parking across two spaces', 'secret dancing', 'sharing secrets with the cat', 'bringing a ukulele', 'saying “just five more minutes”', 'spoiling the ending', 'replying “ok” to long messages', 'exaggerating on their CV', 'touching the thermostat', 'a suspiciously good memory'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} crushes everyone', '{t} demands a new judge', 'Total crisis for {t}', '{v} suspected of revising'],
  jevnt: ['War of nerves in court', '{v} leads by a whisker', 'Nobody dares to go to the loo', '{t} breathing down {v}\'s neck'],
  likt: ['Dead heat! Judge sweating', 'Nobody is right yet', 'Court split down the middle'],
};
const NOTIS = ['Witnesses claim somebody whispered. Nobody agreed to be photographed.', 'The gavel is holding up well, reports the technical department.', 'A bag of crisps has been reported missing.', 'Experts say the final will be decided by luck and stubbornness.', 'The judge refuses to comment on their own hair.', 'A jacket has been found. The owner is too scared to come forward.', 'Indoor weather: high temperatures, risk of objections.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Raid!', x: 'Everyone puts their phone on the table, now. The last one loses one point.', hva: 'sp', p: -1 },
  { t: 'Aggravating circumstances', x: 'The next case counts double for everyone.', hva: 'dobbel' },
  { t: 'Settlement', x: 'The court feels sorry for whoever is in last place, and gives them two points.', hva: 'auto', p: 2 },
  { t: 'Bribery', x: 'Everyone has 20 seconds to flatter the judge. The best one gets one point.', hva: 'sp', p: 1 },
  { t: 'Staring contest', x: 'Choose one from each side. The first to blink loses. The winner gets two points.', hva: 'side', p: 2 },
  { t: 'Anonymous tip', x: 'The court has had a tip-off. Agree on who has cheated most tonight. They lose one point.', hva: 'sp', p: -1 },
  { t: 'False alarm', x: 'Everyone stands up, spins round once and sits down. The last one is under arrest for the next case.', hva: 'arrest' },
  { t: 'Witness protection', x: 'Everyone must swap places in ten seconds. The first side to settle gets one point.', hva: 'side', p: 1 },
  { t: 'The court wants music', x: 'The first to sing a song with the word “right” or “law” in it gets two points.', hva: 'sp', p: 2 },
  { t: 'Photographic evidence', x: 'Everyone puts on their most innocent face. The least believable one loses one point.', hva: 'sp', p: -1 },
  { t: 'Silence in court', x: 'The first person to speak after the gavel bangs loses one point.', hva: 'sp', p: -1 },
  { t: 'Applause meter', x: 'Each side cheers for itself for five seconds. The loudest gets one point.', hva: 'side', p: 1 },
];
