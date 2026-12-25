// Flere spørsmål: aha, barndom, hjemme og familiens krangler. Én linje per spørsmål:
// tema|nivå|spørsmål|fasit|gale;gale;gale|forklaring
for (const l of `
Visste du?|1|Hvilken del av kroppen vokser hele livet?|Ørene|Øynene;Tennene;Fingrene|Mest fordi brusken blir slappere
Visste du?|2|Hva var det første målte produktet som ble solgt med strekkode?|Tyggis|Melk;Brød;Cola|En pakke Wrigley’s i USA i 1974
Visste du?|2|Hvor mange noser har en snegle, om vi teller de små luktefølerne?|To par|Ingen;Én;Tolv|Det ene paret har også øyne på tuppen
Visste du?|1|Hva kan en hest gjøre som du ikke kan?|Sove stående|Nyse;Gjespe;Svette|Beina kan låses, så den ikke velter
Visste du?|2|Hvilket dyr kan ikke stikke ut tunga?|Krokodillen|Giraffen;Hunden;Kameleonen|Tunga sitter fast i bunnen av munnen
Visste du?|2|Hva er knekkebrød egentlig laget for?|Å holde seg lenge|Å feire bryllup;Å slanke seg;Å mate dyr|Tørt brød kunne lagres i måneder
Visste du?|2|Hvorfor har mange penner hull i hetta?|Så man får puste om den svelges|For å spare plast;Så blekket tørker;For pynt|Det er et sikkerhetskrav for små hetter
Visste du?|2|Hva er det lille ekstra hullet øverst på joggesko til?|Å låse lissene tettere|Lufting;Nøkkelring;Refleks|Knuten kalles ofte løperknute
Visste du?|3|Hvorfor er kumlokk som regel runde?|De kan ikke falle ned i hullet|De er billigst;De er lettest;Loven sier det|En rund skive har samme bredde alle veier
Visste du?|2|Hva viser den lille pila ved drivstoffmåleren i bilen?|Hvilken side tanklokket er på|Hvor full tanken er;At du bør snu;Nærmeste stasjon|
Visste du?|2|Hvorfor er flyvinduer runde i hjørnene?|Skarpe hjørner sprekker lettere|De er penere;Det gir mer lys;De er billigere|
Visste du?|1|Hva skjer med tida når du flyr rett vestover rundt jorda?|Du stiller klokka bakover|Du blir yngre;Klokka stopper;Ingenting endres|
Visste du?|2|Hvilken lyd lager en giraff om natta?|En lav nynning|Et brøl;Et bjeff;Den er alltid stum|Forskere har tatt opp nynningen i dyreparker
Visste du?|2|Hva gjør sjøotere for ikke å drive fra hverandre når de sover?|Holder hverandre i labbene|Sover på land;Biter i tang;Sover aldri|De kan også rulle seg inn i tare
Visste du?|2|Hvor mange tomler har en koala på hver framlabb?|To|Én;Ingen;Tre|Det gir godt grep i trærne
Visste du?|3|Hva het Google før det fikk navnet sitt?|BackRub|SearchMe;Yippee;WebCrawler|
Visste du?|2|Hvilken farge har solnedgangen på Mars?|Blå|Grønn;Rød;Gul|Det fine støvet slipper best gjennom blått lys mot sola
Visste du?|1|Hva er det vanligste etternavnet i Norge?|Hansen|Olsen;Nilsen;Berg|Johansen og Olsen følger rett bak
Visste du?|2|Hvilket dyr dreper flest mennesker hvert år?|Myggen|Haien;Slangen;Flodhesten|Fordi den sprer sykdommer som malaria
Visste du?|2|Hva heter prikken over bokstaven i på engelsk?|Tittle|Dotty;Speck;Pip|
Barndom|1|Hvilken farge har Pippis hår?|Rødt|Gult;Brunt;Svart|
Barndom|1|Hva heter apa til Pippi Langstrømpe?|Herr Nilsson|Lille Gubben;Fritjof;Kong Louie|Lille gubben er hesten
Barndom|1|Hvor sitter Emil når han har gjort en skøyerstrek?|I snekkerbua|I kjelleren;På loftet;I låven|
Barndom|1|Hva skårer Emil i Lønneberga ut hver gang han er straffet?|Tregubber|Fløyter;Båter;Skjeer|
Barndom|1|Hva bor Karius og Baktus i?|En tann|En sko;En kiste;En tannbørste|
Barndom|1|Hva heter byen der Kasper, Jesper og Jonatan bor utenfor?|Kardemomme by|Andeby;Blåfjell;Kjuttaviga|
Barndom|1|Hvem er politimester i Kardemomme by?|Bastian|Sørensen;Syversen;Tobias|
Barndom|2|Hva heter den strenge tanta i Kardemomme by?|Tante Sofie|Tante Berg;Tante Agate;Tante Olga|
Barndom|1|Hva tar man ikke fra andre, ifølge Kardemommeloven?|Man skal ikke plage dem|Man skal ikke skylde dem;Man skal ikke vekke dem;Man skal ikke spørre dem|Man skal ikke plage andre, man skal være grei og snill
Barndom|1|Hva slags dyr er Mikkel i Hakkebakkeskogen?|Rev|Bjørn;Mus;Hare|
Barndom|1|Hva synger Klatremus og er mest opptatt av?|Mat|Søvn;Penger;Snø|
Barndom|1|Hva slags fargede murstein bygger verdens mest solgte byggeleke?|Lego|Duplo-tog;Meccano;Brio|
Barndom|1|Hvor mange dverger bor sammen med Snøhvit?|Sju|Seks;Åtte;Tolv|
Barndom|1|Hva mistet Askepott på ballet?|En sko|En ring;En hanske;Et kjede|
Barndom|1|Hva legger prinsessen seg på når de tester om hun er ekte?|En ert|En stein;En ring;En nøtt|
Barndom|2|Hva heter hesten til Lucky Luke?|Jolly Jumper|Silver;Sletten;Rantanplan|Rantanplan er hunden
Barndom|2|Hva heter hunden til Tintin?|Terry|Idefix;Pluto;Laika|Milou på fransk
Barndom|1|Hva heter hunden til Obelix?|Idefix|Terry;Pluto;Rufus|
Barndom|1|Hva falt Obelix oppi da han var liten?|Gryta med trylledrikk|En brønn;En villsvinfelle;Sjøen|
Barndom|1|Hva heter katten som jager Jerry?|Tom|Pus;Sylvester;Garfield|
Barndom|1|Hvilken mat elsker katten Pusur?|Lasagne|Fisk;Pizza;Is|
Barndom|1|Hva heter onkelen til Ole, Dole og Doffen?|Donald|Skrue;Anton;Petter Smart|
Barndom|1|Hva bader Onkel Skrue i?|Penger|Champagne;Melk;Gullsand|I pengebingen
Barndom|2|Hva heter hjelperen til Petter Smart, med lyspære som hode?|Lille Hjelper|Lampen;Volt;Rolf|
Barndom|1|Hva slags dyr er Peppa Gris’ venn Suzy?|Sau|Katt;Kanin;Ponni|
Barndom|1|Hvem bor i en ananas på havets bunn?|Svampebob|Nemo;Patrick;Ariel|
Barndom|1|Hva jobber Brannmann Sam med?|Å slokke branner|Å fange tyver;Å kjøre tog;Å bake brød|
Barndom|1|Hva har Mummitrollet mest til felles med å se på?|En flodhest|En bjørn;En hund;En elefant|
Barndom|2|Hvem skapte Mummitrollet?|Tove Jansson|Astrid Lindgren;Elsa Beskow;Anne-Cath. Vestly|
Barndom|2|Hvem skrev om mormor og de åtte ungene?|Anne-Cath. Vestly|Thorbjørn Egner;Alf Prøysen;Inger Hagerup|
Barndom|2|Hvem skrev om Teskjekjerringa?|Alf Prøysen|Thorbjørn Egner;Astrid Lindgren;Roald Dahl|
Barndom|2|Hvem skrev om Charlie og sjokoladefabrikken?|Roald Dahl|J.K. Rowling;Enid Blyton;C.S. Lewis|Han var født i Wales av norske foreldre
Barndom|1|Hva sa man før at du måtte gjøre etter maten før du badet?|Vente en stund|Løpe en runde;Drikke melk;Pusse tennene|Det er ikke bevist at bading rett etter mat er farlig
Barndom|1|Hva er det motsatte av sisten når alle skal finnes?|Gjemsel|Stiv heks;Boksen går;Tikken|
Barndom|2|Hvilken leke fikk barn til å mate et digitalt kjæledyr på 90-tallet?|Tamagotchi|Furby;Game Boy;Pog|
Barndom|2|Hvilken liten skapning med store ører og øyne lærte «å snakke» på 90-tallet?|Furby|Tamagotchi;Teletubbies;Pikachu|
Barndom|1|Hvor mange Teletubbies er det?|Fire|Tre;Fem;Seks|
Barndom|2|Hva heter den gule av Teletubbiene?|Laa-Laa|Po;Dipsy;Tinky Winky|
Barndom|1|Hvilken farge har Postmann Pats bil?|Rød|Gul;Blå;Grønn|
Barndom|1|Hva heter katten til Postmann Pat?|Jens|Pus;Mons;Felix|Jess på engelsk
Barndom|2|Hva heter toget med ansikt på øya Sodor?|Thomas|Percy Jackson;Edvard;Tuffe|
Barndom|1|Hva er Byggmester Bobs svar på «Kan vi fikse det?»?|Ja, det kan vi!|Vi prøver;I morgen;Nei|
Hjemme|1|Hvor i kjøleskapet er det som oftest kaldest?|Nederst|Øverst;I døra;Midt i|Kald luft synker
Hjemme|2|Hva bør du ikke legge i mikrobølgeovnen?|Metall|Glass;Porselen;Papir|Det kan slå gnister
Hjemme|1|Hva tar du på en rødvinsflekk først, ifølge de fleste råd?|Papir som suger|Varmt vann;Olje;Mel|Trykk, ikke gni
Hjemme|2|Hva gjør bakepulver i kakedeigen?|Lager gassbobler|Gir smak;Holder på sukkeret;Farger kaka|Gassen er karbondioksid
Hjemme|2|Hva er hovedforskjellen på natron og bakepulver?|Bakepulver har også syre|Natron er dyrere;Natron er et mel;Ingen forskjell|
Hjemme|1|Hva er tegnet på en vaskelapp som viser et kar med en hånd i?|Håndvask|Kaldvask;Ikke vask;Rens|
Hjemme|2|Hva betyr en trekant med kryss over på vaskelappen?|Ikke bruk blekemiddel|Ikke stryk;Ikke tørk;Ikke vask|
Hjemme|2|Hvilken sokk forsvinner i vaskemaskinen?|Ingen vet|Alltid den venstre;Den hvite;Den dyreste|Mange havner i dynetrekket eller bak maskinen
Hjemme|1|Hvor mange desiliter er det i en liter?|10|100;8;12|
Hjemme|1|Hvor mange teskjeer går det i én spiseskje?|3|2;4;5|En teskje er 5 ml og en spiseskje 15 ml
Hjemme|2|Hvor mange grader regnes som nok for å koke egg hardt i vann?|100|70;140;200|Egg tar cirka ti minutter
Hjemme|1|Hva skal du ringe ved brann i Norge?|110|112;113;911|112 er politi og 113 er ambulanse
Hjemme|1|Hvilket nummer er ambulansen?|113|110;112;116|
Hjemme|2|Hvor ofte bør du teste røykvarsleren, ifølge vanlige råd?|Hver måned|Hvert år;Hver dag;Hvert femte år|1. desember er Røykvarslerens dag
Hjemme|2|Når er Røykvarslerens dag?|1. desember|1. november;24. desember;1. januar|
Hjemme|1|Hvor kaster du en gammel mobil?|Som elektrisk avfall|I restavfall;I plast;I papir|Butikker som selger dem, må ta dem imot
Hjemme|2|Hva slags avfall er en pizzaeske med mye fett?|Restavfall|Papp;Plast;Metall|Ren papp kan gå i papiret. Noen steder er reglene andre
Hjemme|2|Hva er dampen fra kokende vann laget av?|Bittesmå vanndråper|Røyk;Luft;Hydrogen|Selve vanndampen er usynlig
Hjemme|2|Hvorfor gråter du når du kutter løk?|Løken slipper en gass|Den lukter vondt;Saften spruter;Du puster for fort|Gassen blir til en svak syre i øynene
Hjemme|1|Hva får poteter til å bli grønne?|Lys|Kulde;Vann;Salt|Kast grønne poteter, de kan ha for mye solanin
Hjemme|2|Hva gjør at vaskemaskinen kan ta kverken på ullgenseren?|Varme og gnidning|Såpe;For lite vann;Mørke|Fibrene toves
Hjemme|2|Hvor mange sider har en vanlig blyant?|Seks|Fire;Åtte;Ti|Da triller den ikke så lett av bordet
Hjemme|1|Hva står WC for?|Water closet|Wash corner;White cabin;Wet chamber|
Hjemme|3|Hva står DVD opprinnelig for?|Digital video disc|Double video disc;Data view disc;Dual volume disc|Senere også digital versatile disc
Hjemme|2|Hva er 180 grader i en komfyr med fahrenheit?|Cirka 356|Cirka 280;Cirka 450;Cirka 200|
Mat og drikke|1|Hva er sjokolade laget av?|Kakaobønner|Kaffebønner;Nøtter;Karamell|
Mat og drikke|2|Hva er forskjellen på grønne og svarte oliven?|Hvor modne de er|Hvilket tre de vokser på;Om de er vasket;Hvilket land|
Mat og drikke|2|Hva er rosa pepper laget av?|Bær|Peppermynte;Rødbeter;Reker|De er ikke ekte pepper
Mat og drikke|2|Hvor kommer kanel fra?|Barken på et tre|En rot;Et frø;En blomst|
Mat og drikke|2|Hva er kaviar egentlig?|Rogn fra stør|Reker;Fiskelever;Alger|Kaviar på tube er av torskerogn
Mat og drikke|1|Hva må til for at popkorn popper?|Vann inni kornet|Olje utenpå;Salt;Luft|Vannet blir til damp og sprenger skallet
Mat og drikke|2|Hva er gelatin vanligvis laget av?|Hud og bein fra dyr|Tang;Mais;Sukker|
Mat og drikke|2|Hvilken frukt har frøene på utsiden?|Jordbær|Bringebær;Kiwi;Blåbær|De små prikkene er egentlig nøtter
Mat og drikke|2|Hva blir melk til hvis du pisker fløte for lenge?|Smør|Ost;Yoghurt;Is|
Mat og drikke|2|Hvilken ost har hull på ordentlig?|Emmentaler|Brie;Feta;Mozzarella|Bakterier lager gassen
Mat og drikke|1|Hva er en rosin?|En tørket drue|En tørket plomme;Et tørket bær;En liten dadel|
Mat og drikke|1|Hva er en sviske?|En tørket plomme|En tørket drue;En tørket aprikos;En tørket fiken|
Mat og drikke|2|Hvilket krydder gir karri den gule fargen?|Gurkemeie|Safran;Ingefær;Sennep|
Mat og drikke|2|Hva er wasabien på mange sushirestauranter egentlig?|Pepperrot med farge|Avokado;Grønn chili;Ertestuing|Ekte wasabi er dyr og taper smak fort
Mat og drikke|2|Hvilken by har gitt navn til pizzaen Margherita sitt hjemsted?|Napoli|Roma;Milano;Venezia|
Mat og drikke|2|Hva betyr «al dente»?|Til tannen|Til tallerkenen;Med salt;Kokt mykt|Pastaen skal ha litt motstand
Mat og drikke|1|Hva heter kjøttkaker på svensk?|Köttbullar|Köttkakor;Frikadeller;Karbonader|
Mat og drikke|2|Hva er forskjellen på majones og aioli?|Hvitløk|Sukker;Sennep;Rømme|
Mat og drikke|2|Hvilken drikk ble først solgt av en apoteker i Atlanta?|Coca-Cola|Pepsi;Sprite;Red Bull|John Pemberton i 1886
Norge|1|Hva heter flaggdagen 17. mai også?|Grunnlovsdagen|Frigjøringsdagen;Unionsdagen;Olsok|
Norge|2|Hva feirer vi 8. mai?|Frigjøringsdagen|Grunnloven;Sankthans;Unionsoppløsningen|
Norge|2|Hvilket år ble Norge fritt fra unionen med Sverige?|1905|1814;1945;1884|
Norge|1|Hva står på baksiden av den norske brødskiven i utlandet, altså vår mest kjente ost?|Brunost|Norvegia;Jarlsberg;Gamalost|
Norge|2|Hva laget Erik Rotheim som fortsatt står på badet ditt?|Sprayboksen|Hårføneren;Tannkremtuben;Vekta|Han tok patent i 1920-årene
Norge|2|Hvem oppfant ostehøvelen?|Thor Bjørklund|Sam Eyde;Christian Birkeland;Ole Evinrude|En snekker fra Lillehammer
Norge|3|Hvem oppfant bindersen med norsk patent?|Johan Vaaler|Thor Bjørklund;Erik Rotheim;Kristian Birkeland|Den vi bruker i dag, har en annen form
Norge|2|Hvilken norsk by brant og ble bygd opp i jugendstil?|Ålesund|Molde;Bodø;Kristiansund|Bybrannen var i 1904
Norge|2|Hvilken by kalles Nordens Paris?|Tromsø|Bergen;Ålesund;Bodø|
Norge|1|Hvilken norsk by er kjent for sju fjell?|Bergen|Tromsø;Trondheim;Molde|
Norge|2|Hvilket dyr står på riksvåpenet?|Løven|Bjørnen;Ørnen;Elgen|Den holder en øks
Norge|2|Hva står på baksiden av 20-kroningen, over et vikingtema?|Et norrønt skipsmotiv|En elg;Et fjell;Slottet|Forsiden har kongen
Norge|3|Hva heter verdens lengste veitunnel?|Lærdalstunnelen|Ryfylketunnelen;Gotthardtunnelen;Mælefjelltunnelen|24,5 kilometer
Norge|2|Hvor ligger Norges sørligste fastlandspunkt?|Lindesnes|Mandal;Kristiansand;Farsund|
Norge|2|Hva heter den norske øya nær Afrikas sørspiss, helt alene i havet?|Bouvetøya|Jan Mayen;Bjørnøya;Hopen|
Norge|1|Hva heter kongeparet i Norge i 2026?|Harald og Sonja|Olav og Märtha;Haakon og Maud;Haakon og Mette-Marit|
Norge|2|Hvilken stein er Norges nasjonalstein?|Larvikitt|Marmor;Skifer;Thulitt|
Norge|2|Hvilken fisk går fra havet og opp i elva for å gyte?|Laksen|Torsken;Makrellen;Seien|
Norge|1|Hva kalles det når sola er oppe hele natta?|Midnattssol|Polarnatt;Nordlys;Blåtime|
Norge|1|Hva kalles det når sola ikke kommer opp på hele dagen?|Mørketid|Midnattssol;Solverv;Skumring|
Dyr|1|Hva kalles ungen til en rev?|Valp|Kalv;Killing;Kje|
Dyr|2|Hva kalles ungen til en geit?|Kje|Lam;Kalv;Føll|
Dyr|2|Hva kalles ungen til en gås?|Gåsunge|Kylling;Kje;Killing|
Dyr|2|Hvilket dyr sover med ett øye åpent?|Delfinen|Bjørnen;Kua;Kaninen|Halve hjernen sover om gangen
Dyr|1|Hva spiser en panda nesten hele dagen?|Bambus|Fisk;Bær;Gress|
Dyr|2|Hvor mange mager har et sjøstjerne-måltid utenfor seg selv?|Én, den vrenger den ut|Ingen;Åtte;Fem|Sjøstjerna kan fordøye maten utenfor kroppen
Dyr|2|Hvilken fugl kan fly baklengs?|Kolibrien|Falken;Ugla;Svalen|
Dyr|2|Hvilket landdyr er raskest på korte strekninger?|Geparden|Løven;Antilopen;Hesten|
Dyr|2|Hvilken fugl er raskest når den stuper?|Vandrefalken|Kongeørna;Svalen;Albatrossen|Over 300 kilometer i timen
Dyr|1|Hva bygger en bever?|En demning|Et reir;En tunnel;En tue|
Dyr|2|Hvor sitter smakssansen til en sommerfugl?|I føttene|I vingene;I antennene;I magen|
Dyr|2|Hvilket pattedyr legger egg?|Nebbdyret|Pinnsvinet;Beltedyret;Oteren|Maurpiggsvin gjør det også
Dyr|2|Hva er spesielt med tennene til en kanin?|De vokser hele livet|De er blå;Den har ingen;De faller ut hvert år|
Dyr|1|Hva gjør bjørnen om vinteren?|Går i hi|Flytter sørover;Skifter til hvit pels;Fisker mer|
Dyr|2|Hvilken farge har tunga til en giraff?|Mørk, nesten svart|Rosa;Gul;Grønn|Kanskje som solbeskyttelse
Dyr|2|Hva gjør en opossum når den blir skikkelig redd?|Later som den er død|Synger;Løper baklengs;Skifter farge|
Dyr|2|Hvilket dyr lever som regel lengst av disse?|Grønlandshaien|Elefanten;Skilpadden;Papegøyen|Den kan trolig bli flere hundre år
Kroppen|1|Hvor mange tenner har en voksen med visdomstenner?|32|28;30;36|
Kroppen|2|Hva skjer i kroppen når du får hikke?|Mellomgulvet trekker seg sammen|Magen snur seg;Lungene tømmes;Hjertet hopper|
Kroppen|2|Hvorfor blir fingrene rynkete i badekaret?|Nervene trekker årene sammen|Huden suger seg full som en svamp;Såpa tørker dem;De fryser|Det kan gi bedre grep i vann
Kroppen|2|Hva er knekkelyden i fingrene?|Gassbobler|Bein som gnisser;Sener som ryker;Brusk som sprekker|Boblene er i leddvæska
Kroppen|2|Hvilken sans er sterkest knyttet til minner?|Lukt|Syn;Hørsel;Smak|
Kroppen|2|Hvor mange muskler trenger du minst for å smile, ifølge myten som ikke stemmer helt?|Det finnes ikke ett svar|7;17;43|Det kommer an på smilet
Kroppen|2|Når på døgnet er du høyest?|Om morgenen|Om kvelden;Midt på dagen;Alltid likt|Ryggen presses sammen i løpet av dagen
Kroppen|1|Hva heter beinet du slår når du får støt i albuen?|Ingen, det er en nerve|Morsomhetsbeinet;Spolebeinet;Kragebeinet|Du treffer ulnarisnerven
Naturfag|2|Hvorfor er himmelen blå?|Blått lys spres mest i lufta|Havet speiler seg;Ozon er blått;Rommet er blått|
Naturfag|2|Hva er is i forhold til vann?|Lettere|Tyngre;Like tungt;Flytende luft|Derfor flyter isfjell
Naturfag|2|Hva er det mest av i lufta?|Nitrogen|Oksygen;Karbondioksid;Hydrogen|78 prosent
Naturfag|2|Hvor lang tid bruker lyset fra sola til jorda?|Cirka åtte minutter|Ett sekund;En time;Et døgn|
Naturfag|2|Hva faller fortest i et rom uten luft, en hammer eller en fjær?|De faller like fort|Hammeren;Fjæra;Ingen faller|Det ble vist på månen i 1971
Naturfag|1|Hva trekker en magnet på?|Jern|Gull;Tre;Aluminium|
Naturfag|2|Hvilken kokk er kaldest, om vi snakker om vann på Mount Everest?|Vannet koker ved lavere temperatur|Vannet koker aldri;Vannet koker ved 120 grader;Vannet fryser først|Rundt 70 grader
Naturfag|2|Hva er lyn?|Elektrisk utladning|Brennende gass;Solskinn i skyer;Friksjon mellom stjerner|
Verdensrommet|1|Hvilken planet er nærmest sola?|Merkur|Venus;Mars;Jorda|
Verdensrommet|1|Hvilken planet er størst i solsystemet?|Jupiter|Saturn;Neptun;Jorda|
Verdensrommet|2|Hvorfor lukter det brent når astronauter kommer inn fra rommet?|Ingen vet helt sikkert|De har brent seg;Motoren;Maten|Mange beskriver lukta som brent metall
Verdensrommet|2|Hvor mange minutter bruker romstasjonen rundt jorda?|Cirka 90|Cirka 10;Cirka 600;Cirka 1440|De ser rundt 16 soloppganger i døgnet
Verdensrommet|2|Hva het hunden som ble sendt ut i rommet i 1957?|Laika|Belka;Strelka;Sputnik|
Verdensrommet|2|Hva skjer med fotsporene på månen?|De blir liggende veldig lenge|De blåser bort;De regner bort;De fryser til is|Det er verken vind eller regn der
Spill|1|Hvor mange ruter har et sjakkbrett?|64|32;81;100|
Spill|1|Hvilken brikke kan hoppe over andre i sjakk?|Springeren|Løperen;Tårnet;Dronninga|
Spill|1|Hva er summen av to motsatte sider på en terning?|7|6;8;Det varierer|
Spill|2|Hvor mange kort er det i en kortstokk uten jokere?|52|48;50;54|
Spill|1|Hva heter gatene man helst vil eie i Monopol i Norge?|Rådhusplassen og Ullevål hageby|Karl Johan og Storgata;Grensen og Majorstua;Bogstadveien og Aker brygge|
Spill|2|Hvem er mistenkt i spillet Cluedo med gult navn?|Oberst Sennep|Professor Plomme;Frøken Rød;Pastor Grønn|
Spill|1|Hva roper du når du har ett kort igjen?|Uno|Bingo;Yatzy;Sjakk|
Spill|1|Hvor mange like må du ha for å få yatzy?|Fem|Tre;Fire;Seks|
Spill|2|Hva heter det når du ikke kan flytte i sjakk, men heller ikke står i sjakk?|Patt|Matt;Rokade;Gambit|
Sport|1|Hvor mange spillere har et ishockeylag på isen, med målvakt?|Seks|Fem;Sju;Elleve|
Sport|1|Hvor mange poeng gir en seier i fotballserien?|Tre|To;Én;Fire|
Sport|2|Hvor langt er et maratonløp?|42 195 meter|40 000 meter;42 000 meter;45 000 meter|
Sport|2|Hva heter poengene 40–40 i tennis?|Deuce|Love;Ace;Match|
Sport|1|Hvilken farge har kortet som sender deg ut i fotball?|Rødt|Gult;Svart;Blått|
Sport|2|I hvilken idrett bruker man begrepet «birdie»?|Golf|Badminton;Dart;Bowling|
Sport|2|Hva er høyeste poengsum med tre piler i dart?|180|150;300;501|
Sport|2|Hvilken norsk løper kaller vi ofte «skidronninga»?|Marit Bjørgen|Therese Johaug;Bente Skari;Grete Waitz|
Musikk|1|Hvor mange strenger har en fiolin?|Fire|Fem;Seks;Tre|
Musikk|1|Hvilket band sang «Take On Me»?|a-ha|Roxette;ABBA;Europe|
Musikk|1|Fra hvilket land kommer ABBA?|Sverige|Danmark;Norge;Finland|
Musikk|2|Hva heter de fire i Beatles til fornavn?|John, Paul, George og Ringo|John, Paul, Mick og Keith;Freddie, Brian, Roger og John;Robin, Barry, Maurice og Andy|
Musikk|2|Hvilken artist het egentlig Farrokh Bulsara?|Freddie Mercury|Elton John;David Bowie;Prince|
Musikk|2|Hvilket instrument spiller Ole Bull i musikkhistoria?|Fiolin|Piano;Fløyte;Cello|
Film og serier|1|Hva heter snømannen i Frost?|Olaf|Sven;Kristoffer;Hans|
Film og serier|1|Hva slags fisk er Nemo?|Klovnefisk|Gullfisk;Hai;Laks|
Film og serier|1|Hva heter cowboyen i Toy Story?|Woody|Buzz;Rex;Andy|
Film og serier|1|Hvilken farge har lyssverdet til Darth Vader?|Rødt|Blått;Grønt;Lilla|
Film og serier|2|Hva heter hovmesteren til Batman?|Alfred|Jarvis;Robin;Gordon|
Film og serier|1|Hva heter byen der familien Simpson bor?|Springfield|Shelbyville;South Park;Quahog|
Film og serier|2|Hva heter kafeen i Friends?|Central Perk|Monk’s;MacLaren’s;Moe’s|
Film og serier|2|Hvilket fag underviste Walter White i?|Kjemi|Fysikk;Matte;Biologi|
Film og serier|1|Hva heter skurken i Løvenes konge?|Scar|Mufasa;Zazu;Rafiki|
Film og serier|2|Hva slags bil er tidsmaskinen i Tilbake til fremtiden?|DeLorean|Ferrari;Mustang;Porsche|
Jul|1|Hva heter filmen der Kevin er igjen hjemme alene i jula?|Alene hjemme|Julefeber;Elf;Grinchen|
Jul|1|Hva har julenissen tradisjonelt sekken full av?|Gaver|Ved;Kull;Mat|
Jul|2|Hvilket mål er mest brukt til å steke ribba etter?|Vekta på ribba|Hvor gammel grisen er;Hvor mange gjester;Hvor lang ribba er|
Jul|1|Hva sier vi mellom jul og nyttår?|God romjul|God advent;God påske;Godt nyttår|
Jul|2|Hvilken dag er tredje juledag?|27. desember|26. desember;28. desember;25. desember|
Jul|2|Når er tjuendedag jul i Norge?|13. januar|6. januar;20. januar;1. januar|Da er det vanlig å kaste ut treet
Jul|2|Hva heter juletredansen der dere går rundt en grønn busk?|Så går vi rundt om en enebærbusk|Å jul med din glede;Musevisa;På låven sitter nissen|
Jul|1|Hva skal det være i risgrøten på julaften?|En mandel|En rosin;Et egg;En mynt|Den som finner den, får marsipangris
Jul|2|Hva heter nissen på låven sin fiende?|Rottene|Musene;Kattene;Haren|De danser for ham med grøt i vente
Jul|1|Hva slags tre er vanligst som juletre i Norge?|Edelgran|Bjørk;Lerk;Einer|Mange har også vanlig gran eller furu
Jul|2|Hva er marsipan laget av?|Mandler og sukker|Egg og mel;Hasselnøtter og melk;Kokos og smør|
Jul|2|Hvilken frukt med nellik i er en vanlig julepynt?|Appelsin|Eple;Sitron;Pære|
Jul|2|Hva heter drikken gløgg på tysk julemarked?|Glühwein|Eiswein;Apfelwein;Rotkraut|
Rart|2|Hva er verdensrekorden i å la være å blunke målt i?|Minutter|Timer;Dager;Sekunder|Ikke prøv, det er ubehagelig
Rart|1|Hvor mange bein har en trebent krakk mer enn en stol?|Én færre|Én mer;To mer;Like mange|
Rart|2|Hva samlet mange kontorer opprinnelig på i «papirkurven»?|Papir|Epleskrotter;Blekk;Støv|
Rart|2|Hva er et pinnsvin på engelsk, direkte oversatt?|Hekkegris|Spissmus;Piggkatt;Nålball|Hedgehog
Rart|2|Hva er «skilpadde» direkte oversatt fra tysk Schildkröte?|Skjoldpadde|Steinfrosk;Panserfisk;Treg katt|
Rart|2|Hva betyr det svenske ordet «rolig»?|Morsom|Stille;Trøtt;Kjedelig|
Rart|2|Hva heter støvsuger på tysk, direkte oversatt?|Støvsuger|Gulvspiser;Smussvinder;Teppegris|Staubsauger
Rart|2|Hva betyr islandsk «tölva», datamaskin, omtrent?|Tallspåkvinne|Lysboks;Tenkeskap;Regnevogn|Laget av tall og volve
Tall og mål|1|Hvor mange sekunder er det i et kvarter?|900|600;1500;450|
Tall og mål|1|Hvor mange dager er det i et skuddår?|366|365;364;367|
Tall og mål|2|Hvor mange timer er det i en uke?|168|144;186;196|
Tall og mål|1|Hvor mange er et dusin?|12|10;20;6|
Tall og mål|1|Hvor mange er et snes?|20|12;24;60|
Tall og mål|2|Hvor mange nuller er det i en milliard?|9|6;12;10|
Tall og mål|2|Hvor mange kanter har en stoppskiltplate?|Åtte|Seks;Ti;Fire|
Historie|2|Hva brukte romerne til å vaske klær, blant annet?|Urin|Vin;Melk;Olivenolje|Ammoniakken løste fett
Historie|2|Hvem var først på Sydpolen?|Roald Amundsen|Robert Scott;Fridtjof Nansen;Ernest Shackleton|14. desember 1911
Historie|2|Hva hvilte vikingene hodet mot når de gredde håret?|Ingenting spesielt, men de hadde kam|De barberte alt;De hadde hjelm;De klippet hverandre med øks|Kammer er et vanlig funn fra vikingtida
Historie|2|Hva ble Titanic kalt før forliset?|Så godt som usynkelig|Det raske skipet;Spøkelsesskipet;Dronninga av Oslo|
Historie|2|Hvor mange år varte hundreårskrigen?|116|100;99;130|
Historie|2|Hvilken frukt sies det at Newton så falle?|Et eple|En pære;En appelsin;En plomme|
Biler|1|Hvilket bilmerke har fire ringer?|Audi|BMW;Opel;Toyota|
Biler|1|Hvilket bilmerke har en stjerne i en sirkel?|Mercedes-Benz|Subaru;Citroën;Volvo|
Biler|2|Hva betyr Volvo på latin?|Jeg ruller|Jeg flyr;Styrke;Vogn|
Biler|1|Fra hvilket land kommer Volvo?|Sverige|Tyskland;Norge;Finland|
Biler|2|Hva er fartsgrensa i tettbygd strøk i Norge når ikke noe annet er skiltet?|50|40;60;30|
Biler|2|Hvilken form har vikepliktskiltet?|Trekant med spissen ned|Trekant med spissen opp;Åttekant;Sirkel|
Penger|1|Hvilken mynt bruker de i Danmark?|Krone|Euro;Pund;Mark|
Penger|2|Hvilken mynt bruker de i Japan?|Yen|Yuan;Won;Baht|
Penger|2|Hvor mange øre er det i en krone?|100|10;50;1000|Vi har ikke øremynter lenger
Teknologi|1|Hva står USB-en for å bli satt inn på, ifølge alle?|Tredje forsøk|Første forsøk;Andre forsøk;Aldri|
Teknologi|2|Hva står PC for?|Personal computer|Private code;Power center;Program control|
Teknologi|2|Hva står PDF for?|Portable Document Format|Print Data File;Public Digital Form;Page Design Format|
Teknologi|1|Hva heter roboten som svarer når du sier «Hey Google»?|Google Assistent|Siri;Alexa;Cortana|
`.trim().split('\n')) { const [t, n, q, a, g, om] = l.split('|'); QUIZ.push([t, +n, q, a, om || '', g.split(';')]); }

