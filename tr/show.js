// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['son parçayı yemek', 'koltukta otururken “yoldayım” demek', 'ağırlaştırılmış kötü adam kahkahası', 'haklı olup kanıtlayamamak', 'başkalarının sorusunu cevaplamak', 'evde ruhsatsız şapka takmak', 'dedenin saatini satmak', 'kumanda hırsızlığı', 'yanlış sözleri büyük bir özgüvenle söylemek', 'masanın altında Google’a bakmak', 'kopya çekmeye teşebbüs', 'fıkra bitmeden gülmek', 'en iyi sandalyeyi kapmak', '“aslında” kelimesini aşırı kullanmak', 'suçu köpeğe atmak', 'çerez kaçakçılığı', 'geçen yıl kazanmış olmak', 'herkesin doğum gününü unutmak', 'kasten horlamak', 'mısırı yakmak', 'yemeği on dakika fotoğraflamak', 'soru gelmeden “kolay” demek', 'iki yere birden park etmek', 'gizlice dans etmek', 'kediyle sır paylaşmak', 'ukulele getirmek', '“beş dakika daha” demek', 'filmin sonunu söylemek', 'uzun mesajlara “tamam” yazmak', 'özgeçmişte abartmak', 'kombinin ayarıyla oynamak', 'şüpheli derecede iyi hafıza'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} herkesi eziyor', '{t} yeni hâkim istiyor', '{t} için tam kriz', '{v} gizlice ders mi çalıştı?'],
  jevnt: ['Mahkemede sinir savaşı', '{v} kıl payı önde', 'Kimse tuvalete gitmeye cesaret edemiyor', '{t} ensede, {v} terliyor'],
  likt: ['Eşitlik! Hâkim terliyor', 'Henüz kimse haklı değil', 'Mahkeme ikiye bölündü'],
};
const NOTIS = ['Tanıklar birinin fısıldadığını söylüyor. Kimse fotoğraf vermek istemedi.', 'Teknik servise göre tokmak gayet iyi dayanıyor.', 'Bir paket cipsin kaybolduğu bildirildi.', 'Uzmanlara göre finali şans ve inat belirleyecek.', 'Hâkim kendi saçı hakkında yorum yapmayı reddediyor.', 'Bir ceket bulundu. Sahibi ortaya çıkmaya korkuyor.', 'İçeride hava: yüksek sıcaklık, yer yer itiraz.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Baskın!', x: 'Herkes telefonunu hemen masaya koysun. Sona kalan bir puan kaybeder.', hva: 'sp', p: -1 },
  { t: 'Ağırlaştırıcı sebepler', x: 'Sıradaki dava herkes için iki kat sayılır.', hva: 'dobbel' },
  { t: 'Uzlaşma', x: 'Mahkeme sonuncuya acıdı ve ona iki puan veriyor.', hva: 'auto', p: 2 },
  { t: 'Rüşvet', x: 'Herkesin hâkimi övmek için 20 saniyesi var. En iyisi bir puan alır.', hva: 'sp', p: 1 },
  { t: 'Göz kırpmama yarışı', x: 'Her ‹takımdan|taraftan› bir kişi seçin. Gözünü ilk kırpan kaybeder. Kazanan iki puan alır.', hva: 'side', p: 2 },
  { t: 'İsimsiz ihbar', x: 'Mahkemeye bir ihbar geldi. Bu gece en çok kimin hile yaptığında anlaşın. O kişi bir puan kaybeder.', hva: 'sp', p: -1 },
  { t: 'Yanlış alarm', x: 'Herkes ayağa kalkar, bir kez döner ve oturur. Sona kalan sıradaki davada tutuklu.', hva: 'arrest' },
  { t: 'Tanık koruma', x: 'Herkes on saniyede yer değiştirsin. İlk yerleşen ‹takım|kişi› bir puan alır.', hva: 'side', p: 1 },
  { t: 'Mahkeme müzik istiyor', x: 'İçinde “hak” veya “suç” geçen bir şarkıyı ilk söyleyen iki puan alır.', hva: 'sp', p: 2 },
  { t: 'Fotoğraflı delil', x: 'Herkes en masum yüzünü takınsın. En az inandırıcı olan bir puan kaybeder.', hva: 'sp', p: -1 },
  { t: 'Mahkemede sessizlik', x: 'Tokmak vurduktan sonra ilk konuşan bir puan kaybeder.', hva: 'sp', p: -1 },
  { t: 'Alkış ölçer', x: '‹Her takım|Herkes› beş saniye kendine tezahürat yapsın. En gürültülüsü bir puan alır.', hva: 'side', p: 1 },
];
