// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['viimeisen palan syöminen', '”olen jo matkalla” -viesti sohvalta', 'törkeä pahisnauru', 'oikeassa oleminen ilman todisteita', 'toisten kysymyksiin vastaaminen', 'pipon luvaton käyttö sisätiloissa', 'ukin kellon myyminen', 'kaukosäätimen varastaminen', 'väärien sanojen laulaminen täydellä varmuudella', 'googlaaminen pöydän alla', 'vilkaisemisen yritys', 'nauraminen ennen vitsin loppua', 'parhaan tuolin valtaaminen', 'sanan ”niinku” liikakäyttö', 'syyn vierittäminen koiran niskoille', 'sipsien salakuljetus', 'viime vuoden voitto', 'kaikkien syntymäpäivien unohtaminen', 'tahallinen kuorsaaminen', 'popcornin polttaminen', 'ruoan kuvaaminen kymmenen minuuttia', '”helppo” ennen kuin kysymys oli kuultu', 'pysäköinti kahteen ruutuun', 'salainen tanssiminen', 'salaisuuksien jakaminen kissan kanssa', 'ukulelen tuominen paikalle', '”enää viisi minuuttia”', 'lopun paljastaminen', '”ok” vastauksena pitkiin viesteihin', 'liioittelu ansioluettelossa', 'termostaattiin koskeminen', 'epäilyttävän hyvä muisti'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} murskaa kaikki', '{t} vaatii uutta tuomaria', 'Täysi kriisi! {t} pulassa', '{v} on ehkä harjoitellut salaa'],
  jevnt: ['Hermosota oikeudessa', '{v} johtaa karvan verran', 'Kukaan ei uskalla käydä vessassa', '{v} johtaa, {t} hengittää niskaan'],
  likt: ['Tasapeli! Tuomari hikoilee', 'Kukaan ei ole vielä oikeassa', 'Oikeus jakautui kahtia'],
};
const NOTIS = ['Silminnäkijät väittävät, että joku kuiskasi. Kukaan ei suostunut kuvaan.', 'Nuija kestää hyvin, kertoo tekninen osasto.', 'Sipsipussi on ilmoitettu kadonneeksi.', 'Asiantuntijoiden mukaan finaalin ratkaisevat onni ja itsepäisyys.', 'Tuomari ei kommentoi omaa kampaustaan.', 'Takki on löytynyt. Omistaja ei uskalla ilmoittautua.', 'Sisäsää: kuumaa, vastalauseiden vaara.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Ratsia!', x: 'Kaikki laittavat puhelimensa pöydälle, nyt. Viimeinen menettää pisteen.', hva: 'sp', p: -1 },
  { t: 'Raskauttavat asianhaarat', x: 'Seuraavassa jutussa kaikki pisteet ovat tuplana.', hva: 'dobbel' },
  { t: 'Sovinto', x: 'Oikeus säälii viimeisenä olevaa ja antaa tälle kaksi pistettä.', hva: 'auto', p: 2 },
  { t: 'Lahjonta', x: 'Kaikilla on 20 sekuntia aikaa mielistellä tuomaria. Paras saa yhden pisteen.', hva: 'sp', p: 1 },
  { t: 'Tuijotuskilpailu', x: 'Valitkaa ‹yksi kummastakin joukkueesta|kaksi pelaajaa›. Se, joka räpäyttää ensin, häviää. Voittaja saa kaksi pistettä.', hva: 'side', p: 2 },
  { t: 'Nimetön vihje', x: 'Oikeus on saanut vihjeen. Sopikaa, kuka on huijannut eniten tänä iltana. Hän menettää yhden pisteen.', hva: 'sp', p: -1 },
  { t: 'Väärä hälytys', x: 'Kaikki nousevat, pyörähtävät kerran ympäri ja istuvat. Viimeinen joutuu putkaan seuraavan jutun ajaksi.', hva: 'arrest' },
  { t: 'Todistajansuojelu', x: 'Kaikki vaihtavat paikkaa kymmenessä sekunnissa. Ensimmäisenä istuva ‹joukkue|pelaaja› saa yhden pisteen.', hva: 'side', p: 1 },
  { t: 'Oikeus haluaa musiikkia', x: 'Kuka laulaa ensin laulun, jossa on sana ”rakkaus” tai ”oikea”, saa kaksi pistettä.', hva: 'sp', p: 2 },
  { t: 'Kuvatodiste', x: 'Kaikki näyttävät mahdollisimman viattomilta. Vähiten uskottava menettää yhden pisteen.', hva: 'sp', p: -1 },
  { t: 'Hiljaisuus salissa', x: 'Kuka puhuu ensin nuijan kopautuksen jälkeen, menettää yhden pisteen.', hva: 'sp', p: -1 },
  { t: 'Taputusmittari', x: '‹Jokainen joukkue|Jokainen› hurraa itselleen viisi sekuntia. Äänekkäin saa yhden pisteen.', hva: 'side', p: 1 },
];
