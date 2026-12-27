// Laget av sprak/bygg.js. Ikke rediger her.
// Tekstene til showet på TV-en
const TILTALT = ['comerse el último trozo', 'decir «voy de camino» desde el sofá', 'risa de villano con agravantes', 'tener razón sin poder demostrarlo', 'responder a las preguntas de los demás', 'llevar gorro en interiores sin licencia', 'vender el reloj del abuelo', 'robo del mando a distancia', 'cantar mal la letra con total convicción', 'buscar en Google bajo la mesa', 'intento de copiar', 'reírse antes de que acabe el chiste', 'ocupar el mejor sillón', 'abuso de la expresión «en realidad»', 'echarle la culpa al perro', 'contrabando de patatas fritas', 'haber ganado el año pasado', 'olvidar todos los cumpleaños', 'roncar con premeditación', 'quemar las palomitas', 'fotografiar la comida durante diez minutos', 'decir «fácil» antes de oír la pregunta', 'aparcar ocupando dos plazas', 'bailar en secreto', 'contarle secretos al gato', 'traer un ukelele', 'decir «cinco minutitos más»', 'destripar el final de la película', 'contestar «ok» a mensajes largos', 'adornar demasiado el currículum', 'tocar el termostato', 'tener una memoria sospechosamente buena'];

// Avisoverskrifter midt i kvelden. {v} leder, {t} er sist, {d} er forskjellen
const AVIS = {
  stort: ['{v} arrasa', '{t} exige otro juez', '{t}, en plena crisis', '¿Ha estudiado {v} en secreto?'],
  jevnt: ['Guerra de nervios en el juzgado', '{v} gana por los pelos', 'Nadie se atreve a ir al baño', '{t} le pisa los talones a {v}'],
  likt: ['¡Empate! El juez suda', 'Aún no tiene razón nadie', 'El juzgado está muy dividido'],
};
const NOTIS = ['Varios testigos afirman que alguien susurró. Nadie quiso salir en la foto.', 'El mazo aguanta bien, según el servicio técnico.', 'Se ha denunciado la desaparición de una bolsa de patatas.', 'Según los expertos, la final la decidirán la suerte y la cabezonería.', 'El juez no quiere hablar de su peinado.', 'Ha aparecido una chaqueta. Nadie se atreve a reclamarla.', 'El tiempo en interiores: calor y riesgo de protestas.'];

// Hendelser mellom sakene. hva: 'side' eller 'sp' = verten velger hvem, 'auto' = skjer av seg selv
const HENDELSER = [
  { t: '¡Redada!', x: 'Todos dejan el móvil en la mesa, ahora mismo. El último pierde un punto.', hva: 'sp', p: -1 },
  { t: 'Agravantes', x: 'El próximo caso vale doble para todos.', hva: 'dobbel' },
  { t: 'Acuerdo', x: 'Al juzgado le da pena quien va en último lugar y le da dos puntos.', hva: 'auto', p: 2 },
  { t: 'Soborno', x: 'Tenéis 20 segundos para hacerle la pelota al juez. La mejor frase gana un punto.', hva: 'sp', p: 1 },
  { t: 'Duelo de miradas', x: 'Elegid a una persona ‹de cada equipo|de cada lado de la mesa›. Quien parpadee primero pierde. Ganar vale dos puntos.', hva: 'side', p: 2 },
  { t: 'Soplo anónimo', x: 'El juzgado ha recibido un soplo. Acordad quién ha hecho más trampas hoy. Esa persona pierde un punto.', hva: 'sp', p: -1 },
  { t: 'Falsa alarma', x: 'Todos se levantan, dan una vuelta y se sientan. El último pasa el próximo caso en el calabozo.', hva: 'arrest' },
  { t: 'Protección de testigos', x: 'Todos cambian de sitio en diez segundos. ‹El primer equipo sentado|La primera persona sentada› gana un punto.', hva: 'side', p: 1 },
  { t: 'El juzgado quiere música', x: 'Quien cante primero una canción con la palabra «ley» o «amor» gana dos puntos.', hva: 'sp', p: 2 },
  { t: 'Prueba fotográfica', x: 'Todos ponen su cara más inocente. La menos creíble pierde un punto.', hva: 'sp', p: -1 },
  { t: 'Silencio en la sala', x: 'La primera persona que hable después del mazazo pierde un punto.', hva: 'sp', p: -1 },
  { t: 'Aplausómetro', x: '‹Cada equipo se anima|Cada uno se anima› durante cinco segundos. Los gritos más fuertes ganan un punto.', hva: 'side', p: 1 },
];
