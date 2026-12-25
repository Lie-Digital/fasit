// Rare, sanne fakta med et hull i. [setning med ____, sannheten, tre gale, forklaring]
// Brukes i runden Falskt vitnemål og som vanlige spørsmål i temaet Visste du?
const FAKTA = [
['Bæsjen til en vombat er formet som ____.','terninger',['pølser','stjerner','ringer'],'Formen lages av tarmen, og gjør at bæsjen ikke triller vekk'],
['Skottlands nasjonaldyr er ____.','enhjørningen',['Loch Ness-uhyret','sauen','gullørnen'],'Den har vært et skotsk symbol siden middelalderen'],
['En blekksprut har tre ____.','hjerter',['hjerner','munner','mager'],'Blodet er dessuten blått'],
['I Sveits er det ikke lov å ha bare én ____.','marsvin',['katt','høne','kanarifugl'],'Marsvin er flokkdyr, så du må ha minst to'],
['Den kongelige norske garde har en maskot i dyrehagen i Edinburgh. Den er en ____.','pingvin',['elg','isbjørn','ravn'],'Nils Olav er til og med slått til ridder'],
['Norske eksportører fikk Japan til å begynne å bruke ____ på 1980-tallet.','laks i sushi',['ski til skolen','brunost på toast','ullgensere'],'Prosjektet het Project Japan'],
['Under oljekrisen i 1973 ble kong Olav fotografert mens han ____.','tok trikken på skitur',['syklet til Stortinget','hogde egen ved','haiket til Holmenkollen'],'Han ville også betale billetten'],
['Napoleon ble en gang jaget av en flokk ____ under en jakt.','kaniner',['gjess','griser','apekatter'],'Slik fortelles historien av en av generalene hans'],
['I 1919 ble en bydel i Boston oversvømt av ____.','melasse',['øl','melk','tomatsuppe'],'21 mennesker døde i den seige bølgen'],
['I 1932 gikk den australske hæren til kamp mot ____.','emuer',['kenguruer','kaniner','krokodiller'],'Fuglene klarte seg best'],
['Romerne skattela handel med ____.','urin',['skygge','latter','regnvann'],'Den ble brukt til å vaske klær'],
['Den første varen med strekkode som ble solgt i en butikk, var en pakke ____.','tyggis',['melk','sigaretter','såpe'],'I Ohio i 1974'],
['Peter den store i Russland innførte en skatt på ____.','skjegg',['hunder','sang','høye hatter'],'De som betalte, fikk en liten mynt som bevis'],
['En gruppe flamingoer heter på engelsk en ____.','flamboyance',['ballet','blush','cocktail'],'Passer ganske bra'],
['En flokk kråker heter på engelsk et ____.','murder',['parliament','funeral','scandal'],'Mord, altså'],
['Flamingoer er rosa på grunn av ____.','maten de spiser',['solbrenthet','varmen','alderen'],'Fargen kommer fra alger og krepsdyr'],
['Honning fra gamle egyptiske graver er blitt funnet, og den var ____.','fortsatt spiselig',['radioaktiv','svart som tjære','hard som glass'],'Honning holder seg nesten evig'],
['Jordbær er botanisk sett ikke et bær, men det er ____.','banan',['bjørnebær','bringebær','moreller'],'Vannmelon og tomat er også bær'],
['Havhester er spesielle fordi det er ____ som er gravid.','hannen',['bestemoren','den eldste','hele flokken'],'Han bærer eggene i en pose'],
['Når havoter sover, ____ de ofte.','holder de hverandre i labbene',['snorker de i kor','henger de opp ned','bytter de på vakt'],'Så de ikke driver fra hverandre'],
['Fingeravtrykket til en ____ kan ligne så mye på et menneskes at det er vanskelig å se forskjell.','koala',['katt','bever','papegøye'],'Mønstrene er svært like, selv i mikroskop'],
['En ku har beste venner og blir ____ når de skilles.','stresset',['stille i en uke','gladere','sulten'],'Målt på pulsen i en britisk studie'],
['Sebraens striper kan hjelpe den med å slippe unna ____.','insektbitt',['kulde','solbrenthet','fotografer'],'Fluer bommer når de skal lande'],
['Sommerfugler smaker med ____.','føttene',['vingene','øynene','magen'],'De kjenner om planten er god å legge egg på'],
['Hjertet til en blåhval kan veie omtrent like mye som en ____.','liten motorsykkel eller mer',['lastebil','hund','sykkel'],'Ett målt hjerte veide rundt 180 kilo'],
['En snegle kan ha tusenvis av ____.','tenner',['øyne','bein','søsken i hodet'],'De sitter på tunga'],
['Dovendyr klatrer ned fra treet omtrent én gang i uka for å ____.','gå på do',['spise','bade','treffe venner'],'Det er den farligste turen de tar'],
['Dyret med lengst navn på hovedstad: Bangkok heter egentlig noe med over 160 ____.','bokstaver',['templer','vokaler på rad','ord'],'Lokalt sier de Krung Thep'],
['Canada har flere ____ enn resten av verden til sammen, regner man med.','innsjøer',['elger','hockeybaner','trær'],'Avhengig av hvor små man teller'],
['Den korteste ruteflygningen i verden, i Skottland, tar ofte under ____.','to minutter',['fem sekunder','ti minutter','en halvtime'],'Mellom øyene Westray og Papa Westray'],
['Hele Vatikanstaten er mindre enn ____.','Central Park i New York',['en fotballbane','Slottsparken','et kjøpesenter'],'Cirka 0,44 kvadratkilometer'],
['Saudi-Arabia har importert ____ fra Australia.','kameler',['sand til ørkenen','kaktus','sandaler'],'Australia har store flokker med ville kameler'],
['Skaperen av Pringles-boksen fikk noe av asken sin ____.','lagt i en Pringles-boks',['skutt opp i rommet','blandet i potetgull','spredt på en potetåker'],'Fredric Baur, i 2008'],
['Fargen oransje er oppkalt etter ____, og ikke omvendt.','frukten',['en prins','en by','solnedgangen'],'Før det sa engelskmenn gulrød'],
['Nintendo ble startet i 1889 og lagde først ____.','spillkort',['kimonoer','robotleker','riskokere'],'Lenge før Super Mario'],
['Lego lager hvert år enormt mange små ____, flere enn noe bilmerke gjør i full størrelse.','dekk',['ratt','motorer','sykler'],'Flere hundre millioner'],
['Den første datamusa var laget av ____.','tre',['bein','stål','gummi'],'Doug Engelbart viste den fram i 1960-årene'],
['Ordet robot kommer fra et tsjekkisk ord for ____.','tvangsarbeid',['maskin','tjener','jernmann'],'Fra et teaterstykke i 1920'],
['Passordet for å skyte opp amerikanske atomraketter skal i mange år ha vært ____.','åtte nuller',['«password»','presidentens bursdag','Elvis'],'Hevdet av en tidligere offiser. Luftforsvaret har avvist det'],
['Ordet Bluetooth kommer fra ____.','en vikingkonge',['en tannlege','en fisk','en rockelåt'],'Harald Blåtann samlet Danmark, og teknologien samler dingser'],
['Oxford-universitetet er eldre enn ____.','aztekerriket',['pyramidene','Romerriket','Stonehenge'],'Undervisningen begynte rundt 1096'],
['Kleopatra levde nærmere månelandingen enn byggingen av ____.','Keopspyramiden',['Colosseum','Eiffeltårnet','Den kinesiske mur'],'Pyramiden var over 2400 år gammel da hun levde'],
['Den siste mammutflokken levde fortsatt da ____.','pyramidene ble bygget',['Jesus ble født','vikingene seilte','Columbus dro ut'],'På en øy nord for Sibir'],
['Haier er eldre enn ____.','trærne',['havet','steinene','månen'],'De har svømt rundt i over 400 millioner år'],
['På Venus varer en dag lenger enn et ____.','år',['minutt på månen','århundre','døgn på Jupiter'],'Planeten snurrer utrolig sakte'],
['Fotsporene på månen kan bli liggende i millioner av år fordi der ikke er ____.','vind',['støv','lys','folk'],'Verken vind eller regn kan viske dem ut'],
['Ifølge astronauter lukter rommet litt som ____.','brent biff og metall',['vått gress','vanilje','klor'],'Lukta sitter i draktene etter romvandring'],
['Mennesker deler omtrent halvparten av genene sine med ____.','bananer',['steiner','sjampinjong på boks','skyer'],'Mange gener styrer helt grunnleggende ting i cellene'],
['En sky av vanlig størrelse kan veie omtrent like mye som ____.','hundre elefanter',['en sekk poteter','en bil','en katt'],'Omtrent 500 tonn, fordelt på veldig mye luft'],
['Du er litt ____ om morgenen enn om kvelden.','høyere',['tyngre','eldre','varmere'],'Skivene i ryggen trykkes sammen i løpet av dagen'],
['Den minste knokkelen i kroppen sitter i ____.','øret',['nesa','lilletåa','hånda'],'Stigbøylen er cirka tre millimeter'],
['Ketsjup ble på 1830-tallet solgt som ____ i USA.','medisin',['maling','såpe','parfyme'],'Mot dårlig mage'],
['Gulrot-syltetøy finnes i EU-reglene fordi gulrot der regnes som ____.','frukt',['krydder','nøtt','fisk'],'Portugal lager syltetøy av gulrot'],
['Hawaiipizzaen ble funnet på i ____.','Canada',['Hawaii','Italia','Australia'],'Av en mann født i Hellas'],
['Danske Harald Blåtann, engelske William og norske Håkon har én ting felles: de var ____.','konger',['kokker','brødre','sjørøvere'],'Ikke alle setninger er rare'],
['I det første OL i moderne tid fikk vinnerne ____, ikke gull.','sølvmedalje',['en ku','penger','bronse'],'I Athen i 1896'],
['Fra 1912 til 1948 kunne man vinne OL-medalje i ____.','maleri og musikk',['matlaging','sjakk','ballongflyging'],'Kunst var egne øvelser'],
['Den lengste tennis-kampen varte over tre dager og ____ timer.','11',['5','20','31'],'Isner mot Mahut i Wimbledon i 2010'],
['VM-pokalen i fotball ble stjålet i England i 1966 og funnet av ____.','en hund',['en skolegutt','en taxisjåfør','en politihest'],'Hunden het Pickles'],
['På svensk kan «rolig» bety ____.','morsom',['stille','rar','trøtt'],'Klassisk felle for nordmenn'],
['Finlands nasjonale mesterskap inkluderer ____, der premien er kvinnens vekt i øl.','konebæring',['myrfotball','luftgitar','støvelkast'],'Verdensmesterskapet holdes i Sonkajärvi'],
['I Japan er KFC blitt et populært måltid til ____.','jul',['påske','bryllup','nyttårsbad'],'Etter en reklame på 1970-tallet'],
];
{ const i = FAKTA.findIndex(f => f[0].startsWith('Danske Harald')); FAKTA.splice(i, 1); const j = FAKTA.findIndex(f => f[0].startsWith('Dyret med')); FAKTA[j][0] = 'Det fulle navnet på Bangkok har over 160 ____.'; const k = FAKTA.findIndex(f => f[0].startsWith('Når havoter')); FAKTA[k][0] = 'Når havotere sover, ____.'; const l = FAKTA.findIndex(f => f[0].startsWith('Passordet')); FAKTA.splice(l, 1); const m = FAKTA.findIndex(f => f[0].startsWith('Hjertet til en')); FAKTA.splice(m, 1); }
for (const [q, a, g, om] of FAKTA) QUIZ.push(['Visste du?', 2, q.replace('____', '…'), a, om, g]);

