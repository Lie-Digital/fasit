// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['zjedzenie ostatniego kawałka', 'wysłanie „już jadę” z kanapy', 'szyderczy śmiech ze szczególnym okrucieństwem', 'posiadanie racji bez dowodów', 'odpowiadanie na cudze pytania', 'noszenie czapki w domu bez zezwolenia', 'sprzedaż zegarka dziadka', 'kradzież pilota', 'śpiewanie złego tekstu z wielką pewnością', 'googlowanie pod stołem', 'próba podglądania', 'śmiech przed końcem dowcipu', 'zajęcie najlepszego fotela', 'nadużywanie słowa „właściwie”', 'zrzucanie winy na psa', 'przemyt przekąsek', 'zeszłoroczna wygrana', 'zapominanie o wszystkich urodzinach', 'umyślne chrapanie', 'spalenie popcornu', 'fotografowanie jedzenia przez dziesięć minut', 'powiedzenie „łatwe” przed pytaniem', 'parkowanie na dwóch miejscach', 'potajemne tańczenie', 'zdradzanie sekretów kotu', 'przyniesienie ukulele', '„jeszcze tylko pięć minut”', 'zdradzenie zakończenia', 'odpisywanie „ok” na długie wiadomości', 'koloryzowanie w CV', 'dotykanie termostatu', 'podejrzanie dobra pamięć'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} miażdży wszystkich', '{t} żąda nowego sędziego', 'Totalny kryzys: {t}', '{v} uczy się po kryjomu?'],
  jevnt: ['Wojna nerwów na sali', '{v} prowadzi o włos', 'Nikt nie ma odwagi iść do toalety', '{t} depcze po piętach: {v}'],
  likt: ['Remis! Sędzia się poci', 'Wciąż nikt nie ma racji', 'Sąd głęboko podzielony'],
};
const NOTIS = ['Świadkowie twierdzą, że ktoś podpowiadał. Nikt nie zgodził się na zdjęcie.', 'Młotek trzyma się dobrze, donosi dział techniczny.', 'Zgłoszono zaginięcie paczki chipsów.', 'Eksperci uważają, że o finale zdecydują szczęście i upór.', 'Sąd odmawia komentarza w sprawie swojej fryzury.', 'Znaleziono kurtkę. Właściciel boi się zgłosić.', 'Pogoda w pokoju: wysokie temperatury, ryzyko sprzeciwów.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Nalot!', x: 'Wszyscy kładą telefony na stole, już. Kto ostatni, traci jeden punkt.', hva: 'sp', p: -1 },
  { t: 'Okoliczności obciążające', x: 'Następna sprawa liczy się podwójnie dla wszystkich.', hva: 'dobbel' },
  { t: 'Ugoda', x: 'Sądowi żal ostatniego miejsca, więc przyznaje mu dwa punkty.', hva: 'auto', p: 2 },
  { t: 'Łapówka', x: 'Macie 20 sekund, by schlebiać sędziemu. Najlepszy pochlebca dostaje jeden punkt.', hva: 'sp', p: 1 },
  { t: 'Pojedynek na spojrzenia', x: 'Wybierzcie po jednej osobie ‹z każdej drużyny|z każdej strony stołu›. Kto pierwszy mrugnie, przegrywa. Zwycięstwo daje dwa punkty.', hva: 'side', p: 2 },
  { t: 'Anonimowy donos', x: 'Sąd dostał cynk. Ustalcie, kto dziś najwięcej oszukiwał. Ta osoba traci jeden punkt.', hva: 'sp', p: -1 },
  { t: 'Fałszywy alarm', x: 'Wszyscy wstają, obracają się raz i siadają. Ostatnia osoba spędza następną sprawę w areszcie.', hva: 'arrest' },
  { t: 'Ochrona świadków', x: 'Wszyscy zmieniają miejsca w dziesięć sekund. ‹Pierwsza drużyna|Pierwsza osoba›, która usiądzie, dostaje jeden punkt.', hva: 'side', p: 1 },
  { t: 'Sąd prosi o muzykę', x: 'Kto pierwszy zaśpiewa piosenkę ze słowem „prawda” albo „miłość”, dostaje dwa punkty.', hva: 'sp', p: 2 },
  { t: 'Dowód fotograficzny', x: 'Wszyscy robią najbardziej niewinną minę. Kto wypadnie najmniej wiarygodnie, traci jeden punkt.', hva: 'sp', p: -1 },
  { t: 'Cisza na sali', x: 'Kto pierwszy się odezwie po uderzeniu młotka, traci jeden punkt.', hva: 'sp', p: -1 },
  { t: 'Miernik oklasków', x: '‹Każda drużyna wiwatuje na swoją cześć|Każdy wiwatuje na swoją cześć› przez pięć sekund. Najgłośniejszy okrzyk daje jeden punkt.', hva: 'side', p: 1 },
];