// Dårlige eller uklare linjer tas ut her, så de aldri vises
const UT = ['Hvor mange noser har en snegle', 'Hva var det første målte produktet', 'Hvor mange mager har et sjøstjerne', 'Hva mistet', 'Hva brukte romerne til å vaske klær', 'Hvilken by har gitt navn til pizzaen', 'Hva tar man ikke fra andre', 'Hva slags fargede murstein', 'Hva har Mummitrollet', 'Hva står på baksiden av den norske', 'Hva står på baksiden av 20-kroningen', 'Hvilken kokk er kaldest', 'Hvor mange muskler trenger du minst', 'Hva samlet mange kontorer', 'Hva er verdensrekorden i å la', 'Hvor mange bein har en trebent', 'Hva hvilte vikingene', 'Hva er tegnet på en vaskelapp som', 'Hva heter nissen på låven', 'Hva heter juletredansen', 'Hva synger Klatremus', 'Hvilket mål er mest brukt til å steke', 'Hva er kaviar', 'Hvilket instrument spiller Ole Bull', 'Hva er det motsatte av sisten', 'Hvor mange grader regnes som nok', 'Hvorfor lukter det brent', 'Hva heter prikken', 'Hva heter katten til Postmann Pat', 'Hva heter den norske øya nær', 'Hvem er mistenkt i spillet Cluedo', 'Hva heter kongeparet', 'Hvilken norsk løper kaller vi ofte', 'Hva sa man før at du', 'Hva står USB-en', 'Hva heter roboten som svarer'];
for (let i = QUIZ.length - 1; i >= 0; i--) if (UT.some(u => QUIZ[i][2].startsWith(u) && !(u === 'Hva mistet' && QUIZ[i][2].includes('Askepott')))) QUIZ.splice(i, 1);

