// Laget av sprak/bygg.js. Ikke rediger her.
// Hver spesialrunde er en rettssak. [hva saken gjelder, scene på TV]
const LOVBRUDD = {
  bilde: ['Niewyraźny dowód z miejsca zbrodni', 'bevis'], sats: ['Rażące przecenianie własnych możliwości', 'sal'], stjel: ['Zuchwała kradzież punktów', 'vegg'], jury: ['Ława musi zdecydować', 'sal'],
  lop: ['Ucieczka przed policją', 'sal'], sant: ['Kłamstwa na przesłuchaniu', 'avhor'], naermest: ['Kreatywna księgowość', 'pult'], mermindre: ['Rażąco zawyżone ceny', 'bevis'],
  tidslinje: ['Gdzie byliście tamtego wieczoru?', 'bevis'], rekke: ['Bałagan w dowodach', 'bevis'], hint: ['Anonimowe wskazówki dla policji', 'bevis'], felles: ['Przestępczość zorganizowana', 'bevis'],
  omvendt: ['Podchwytliwe pytania w sądzie', 'sal'], lyn: ['Za szybko w strefie 30', 'vegg'], ekspert: ['Wezwano biegłego', 'sal'], skriv: ['Przyznanie się na piśmie', 'pult'],
  brems: ['Walenie młotkiem na sali', 'sal'], bloff: ['Krzywoprzysięstwo', 'avhor'], hvem: ['Podwójne życie wyszło na jaw', 'oppstilling'], pynt: ['Fałszerstwo flamastrem i wąsami', 'bevis'], mistenkt: ['Okazanie na komisariacie', 'oppstilling'],
  vitnet: ['Tajny świadek zeznaje', 'avhor'], tilsta: ['Anonimowe przyznanie się', 'avhor'], tiltale: ['Odczytanie zarzutów', 'sal'], 
  fange: ['Sesja zdjęciowa w celi', 'oppstilling'], kjenner: ['Kradzież tożsamości wśród znajomych', 'avhor'], sabotor: ['Wtyczka w ławie przysięgłych', 'sal'],
  forklar: ['Bezużyteczny rysopis', 'sal'], lyd: ['Zakłócanie ciszy nocnej', 'celle'], tegner: ['Poszukiwany: narysuj sprawcę', 'bevis'], 
  gjor: ['Prace społeczne do wyboru', 'celle'], hent: ['Przeszukanie domu', 'bevis'], hviske: ['Plotki na sali rozpraw', 'sal'],
  kaos: ['Bunt w więzieniu', 'celle'],
};