TABELLER.push(
['Superhelter',1,'Hva heter {} når masken er av?','Batman=Bruce Wayne;Supermann=Clark Kent;Spider-Man=Peter Parker;Iron Man=Tony Stark;Hulk=Bruce Banner;Captain America=Steve Rogers;Wonder Woman=Diana Prince;Black Widow=Natasha Romanoff;Hawkeye=Clint Barton;The Flash=Barry Allen;Aquaman=Arthur Curry;Black Panther=T’Challa;Deadpool=Wade Wilson;Doctor Strange=Stephen Strange;Ant-Man=Scott Lang;Catwoman=Selina Kyle;Daredevil=Matt Murdock;Green Arrow=Oliver Queen;Star-Lord=Peter Quill;Batgirl=Barbara Gordon'],
['Superhelter',2,'Hvem er den mest kjente fienden til {}, blant disse?','Batman=Jokeren;Supermann=Lex Luthor;Harry Potter=Voldemort;Luke Skywalker=Darth Vader;Sherlock Holmes=Moriarty;Peter Pan=Kaptein Krok;Simba=Scar;Super Mario=Bowser;Sonic=Dr. Eggman;Mummitrollet=Hufsa;Smurfene=Gargamel;Tom i Tom og Jerry=Jerry;Frodo=Sauron;Avengers=Thanos;Sylvester=Pip'],
['Musikk',2,'Hvor mange strenger har {} vanligvis?','en fiolin=4;en gitar=6;en banjo av den vanligste typen=5;en ukulele=4 korte;en konsertharpe=47;en tolvstrengs gitar=12'],
['Musikk',2,'Hva slags instrument er {}?','en obo=Treblåser;en trompet=Messingblåser;en cello=Strykeinstrument;en xylofon=Slagverk;en balalaika=Strengeinstrument;et cembalo=Tangentinstrument;en tuba=Messingblåser;en klarinett=Treblåser;en bratsj=Strykeinstrument;en pauke=Slagverk;en saksofon=Treblåser;en munnharpe=Lite folkemusikkinstrument'],
['Eurovision',2,'Hvilket land vant Eurovision i {}?','1974 med ABBA=Sverige;1985 med La det swinge=Norge;1995 med Secret Garden=Norge;2009 med Alexander Rybak=Norge;2006 med Lordi=Finland;2010 med Lena=Tyskland;2012 med Loreen=Sverige;2014 med Conchita Wurst=Østerrike;2017 med Salvador Sobral=Portugal;2018 med Netta=Israel;2021 med Måneskin=Italia;2022 med Kalush Orchestra=Ukraina;2024 med Nemo=Sveits;2000 med Olsen Brothers=Danmark;2013 med Emmelie de Forest=Danmark;1988 med Céline Dion=Sveits;1997 med Katrina and the Waves=Storbritannia'],
['Eurovision',2,'Hvem sang for Norge med låta «{}»?','Fairytale=Alexander Rybak;Spirit in the Sky=KEiiNO;Stay=Tooji;I Feed You My Love=Margaret Berger;Silent Storm=Carl Espen;Give That Wolf a Banana=Subwoolfer;Fallen Angel=Tix;Queen of Kings=Alessandra;La det swinge=Bobbysocks;Romeo=Ketil Stokkan;Intet er nytt under solen=Åse Kleveland;Hold on Be Strong=Maria Haukaas Storeng;Haba Haba=Stella Mwangi;Icebreaker=Agnete'],
['Dyr',1,'Hva heter ungen til {} på norsk?','ei ku=Kalv;en sau=Lam;en hest=Føll;en gris=Grisunge;ei geit=Kje;en hund=Valp;ei høne=Kylling;ei gås=Gåsunge;en svane=Svaneunge;en elg=Elgkalv;en frosk=Rumpetroll;en bjørn=Bjørnunge'],
['Sport',2,'Hvor mange spillere har et lag på banen samtidig i {}?','fotball=11;håndball=7;ishockey=6;volleyball=6 på hver side av nettet;basketball=5;innebandy=5 og målvakt;rugby union=15;beachvolleyball=2;amerikansk fotball=11 av over 40;cricket=11 utespillere og kaster'],
['Språk',2,'Hvordan sier du «takk» på {}?','spansk=Gracias;fransk=Merci;tysk=Danke;italiensk=Grazie;japansk=Arigato;finsk=Kiitos;polsk=Dziękuję;portugisisk=Obrigado;islandsk=Takk fyrir;russisk=Spasibo;nederlandsk=Dank je;tyrkisk=Teşekkürler;kroatisk=Hvala;swahili=Asante;koreansk=Kamsahamnida;hawaiisk=Mahalo'],
['Språk',2,'Hvordan sier du «skål» på {}?','tysk=Prost;fransk=Santé;spansk=Salud;finsk=Kippis;polsk=Na zdrowie;japansk=Kanpai;engelsk=Cheers;irsk=Sláinte;koreansk=Geonbae'],
['Steder og severdigheter',2,'I hvilket land finner du {}?','Machu Picchu=Peru;Petra=Jordan;Taj Mahal=India;Angkor Wat=Kambodsja;Stonehenge=Storbritannia;Akropolis=Hellas;Den lille havfrue=Danmark;Frihetsgudinnen=USA;Sagrada Família=Spania;Neuschwanstein slott=Tyskland;Chichén Itzá=Mexico;Operahuset med seil på taket=Australia;Den blå lagune=Island;Hagia Sofia=Tyrkia;Marina Bay Sands=Singapore;Iguazú-fossen på portugisisk side=Brasil;Kremlin=Russland;Borobudur=Indonesia;Atomium=Belgia;Cliffs of Moher=Irland;Bran slott, kjent som Draculas slott=Romania;Keukenhof=Nederland;Fushimi Inari=Japan;Gyeongbokgung=Sør-Korea;Plitvicesjøene=Kroatia'],
['Eventyr',1,'Hvilket eventyr handler om {}?','en jente som mister glasskoen=Askepott;en ulv kledd som bestemor=Rødhette og ulven;et hus av godteri=Hans og Grete;tre hus av strå, kvister og stein=De tre små griser;en erte under mange madrasser=Prinsessen på erten;en konge uten klær=Keiserens nye klær;en fugl som ble ertet for utseendet=Den stygge andungen;en tannverkende spindel og hundre års søvn=Tornerose;en langhåret jente i et tårn=Rapunsel;et troll under en bro=De tre bukkene Bruse;en gutt som aldri vil bli voksen=Peter Pan;en trebukk som blir lang i nesa=Pinocchio;en gutt som spiser om kapp med trollet=Askeladden som kappåt med trollet;en dverg med hemmelig navn=Rumpelstiltskin'],
);
for (const t of TABELLER) if (t[0] === 'Eurovision' && t[2].startsWith('Hvem sang')) t[3] = t[3].replace('Intet er nytt under solen=Åse Kleveland;', 'Intet er nytt under solen=Åse Kleveland;');
{ const s = t => TABELLER.findIndex(x => x[2].startsWith(t)); TABELLER.splice(s('Hvor mange strenger har'), 1); TABELLER.splice(s('Hvor mange spillere har et lag'), 1); const d = TABELLER.find(x => x[2].startsWith('Hva heter ungen')); d[3] = d[3].replace(';en gris=Grisunge', '').replace(';ei gås=Gåsunge;en svane=Svaneunge;en elg=Elgkalv', '').replace(';en bjørn=Bjørnunge', ''); const h = TABELLER.find(x => x[2].startsWith('Hvem er den mest')); h[2] = 'Hvem er erkefienden til {}?'; h[3] = h[3].replace('Mummitrollet=Hufsa;', '').replace('Tom i Tom og Jerry=Jerry;', '').replace(';Sylvester=Pip', ''); const p = TABELLER.find(x => x[2].startsWith('Hvilket eventyr')); p[3] = p[3].replace('en tannverkende spindel', 'en spindel').replace('en trebukk som blir', 'en tregutt som blir'); const q = TABELLER.find(x => x[0] === 'Steder og severdigheter'); q[3] = q[3].replace('Iguazú-fossen på portugisisk side=Brasil;', 'Kristus-statuen i Rio=Brasil;'); const i = TABELLER.find(x => x[2].startsWith('Hva slags instrument')); i[3] = i[3].replace(';en munnharpe=Lite folkemusikkinstrument', ''); }