PASTAND.push(['Du kan se ditt eget nesebein hele tida, men hjernen skjuler det',true,'Lukk ett øye, så ser du nesa'],['Glass er en væske som renner sakte',false,'Gamle vinduer er tykke nederst fordi de ble laget slik'],['Det finnes flere mulige kortstokk-rekkefølger enn atomer på jorda',true,'Så hver gode stokking er trolig ny'],['Ananas vokser på trær',false,'De vokser på en plante nede ved bakken'],['En hane kan leve lenge med hodet av',false,'Én hane i USA klarte det i 18 måneder, fordi hjernestammen var igjen, men det er et særtilfelle'],['Vikingene kom til Amerika før Columbus',true,'Rundt fem hundre år før'],['Mennesket har bare fem sanser',false,'Vi har også balanse, temperatur og flere til'],['Vann leder strøm dårlig når det er helt rent',true,'Det er saltene i vannet som leder'],['Kaffe lages av bønner',false,'Kaffebønner er egentlig frø'],['Epler flyter i vann',true,'En fjerdedel av eplet er luft'],['Det er kaldere på Sydpolen enn på Nordpolen',true,'Sydpolen ligger høyt oppe på land'],['Tennisballer har alltid vært gule',false,'De ble gule på 1970-tallet for å synes på TV'],['En fluesopp er alltid rød',false,'Det finnes hvite, grønne og brune'],['Månen har sitt eget lys',false,'Den speiler lyset fra sola'],['En fem år gammel hund er like gammel som en 35-åring',false,'Hunder eldes fort først, og så saktere'],['Snø er egentlig gjennomsiktig',true,'Den ser hvit ut fordi lyset spres i krystallene'],['Det er flere saltvannsdråper enn ferskvannsdråper på jorda',true,'Rundt 97 prosent er saltvann'],['Rosa er en farge i regnbuen',false,'Den lages av rødt og lyst'],['Papir kan brettes i to så mange ganger du vil',false,'Med et vanlig ark stopper det rundt sju'],['Bier dør når de stikker et menneske',true,'Gjelder honningbier. Veps kan stikke flere ganger'],['Kua må stå for å sove',false,'Den legger seg for å sove dypt'],['Lyn kan slå opp fra bakken',true,'Det skjer særlig fra høye bygninger'],['Sola er gul i verdensrommet',false,'Den er hvit når vi ser den uten luft imellom'],['Norge har delt ut skiheiser i Sahara',false,'Men de har faktisk skiheis innendørs i Dubai'],['Det bor flere sauer enn mennesker på New Zealand',true,'Rundt fire til fem per innbygger'],['Et kvinnehjerte slår i snitt litt fortere enn et mannshjerte',true,'Hjertet er som regel litt mindre'],['Pingviner har knær',true,'De er bare gjemt under fjærene'],['Oransje fikk navnet etter frukten',true,'Fargen het rødgul før appelsinene kom'],['En trekant kan ha to rette vinkler',false,'Ikke på et flatt ark'],['Norges nest største by er Trondheim',false,'Det er Bergen'],['Fisker kan drukne',true,'Uten oksygen i vannet kveles de'],['Blåhvalens tunge kan veie like mye som en elefant',true,''],['Ostehøvelen er en dansk oppfinnelse',false,'Den er norsk'],['Kaninen er større enn haren',false,'Haren er som regel størst'],['Ålen blir født i Sargassohavet',true,'Der svømmer den europeiske ålen for å gyte'],['Hårete edderkopper er insekter',false,'De har åtte bein. Insekter har seks'],['Svenskene har høyrekjøring fordi de byttet på én natt',true,'Dagen H i 1967'],['Finland har flere badstuer enn biler',false,'Det sies ofte, men bilene er flere. Badstuene er likevel over to millioner']);
// Samme påstand skal ikke finnes to ganger i ulik drakt
{ const lik = ['Napoleon var uvanlig lav|', 'Vikingene hadde horn på hjelmene', 'Lynet slår aldri ned to ganger', 'Du kan se Den kinesiske mur', 'Oksen blir sint', 'Einstein strøk i matte på', 'Vi bruker bare ti prosent', 'Du kan ikke slikke']; for (let i = PASTAND.length - 1; i >= 0; i--) if (lik.some(x => x.endsWith('|') ? PASTAND[i][0] === x.slice(0, -1) : PASTAND[i][0].startsWith(x))) PASTAND.splice(i, 1); const s = new Set(); for (let i = 0; i < PASTAND.length; i++) if (s.has(PASTAND[i][0])) PASTAND.splice(i--, 1); else s.add(PASTAND[i][0]); PASTAND.splice(PASTAND.findIndex(p => p[0].startsWith('Norge har delt ut skiheiser')), 1); PASTAND.splice(PASTAND.findIndex(p => p[0].startsWith('Hårete edderkopper')), 1); }

