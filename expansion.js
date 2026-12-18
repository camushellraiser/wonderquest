/* Bilingual matching activities. Each group has four distinct pairs. */
const WQGroups={
science:[
['Animals','Animal|Animal','Cría|Young animal','Perro|Dog;Cachorro|Puppy;Gato|Cat;Gatito|Kitten;Vaca|Cow;Ternero|Calf;Caballo|Horse;Potro|Foal'],
['Body','Parte del cuerpo|Body part','Función|Function','Dientes|Teeth;Masticar|Chew;Lengua|Tongue;Saborear|Taste;Nariz|Nose;Oler|Smell;Piel|Skin;Sentir el tacto|Feel touch'],
['Animals','Animal|Animal','Cubierta del cuerpo|Body covering','Oveja|Sheep;Lana|Wool;Pato|Duck;Plumas|Feathers;Salmón|Salmon;Escamas|Scales;Rana|Frog;Piel húmeda|Moist skin'],
['Space','Objeto espacial|Space object','Descripción|Description','Sol|Sun;Estrella cercana a la Tierra|Star near Earth;Luna|Moon;Satélite natural de la Tierra|Natural satellite of Earth;Marte|Mars;Planeta rojo|Red planet;Tierra|Earth;Nuestro planeta|Our planet'],
['Science','Cambio|Change','Ejemplo|Example','Congelar|Freeze;Agua que se vuelve hielo|Water turning to ice;Derretir|Melt;Hielo que se vuelve agua|Ice turning to water;Evaporar|Evaporate;Charco que se seca|Puddle drying;Condensar|Condense;Gotas en un vaso frío|Drops on a cold glass']],
spanish:[
['Language','Palabra en español|Spanish word','Plural en español|Spanish plural','mesa|mesa;mesas|mesas;papel|papel;papeles|papeles;luz|luz;luces|luces;árbol|árbol;árboles|árboles'],
['Language','Palabra en español|Spanish word','Contrario en español|Spanish opposite','alto|alto;bajo|bajo;rápido|rápido;lento|lento;abierto|abierto;cerrado|cerrado;limpio|limpio;sucio|sucio'],
['Language','Palabra en español|Spanish word','Separación en sílabas|Spanish syllables','pelota|pelota;pe-lo-ta|pe-lo-ta;mariposa|mariposa;ma-ri-po-sa|ma-ri-po-sa;sol|sol;sol|sol;zapato|zapato;za-pa-to|za-pa-to'],
['Language','Palabra en español|Spanish word','Palabra que rima|Rhyming Spanish word','luna|luna;cuna|cuna;camión|camión;melón|melón;conejo|conejo;espejo|espejo;fresa|fresa;mesa|mesa'],
['Language','Frase en español|Spanish phrase','Acción en la frase|Action in the phrase','Eva salta|Eva salta;salta|salta;Luis corre|Luis corre;corre|corre;Ana lee|Ana lee;lee|lee;Pablo dibuja|Pablo dibuja;dibuja|dibuja']],
english:[
['Language','Español|Spanish','Inglés|English','ventana|ventana;window|window;puerta|puerta;door|door;silla|silla;chair|chair;mesa|mesa;table|table'],
['Language','Español|Spanish','Inglés|English','amarillo|amarillo;yellow|yellow;verde|verde;green|green;rojo|rojo;red|red;blanco|blanco;white|white'],
['Language','Español|Spanish','Inglés|English','saltar|saltar;jump|jump;correr|correr;run|run;leer|leer;read|read;dormir|dormir;sleep|sleep'],
['Language','Singular en inglés|English singular','Plural en inglés|English plural','bird|bird;birds|birds;bus|bus;buses|buses;child|child;children|children;foot|foot;feet|feet'],
['Language','Frase en español|Spanish phrase','Frase en inglés|English phrase','Tengo hambre|Tengo hambre;I am hungry|I am hungry;Tengo sed|Tengo sed;I am thirsty|I am thirsty;Estoy feliz|Estoy feliz;I am happy|I am happy;Estoy cansado|Estoy cansado;I am tired|I am tired']],
geo:[
['Travel','País|Country','Capital|Capital','Francia|France;París|Paris;España|Spain;Madrid|Madrid;Portugal|Portugal;Lisboa|Lisbon;Argentina|Argentina;Buenos Aires|Buenos Aires'],
['Travel','Ciudad|City','País|Country','Roma|Rome;Italia|Italy;Tokio|Tokyo;Japón|Japan;Londres|London;Reino Unido|United Kingdom;Lima|Lima;Perú|Peru'],
['Earth','Lugar|Place','Continente|Continent','Kenia|Kenya;África|Africa;China|China;Asia|Asia;Alemania|Germany;Europa|Europe;Canadá|Canada;América del Norte|North America'],
['Earth','Forma del paisaje|Landform','Descripción|Description','Valle|Valley;Zona baja entre montañas|Low area between mountains;Montaña|Mountain;Elevación alta del terreno|High land elevation;Río|River;Agua que corre por un cauce|Water flowing in a channel;Lago|Lake;Agua rodeada de tierra|Water surrounded by land'],
['Travel','Estado de México|Mexican state','Capital estatal|State capital','Jalisco|Jalisco;Guadalajara|Guadalajara;Nuevo León|Nuevo Leon;Monterrey|Monterrey;Yucatán|Yucatan;Mérida|Merida;Puebla|Puebla;Puebla de Zaragoza|Puebla City']],
lab:[
['Science','Herramienta|Tool','Uso|Use','Balanza|Scale;Medir masa|Measure mass;Reloj|Clock;Medir tiempo|Measure time;Lupa|Magnifier;Ver detalles|See details;Vaso medidor|Measuring cup;Medir volumen de agua|Measure water volume'],
['Science','Material|Material','Objeto típico|Typical object','Vidrio|Glass;Ventana transparente|Clear window;Madera|Wood;Tabla de pino|Pine board;Papel|Paper;Hoja de cuaderno|Notebook sheet;Metal|Metal;Clavo de acero|Steel nail'],
['Science','Mezcla de pintura|Paint mixture','Color resultante habitual|Usual resulting color','Rojo y azul|Red and blue;Morado|Purple;Amarillo y azul|Yellow and blue;Verde|Green;Blanco y rojo|White and red;Rosa|Pink;Rojo y amarillo|Red and yellow;Naranja|Orange'],
['Science','Observación|Observation','Sentido principal|Main sense','Color de una flor|Flower color;Vista|Sight;Sonido de una campana|Bell sound;Oído|Hearing;Aroma de una naranja|Orange scent;Olfato|Smell;Textura de una tela|Fabric texture;Tacto|Touch'],
['Science','Situación|Situation','Acción segura|Safe action','Líquido desconocido|Unknown liquid;No probarlo|Do not taste it;Vidrio roto|Broken glass;Avisar a un adulto|Tell an adult;Experimento terminado|Finished experiment;Lavarse las manos|Wash hands;Instrucciones nuevas|New instructions;Leerlas antes de empezar|Read before starting']],
garden:[
['Garden','Planta|Plant','Parte que solemos comer|Part we usually eat','Zanahoria|Carrot;Raíz|Root;Lechuga|Lettuce;Hojas|Leaves;Brócoli|Broccoli;Flores inmaduras|Immature flowers;Tomate|Tomato;Fruto|Fruit'],
['Garden','Árbol|Tree','Fruto|Fruit','Manzano|Apple tree;Manzana|Apple;Naranjo|Orange tree;Naranja|Orange;Peral|Pear tree;Pera|Pear;Mango|Mango tree;Mango|Mango'],
['Garden','Parte de planta|Plant part','Trabajo|Job','Raíz|Root;Sujetar y absorber agua|Anchor and absorb water;Tallo|Stem;Sostener hojas|Support leaves;Hoja|Leaf;Captar luz|Capture light;Flor|Flower;Ayudar a formar semillas|Help make seeds'],
['Garden','Herramienta|Tool','Uso|Use','Regadera|Watering can;Regar|Water plants;Pala|Spade;Cavar|Dig;Guantes|Gloves;Proteger manos|Protect hands;Maceta|Pot;Contener tierra|Hold soil'],
['Garden','Situación|Situation','Cuidado apropiado|Suitable care','Tierra seca de una planta que necesita agua|Dry soil of a thirsty plant;Regar con moderación|Water moderately;Maceta sin salida de agua|Pot without drainage;Usar una con agujeros|Use one with holes;Semilla recién sembrada|Newly planted seed;Mantener humedad adecuada|Keep suitable moisture;Planta que necesita sol en un rincón oscuro|Sun-loving plant in a dark corner;Mover a un lugar luminoso|Move to a bright spot']],
civics:[
['Civics','Situación|Situation','Respuesta amable|Kind response','Amigo triste|Sad friend;Escuchar con atención|Listen carefully;Alguien te presta un lápiz|Someone lends you a pencil;Dar las gracias|Say thank you;Tiras algo de otra persona|You knock over someone’s item;Pedir disculpas|Apologize;Compañero nuevo|New classmate;Invitarlo a jugar|Invite them to play'],
['Civics','Lugar|Place','Acción respetuosa|Respectful action','Biblioteca|Library;Hablar bajito|Speak quietly;Parque|Park;Recoger tu basura|Pick up your litter;Cruce peatonal|Crosswalk;Mirar y cruzar con un adulto|Look and cross with an adult;Fila|Queue;Esperar tu turno|Wait your turn'],
['Civics','Valor|Value','Ejemplo|Example','Honestidad|Honesty;Decir la verdad|Tell the truth;Generosidad|Generosity;Compartir materiales|Share supplies;Responsabilidad|Responsibility;Guardar tus útiles|Put away your supplies;Empatía|Empathy;Intentar entender cómo se siente alguien|Try to understand someone’s feelings'],
['Civics','Necesidad|Need','Lugar o persona de ayuda|Place or person for help','Aprender a leer|Learn to read;Maestro|Teacher;Dolor de muela|Toothache;Dentista|Dentist;Pedir un libro prestado|Borrow a book;Biblioteca|Library;Incendio|Fire;Bomberos|Firefighters'],
['Civics','Situación|Situation','Decisión cuidadosa|Thoughtful choice','Juego con reglas|Game with rules;Respetar las reglas acordadas|Follow agreed rules;Discusión por un juguete|Argument over a toy;Buscar turnos justos|Find fair turns;Mensaje de un desconocido en internet|Message from a stranger online;Contarlo a un adulto de confianza|Tell a trusted adult;Un compañero se lastima|Classmate gets hurt;Buscar ayuda de un adulto|Get adult help']],
logic:[
['Math','Patrón|Pattern','Siguiente elemento|Next item','2, 4, 6|2, 4, 6;8|8;5, 10, 15|5, 10, 15;20|20;10, 9, 8|10, 9, 8;7|7;1, 3, 5|1, 3, 5;7|7'],
['Math','Figura|Shape','Número de lados rectos|Number of straight sides','Triángulo|Triangle;3|3;Cuadrado|Square;4|4;Pentágono|Pentagon;5|5;Hexágono|Hexagon;6|6'],
['Math','Orden|Order','Elemento siguiente|Next item','lunes, martes|Monday, Tuesday;miércoles|Wednesday;enero, febrero|January, February;marzo|March;viernes, sábado|Friday, Saturday;domingo|Sunday;octubre, noviembre|October, November;diciembre|December'],
['Math','Pista|Clue','Objeto|Object','Tiene páginas y portada|Has pages and a cover;Libro|Book;Tiene dientes y sirve para peinar|Has teeth and combs hair;Peine|Comb;Tiene manecillas y marca horas|Has hands and tells time;Reloj|Clock;Tiene ruedas y pedales|Has wheels and pedals;Bicicleta|Bicycle'],
['Math','Grupo|Group','Elemento que pertenece|Item that belongs','Frutas|Fruits;Pera|Pear;Vehículos|Vehicles;Autobús|Bus;Instrumentos musicales|Musical instruments;Tambor|Drum;Prendas de vestir|Clothing;Calcetín|Sock']],
football:[
['Football','Futbolista|Footballer','Selección que representa o representó|National team represented','Cristiano Ronaldo|Cristiano Ronaldo;Portugal|Portugal;Lamine Yamal|Lamine Yamal;España|Spain;Erling Haaland|Erling Haaland;Noruega|Norway;Chicharito|Chicharito;México|Mexico'],
['Football','Club|Club','Ciudad de origen|Home city','Chivas|Chivas;Guadalajara|Guadalajara;Real Madrid|Real Madrid;Madrid|Madrid;Liverpool FC|Liverpool FC;Liverpool|Liverpool;FC Barcelona|FC Barcelona;Barcelona|Barcelona'],
['Football','Equipamiento|Equipment','Función|Function','Espinilleras|Shin guards;Proteger las espinillas|Protect shins;Botines|Football boots;Dar agarre al suelo|Grip the ground;Guantes del portero|Goalkeeper gloves;Ayudar a sujetar el balón|Help grip the ball;Camiseta|Shirt;Identificar al equipo|Identify the team'],
['Football','Posición|Position','Tarea principal|Main task','Portero|Goalkeeper;Proteger la portería|Protect the goal;Defensa|Defender;Frenar ataques rivales|Stop opposing attacks;Mediocampista|Midfielder;Conectar defensa y ataque|Connect defense and attack;Delantero|Forward;Buscar ocasiones de gol|Seek scoring chances'],
['Football','Señal o jugada|Signal or play','Significado|Meaning','Tarjeta amarilla|Yellow card;Amonestación|Caution;Tarjeta roja|Red card;Expulsión|Sending off;Saque de banda|Throw-in;Reanudar tras salir por la línea lateral|Restart after crossing the touchline;Saque inicial|Kick-off;Comenzar el partido|Start the match']]
};
// Correct an ambiguous sequence and ensure all alternatives are distinct.
WQGroups.logic[0][3]='2, 4, 6|2, 4, 6;8|8;5, 10, 15|5, 10, 15;20|20;10, 9, 8|10, 9, 8;7|7;1, 4, 7|1, 4, 7;10|10';
for(const [id,groups] of Object.entries(WQGroups)){
 let n=0;
 for(const [cat,left,right,raw] of groups){const p=raw.split(';');const pairs=Array.from({length:4},(_,i)=>[p[2*i],p[2*i+1]]);
 for(let direction=0;direction<2;direction++)for(let i=0;i<4;i++){
 const a=pairs[i][direction], b=pairs[i][1-direction], from=split(direction?right:left), to=split(direction?left:right), av=split(a), bv=split(b);
 const q=Q(`${from[0]}: ${av[0]}. Elige: ${to[0].toLowerCase()}.|${from[1]}: ${av[1]}. Choose: ${to[1].toLowerCase()}.`,b,...pairs.filter((_,j)=>j!==i).map(x=>x[1-direction]),`${av[0]} → ${bv[0]}.|${av[1]} → ${bv[1]}.`);
 BANK[id][Math.floor(n++/10)].push(q);
 }
 }
}
BANK.math=[[],[],[],[]];
for(let l=0;l<4;l++)for(let i=0;i<10;i++){
 const a=2+i+5*l,b=2+(i%5),v=l===0?a+b:l===1?a-b:l===2?10*(i%8+1)+b:30-a-b;
 const q=l===0?`${a} + ${b} = ?|${a} + ${b} = ?`:l===1?`${a} − ${b} = ?|${a} − ${b} = ?`:l===2?`${i%8+1} decenas y ${b} unidades|${i%8+1} tens and ${b} ones`:`Tienes 30 pesos y gastas ${a} y ${b}. ¿Cuánto queda?|You have 30 pesos and spend ${a} and ${b}. How much remains?`;
 BANK.math[l].push(Q(q,String(v),String(v+1),String(v+2),String(v+3),(l===0?`${a} + ${b} = ${v}`:l===1?`${a} − ${b} = ${v}`:l===2?`${10*(i%8+1)} + ${b} = ${v}`:`30 − ${a} − ${b} = ${v}`)));
}
// Append reading cards without changing existing fact indexes.
let addedFacts=0;
for(const [id,groups] of Object.entries(WQGroups))for(const [cat,left,right,raw] of groups){const p=raw.split(';');for(let i=0;i<4&&addedFacts<100;i++){
 if(id==='spanish'||id==='english'||id==='logic')continue;
 const a=split(p[i*2]),b=split(p[i*2+1]),r=split(right);
 FACTS.push({cat,q:[`${a[0]}: ${r[0].toLowerCase()}`,`${a[1]}: ${r[1].toLowerCase()}`],a:[`${a[0]} → ${b[0]}.`,`${a[1]} → ${b[1]}.`]});addedFacts++;
}}
// Keep advanced legacy items in the source, but exclude them from the first-grade challenge pool.
const WQAdvanced=/latitud|longitud geográfica|delta fluvial|deforman algo|escala de un mapa|variable dependiente|hipótesis|variable cambiamos|estomas|erosión|rotar cultivos|rotación de cultivos|fotosíntesis|producir azúcares|materia orgánica|oxígeno a las células|esdrújula|sustantivo propio|sujeto en|visited Mexico|past tense|1, 4, 9, 16|1, 1, 2, 3, 5, 8|distancia hay del punto penal/i;
for(const [id,levels] of Object.entries(BANK))if(id!=='math')for(let l=0;l<4;l++)levels[l]=levels[l].filter(q=>!WQAdvanced.test(q.q[0]));
