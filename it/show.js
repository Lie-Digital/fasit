// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['furto dell’ultimo pezzo', '“sto arrivando” scritto dal divano', 'risata malvagia aggravata', 'ragione senza prove', 'risposta alle domande altrui', 'porto abusivo di berretto in casa', 'vendita dell’orologio del nonno', 'furto del telecomando', 'testo sbagliato cantato con grande convinzione', 'ricerche su Google sotto il tavolo', 'tentata sbirciata', 'risata prima della fine della battuta', 'occupazione della sedia migliore', 'abuso della parola “tipo”', 'falsa accusa al cane', 'contrabbando di patatine', 'vittoria dell’anno scorso', 'dimenticanza di tutti i compleanni', 'russamento volontario', 'popcorn bruciati', 'dieci minuti di foto al cibo', '“facile” detto prima della domanda', 'parcheggio su due posti', 'ballo clandestino', 'rivelazione di segreti al gatto', 'introduzione di un ukulele', '“ancora cinque minuti”', 'rivelazione del finale', '“ok” in risposta a lunghi messaggi', 'curriculum gonfiato', 'manomissione del termostato', 'memoria sospettosamente buona'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} travolge tutti', '{t} pretende un nuovo giudice', 'Crisi totale per {t}', '{v}: il sospetto di studio segreto'],
  jevnt: ['Guerra di nervi in tribunale', '{v} in testa per un soffio', 'Nessuno osa andare in bagno', '{t} sul collo di {v}'],
  likt: ['Parità! Il giudice suda', 'Ancora nessuno ha ragione', 'Tribunale spaccato in due'],
};
const NOTIS = ['Alcuni testimoni dicono di aver sentito sussurrare. Nessuno ha voluto farsi fotografare.', 'Il martelletto regge bene, comunica l’ufficio tecnico.', 'Risulta disperso un sacchetto di patatine.', 'Secondo gli esperti, la finale si deciderà con fortuna e testardaggine.', 'Il giudice si rifiuta di commentare la propria pettinatura.', 'È stata ritrovata una giacca. Il proprietario ha paura di farsi avanti.', 'Meteo in casa: caldo, con rischio di obiezioni.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: 'Retata!', x: 'Tutti mettono il telefono sul tavolo, adesso. L’ultimo perde un punto.', hva: 'sp', p: -1 },
  { t: 'Aggravanti', x: 'Il prossimo caso vale doppio per tutti.', hva: 'dobbel' },
  { t: 'Patteggiamento', x: 'Al tribunale fa pena chi è ultimo, e gli dà due punti.', hva: 'auto', p: 2 },
  { t: 'Corruzione', x: 'Avete 20 secondi per adulare il giudice. Il migliore prende un punto.', hva: 'sp', p: 1 },
  { t: 'Duello di sguardi', x: 'Scegliete una persona ‹per squadra|per ogni lato del tavolo›. Chi sbatte le palpebre per primo perde. Chi vince prende due punti.', hva: 'side', p: 2 },
  { t: 'Soffiata anonima', x: 'Il tribunale ha ricevuto una soffiata. Decidete chi ha barato di più stasera. Quella persona perde un punto.', hva: 'sp', p: -1 },
  { t: 'Falso allarme', x: 'Tutti si alzano, fanno un giro su se stessi e si siedono. L’ultimo passa il prossimo caso in cella.', hva: 'arrest' },
  { t: 'Protezione testimoni', x: 'Cambiate tutti posto in dieci secondi. ‹La prima squadra seduta|La prima persona seduta› prende un punto.', hva: 'side', p: 1 },
  { t: 'Il tribunale vuole musica', x: 'Chi canta per primo una canzone con la parola “cuore” o “legge” prende due punti.', hva: 'sp', p: 2 },
  { t: 'Prova fotografica', x: 'Tutti fanno la faccia più innocente che hanno. Il meno credibile perde un punto.', hva: 'sp', p: -1 },
  { t: 'Silenzio in aula', x: 'Chi parla per primo dopo il colpo di martelletto perde un punto.', hva: 'sp', p: -1 },
  { t: 'Applausometro', x: '‹Ogni squadra|Ognuno› fa il tifo per sé per cinque secondi. Il tifo più rumoroso vale un punto.', hva: 'side', p: 1 },
];