TALL.push(['Hvor mange trapper er det opp til toppen av Eiffeltårnet?',1665,'trinn','Besøkende får bare gå til andre etasje','Steder og severdigheter'],['Hvor mange kilometer er det fra Oslo til Nordkapp på vei?',1900,'km','Omtrent, litt etter hvilken rute du velger','Norge'],['Hvor mange dager varer det fra første til siste luke i julekalenderen?',24,'dager','','Jul'],['Hvor mange noter er det på et piano, svarte og hvite?',88,'tangenter','','Musikk'],['Hvor mange minutter varer en håndballkamp for voksne?',60,'minutter','To omganger på 30 minutter','Sport'],['Hvor mange kilo veier en voksen elgokse, omtrent?',450,'kilo','De største kan bli enda tyngre','Dyr'],['Hvor mange meter er Galdhøpiggen?',2469,'meter','','Norge'],['Hvilket år kom den første Harry Potter-boka?',1997,'','','Bøker'],['Hvor mange bein har en voksen i kroppen?',206,'bein','En nyfødt har rundt 300','Kroppen'],['Hvor mange dager bruker månen rundt jorda?',27,'dager','27,3 dager','Verdensrommet'],['Hvor mange land har kyst mot Middelhavet, omtrent?',21,'land','','Geografi'],['Hvor mange prikker er det til sammen på en terning?',21,'prikker','','Spill'],['Hvor mange kjøttkaker selger ingen vet, men hvilket år åpnet det første IKEA-varehuset?',1958,'','I Älmhult','Merkevarer'],['Hvilket år kom den første iPhonen?',2007,'','','Teknologi'],['Hvilket år ble NRKs første faste TV-sending offisielt åpnet?',1960,'','','Norsk TV'],['Hvor mange ruter er det på et sjakkbrett?',64,'ruter','','Spill'],['Hvor mange grader varmt er det omtrent i en badstue?',80,'grader','','Kroppen'],['Hvor mange dager er det fra 1. januar til 17. mai, i et vanlig år?',136,'dager','','Tall og mål'],['Hvor mange kilometer i timen kan en vandrefalk stupe?',320,'km/t','Noen er målt enda raskere','Dyr'],['Hvor gammel ble den eldste personen vi sikkert vet om?',122,'år','Jeanne Calment fra Frankrike','Rekorder']);
TALL.splice(TALL.findIndex(x => x[0].startsWith('Hvor mange kjøttkaker')), 1); { const s = new Set(); for (let i = 0; i < TALL.length; i++) if (s.has(TALL[i][0])) TALL.splice(i--, 1); else s.add(TALL[i][0]); }