const TALL3 = [
['Hvor mange strenger har en konsertharpe?',47,'strenger','','Musikk'],['Hvor mange spillere har et rugbylag på banen i rugby union?',15,'spillere','','Sport'],['Hvor mange land deltok i den første Eurovision i 1956?',7,'land','','Eurovision'],['Hvor mange trappetrinn er det til toppen av Eiffeltårnet, omtrent?',1665,'trinn','','Steder og severdigheter'],['Hvor mange ganger i sekundet slår en kolibri med vingene, omtrent?',50,'ganger','Noen arter enda mer','Visste du?'],['Hvor mange dager kan en kakerlakk leve uten hode, omtrent?',7,'dager','Den dør til slutt av tørst','Visste du?'],['Hvor mange ganger kan du brette et vanlig ark på midten?',7,'ganger','Rekorden med spesialpapir er 12','Visste du?'],['Hvor mange liter vann drikker en kamel på et kvarter når den er skikkelig tørst?',100,'liter','Omtrent','Visste du?'],['Hvor mange lukter kan en hunds nese ha reseptorer for å fange, i millioner celler?',220,'millioner','Mennesket har rundt fem millioner','Visste du?'],
];
TALL3.splice(-1, 1); TALL.push(...TALL3);
PASTAND.push(
['Napoleon var uvanlig lav',false,'Han var omtrent gjennomsnittlig for sin tid'],['Vikingene hadde horn på hjelmene',false,'Det kom med operakostymer på 1800-tallet'],['Lynet slår aldri ned to ganger på samme sted',false,'Empire State Building treffes rundt 20 ganger i året'],['Gullfisker husker bare i tre sekunder',false,'De kan huske i flere måneder'],['Du kan se Den kinesiske mur fra månen med det blotte øye',false,'Den er lang, men altfor smal'],['Kameler lagrer vann i puklene',false,'Der er det fett'],['Oksen blir sint av rødfargen',false,'Den ser ikke rødt, men reagerer på bevegelsen'],['Strutser stikker hodet i sanden når de blir redde',false,''],['Det finnes flere mulige sjakkpartier enn atomer i det synlige universet',true,'Tallet kalles Shannon-tallet'],['Hvitløk og løk kan være farlig for hunder',true,''],['Klasse i flyets svarte boks: den er egentlig oransje',true,'Så den er lett å finne'],['Einstein strøk i matte på skolen',false,'Han var svært god i matte'],['En tomat er botanisk sett en frukt',true,''],['Varmt vann fra springen i Norge kommer rett fra bakken',false,'Det er på Island det skjer'],['Vi svelger i snitt åtte edderkopper i året mens vi sover',false,'Det er en myte'],['Hunder svetter gjennom potene',true,'Men de kjøler seg mest ved å pese']
);
PASTAND.find(p => p[0].startsWith('Klasse i')) [0] = 'Den svarte boksen i et fly er egentlig oransje';