HINT.push(['Støvsuger',['Jeg er alltid sulten, men blir aldri mett','Katten hater meg','Jeg bor i et skap','Jeg bråker når jeg spiser','Jeg gjør teppet rent']],['Brunost',['Jeg er egentlig ikke en ekte ost, sier noen','Turister er skeptiske til meg','Jeg brant i en tunnel i 2013','Jeg skal høvles','Jeg er brun og ligger på vaffelen']],['Tannlegen',['Du ser på taket når du er hos meg','Jeg stiller spørsmål du ikke kan svare på','Jeg har en stol som kan vippes','Jeg har et lite bor','Jeg teller hull']],['Sola',['Jeg er åtte lysminutter unna','Alle planeter danser rundt meg','Jeg er en stjerne','Ikke se rett på meg','Jeg står opp hver morgen']],['Elg',['Jeg kan svømme i flere kilometer','Tyske turister leter etter meg','Jeg har mitt eget veiskilt','Jeg kalles skogens konge','Jeg har gevir']],['Heisen',['Folk blir stille inne i meg','Jeg har speil og knapper','Jeg går opp og ned hele dagen','Noen er redde for å bli sittende fast i meg','Du slipper trappa når jeg virker']],['Fjernkontroll',['Jeg forsvinner når du trenger meg','Jeg finnes ofte i sofaen','Den som har meg, bestemmer','Jeg trenger to batterier','Jeg skifter kanal']],['Pinnsvin',['Jeg ruller meg sammen når jeg er redd','Jeg sover hele vinteren','Jeg er ute om natta','Melk gjør meg syk','Jeg har tusenvis av pigger']],['Island',['Jeg har flere sauer enn folk','Etternavnene slutter ofte på son eller dottir','Bjørk kommer herfra','Varmt vann spruter opp av bakken','Hovedstaden min er Reykjavik']],['Fotball',['Jeg blir sparket på jobb','Alle løper etter meg','Jeg kan være verdt millioner i et nett','Bare én på laget får ta på meg med hendene','Kampen varer i 90 minutter']],['Donald Duck',['Jeg går uten bukse','Jeg mister ofte tålmodigheten','Bilen min har nummer 313','Jeg passer tre nevøer','Onkelen min er veldig rik']],['Vaskemaskin',['Jeg går rundt i sirkler på jobben','Jeg får skylda når noe forsvinner','Jeg liker såpe','Jeg rister mest på slutten','Sokkene dine har vært inni meg']]);
FELLES.push([['Melketenner','Hår','Lauvtrær','Batteriet'],'Noe man mister eller som går tomt'],[['Snø','Sukker','Salt','Hvitveis'],'Ting som er hvite'],[['Bær','Vepser','Sopp','Nissen på Skansen'],'x'],[['Kam','Sag','Gaffel','Krokodille'],'Har tenner'],[['Klokke','Kompass','Vekt','Nål til vinyl'],'Har viser eller nål'],[['Elv','Flaske','Snakkesalig person','Vulkan'],'Har munning eller munn'],[['Bok','Fisk','Blåskjell','Rygg'],'Har noe med rygg eller skall'],[['Sebra','Fengselsdrakt','Strekkode','Fotgjengerfelt'],'Har striper'],[['Løk','Kake','Jorda','Lasagne'],'Har lag'],[['Regnbue','Trapp','Skala','Uke'],'Kommer i en fast rekkefølge'],[['Pepsi','Frankrike','Norge','Slush'],'Har rødt, hvitt eller blått'],[['Støvel','Hanske','Hode','Fjell'],'Kan ha snø på toppen']);
for (let i = FELLES.length - 1; i >= 0; i--) if (['x', 'Noe man mister eller som går tomt', 'Har viser eller nål', 'Har munning eller munn', 'Har noe med rygg eller skall', 'Har rødt, hvitt eller blått', 'Kan ha snø på toppen', 'Kommer i en fast rekkefølge'].includes(FELLES[i][1])) FELLES.splice(i, 1);
FELLES.push([['Ole','Dole','Doffen','Skrue'],'Slekt av Donald Duck'],[['Bergen','Molde','Ålesund','Bodø'],'Norske byer ved kysten'],[['Kniv','Gaffel','Skje','Øse'],'Ting du spiser eller serverer med'],[['Merkur','Venus','Mars','Jupiter'],'Planeter du kan se uten teleskop'],[['Ludvig','Reodor','Solan','Emanuel'],'Figurer fra Flåklypa'],[['Kylling','Lam','Kalv','Føll'],'Dyreunger'],[['Torsk','Influensa','Søkefelt','Sjuke'],'x']);
FELLES.splice(FELLES.findIndex(x => x[1] === 'x'), 1);
LINEUP[0].push('leser bruksanvisningen til slutt','ville sagt «god tur» til piloten','har flest skjermbilder av ingenting','ville vunnet en konkurranse i å sove','spiser opp maten til andre mens de sier at de ikke er sultne','har den beste sinte stemmen','ville grått av en reklamefilm','ville klart seg lengst uten mobil','åpner julegavene forsiktigst','sier at de skal gå, og blir en time til','har mest mat på genseren etter middag','ville meldt seg frivillig til å holde slangen','kan sove hvor som helst','ville forhandlet om prisen i en matbutikk','ler av sine egne vitser før de er ferdige','ville bestukket juryen med kake');
