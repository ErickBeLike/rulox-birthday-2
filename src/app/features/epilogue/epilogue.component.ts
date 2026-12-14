import { Component, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DialogueBoxComponent, DialogueLine } from '../../shared/dialogue-box/dialogue-box.component';
import { GameFlowService } from '../../core/game-flow.service';
import { AudioManagerService } from '../../core/audio-manager.service';
import { openSteamReward } from '../../core/steam-reward';

interface EpilogueEntry { speaker:'HOLLOW KNIGHT'|'ERICK'; text:string; conversation:boolean }

const bankLines = (speaker:EpilogueEntry['speaker'], text:string[]):EpilogueEntry[] =>
  text.map(line=>({speaker,text:line,conversation:true}));

const EPILOGUE_BANK:EpilogueEntry[]=[
  ...bankLines('HOLLOW KNIGHT',[
    'No recuerdo haber aceptado participar en esto.',
    '¿Cuánto tiempo llevamos aquí?',
    'Este lugar es bastante extraño.',
    '¿Por qué hay tantos enemigos?',
    'Supongo que esto cuenta como una celebración.'
  ]),
  ...bankLines('ERICK',[
    'Bueno, pues aquí seguimos.',
    'Qué bonito es tener familia. Especialmente cuando puedes burlarte de ella.',
    'Esto definitivamente cuenta como desarrollo de software.',
    'Si algo falla, nunca pasó.',
    'Si algo explota, fue intencional.'
  ]),
  ...bankLines('HOLLOW KNIGHT',[
    'No entiendo por qué debería felicitarlo.',
    'Me dijeron que sería una aventura. No mencionaron esto.',
    '¿Siempre es así de ruidoso?',
    'No creo que ese fuera el plan original.',
    'He enfrentado criaturas terribles. Esto es diferente.'
  ]),
  ...bankLines('ERICK',[
    'Raúl, espero que estés disfrutando tu regalo, porque me costó más trabajo del que debería.',
    'Ya estás más cerca de pagar impuestos.',
    'Un año más viejo y todavía sin saber esquivar.',
    'No te preocupes, el juego está balanceado. Más o menos.',
    'He invertido demasiadas horas en esto como para que no te guste.'
  ]),
  ...bankLines('HOLLOW KNIGHT',[
    '¿Por qué ese humano sigue observándome?',
    'Empiezo a sospechar que fui utilizado.',
    'No tengo boca, pero aun así tengo que soportar esto.',
    '¿Hay alguna forma de abandonar esta conversación?',
    'Creo que necesito unas vacaciones.'
  ]),
  ...bankLines('ERICK',[
    'Por favor, ignora los bugs. Son características.',
    'Este proyecto pasó por más revisiones que un sistema bancario.',
    'No soy un desarrollador profesional, pero sí un familiar con demasiado tiempo libre.',
    'El presupuesto fue de cero pesos y muchas malas decisiones.',
    'La calidad del producto no está garantizada.'
  ]),
  ...bankLines('HOLLOW KNIGHT',[
    'No sé qué significa cumpleaños, pero parece importante.',
    '¿Todos los humanos celebran sobrevivir otro año?',
    'Este mundo tiene demasiadas cajas.',
    'No pienso volver a subirme a una nave.',
    'Al menos espero que haya valido la pena.'
  ]),
  ...bankLines('ERICK',[
    'Disfruta tu día, desgraciado.',
    'Y pensar que pude haber comprado algo en lugar de programar todo esto.',
    'Esto es lo que pasa cuando me dejan solo con un editor de código.',
    'No hay reembolsos. Ni soporte técnico.',
    'Feliz cumpleaños, gordo seboso.',
    'No voy a decir que eres viejo, pero ya estás más cerca de que te duela la espalda por dormir.',
    'Este regalo tiene más líneas de código que sentido común.',
    'Si llegaste hasta aquí, felicidades. Tienes demasiado tiempo libre.',
    'El verdadero jefe final fue hacer que todo compilara.',
    'Bueno, creo que ya puedo volver a fingir que soy una persona productiva.'
  ]),
  {speaker:'ERICK',text:'Oye, enano, ¿ya te explicaron por qué estás aquí?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Por qué me llamas pequeño?',conversation:true},
  {speaker:'ERICK',text:'No te preocupes, pequeño. Solo tienes que quedarte ahí y verte bonito.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Por qué debería sonreír si ni siquiera tengo boca?',conversation:true},
  {speaker:'ERICK',text:'¿Qué opinas del regalo?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Realmente crees que esto es un regalo apropiado?',conversation:true},
  {speaker:'ERICK',text:'¿Tú también crees que Raúl está algo viejo?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Has mencionado mucho a Raúl. ¿Quién es?',conversation:true},
  {speaker:'ERICK',text:'Oye, ¿no te parece que eres demasiado pequeño para tener tanta responsabilidad?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Me prometiste una aventura, no una jornada laboral.',conversation:true},
  {speaker:'ERICK',text:'¿Puedes sonreír? Ah, cierto...',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No entiendo tu sentido del humor.',conversation:true},
  {speaker:'ERICK',text:'Necesito que parezcas emocionado. Es un cumpleaños, carajo.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No pareces muy orgulloso de tu creación.',conversation:true},
  {speaker:'ERICK',text:'No te estoy pagando por hablar, pero tampoco te estoy pagando.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Siempre insultas a tus amigos de esta manera?',conversation:true},
  {speaker:'ERICK',text:'¿Te gustaría tener un cuerpo más grande? Porque podemos hablarlo.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Por qué me llamas pequeño?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Has considerado que quizás el problema seas tú?',conversation:true},
  {speaker:'ERICK',text:'Dime, ¿cuántas veces has muerto? Porque aquí tenemos a alguien que seguramente te supera.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No creo que seas el indicado para dar consejos.',conversation:true},
  {speaker:'ERICK',text:'¿Crees que Raúl podría sobrevivir en Hallownest?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No sé quién es Raúl, pero espero que tenga paciencia contigo.',conversation:true},
  {speaker:'ERICK',text:'No lo mires así, tú también aceptaste participar.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No recuerdo haber aceptado participar en esto.',conversation:true},
  {speaker:'ERICK',text:'Oye, ¿qué tan difícil fue aprender a manejar esa espada?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Tú hiciste todo esto?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Por qué hay tantos errores en este mundo?',conversation:true},
  {speaker:'ERICK',text:'¿Te imaginas que después de todo esto me demande por explotación laboral?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Cuándo termina mi participación?',conversation:true},
  {speaker:'ERICK',text:'Bueno, compañero, ya casi terminamos. Intenta no arruinar el final.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Puedo retirarme ahora?',conversation:true},
  {speaker:'ERICK',text:'Tú eres el protagonista visual, yo soy el que hizo todo el trabajo.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿No tienes otro personaje que pueda hacer esto?',conversation:true},
  {speaker:'ERICK',text:'No te preocupes por los créditos, te voy a poner en negritas.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Siempre necesitas tener la última palabra?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Me pregunto cómo alguien puede hablar tanto.',conversation:true},
  {speaker:'ERICK',text:'¿Qué dices? ¿Nos echamos otra partida o dejamos que el cumpleañero descanse?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Puedo retirarme ahora?',conversation:true},
  {speaker:'ERICK',text:'Te voy a confesar algo: no tengo idea de cómo llegaste a este proyecto.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Realmente crees que esto es un regalo apropiado?',conversation:true},
  {speaker:'ERICK',text:'Gracias por cooperar, pequeño. Aunque realmente no tenías opción.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Creo que deberías revisar tu código.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Creo que entiendo por qué tus proyectos necesitan tantas correcciones.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Esto es un regalo?',conversation:true},
  {speaker:'ERICK',text:'Claro, ¿qué esperabas?',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Algo menos peligroso.',conversation:true},
  {speaker:'ERICK',text:'No seas malagradecido, le puse mucho cariño.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'También le pusiste muchos enemigos.',conversation:true},
  {speaker:'ERICK',text:'El cariño viene con dificultad.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Cuánto tardaste en construir este mundo?',conversation:true},
  {speaker:'ERICK',text:'Más de lo que quiero admitir.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Y funciona correctamente?',conversation:true},
  {speaker:'ERICK',text:'Esa es una pregunta muy ofensiva.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Entonces no.',conversation:true},
  {speaker:'ERICK',text:'Cállate, enano.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Por qué celebramos que alguien envejezca?',conversation:true},
  {speaker:'ERICK',text:'Porque es una excusa para comer pastel.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Y eso es todo?',conversation:true},
  {speaker:'ERICK',text:'Y para recordarle a Raúl que ya está ruco.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Entiendo. Los humanos son extraños.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Por qué soy yo quien aparece en la portada?',conversation:true},
  {speaker:'ERICK',text:'Porque eres famoso.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Y tú?',conversation:true},
  {speaker:'ERICK',text:'Yo soy el director.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No pareces dirigir demasiado bien.',conversation:true},
  {speaker:'ERICK',text:'Estás a dos líneas de que te despida.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Crees que Raúl tiene buenos reflejos?',conversation:true},
  {speaker:'ERICK',text:'Digamos que tiene oportunidades de mejora.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Eso no responde mi pregunta.',conversation:true},
  {speaker:'ERICK',text:'Es que no quiero ser cruel en su cumpleaños.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Has sido cruel durante toda la conversación.',conversation:true},
  {speaker:'ERICK',text:'Y todavía no termino.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Quién te ayudó a construir este lugar?',conversation:true},
  {speaker:'ERICK',text:'Digamos que tuve un asistente.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Y sabía lo que hacía?',conversation:true},
  {speaker:'ERICK',text:'Más que yo en algunos momentos.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Eso explica muchas cosas.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Ya terminamos?',conversation:true},
  {speaker:'ERICK',text:'Creo que sí.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Por fin.',conversation:true},
  {speaker:'ERICK',text:'Tampoco te emociones, todavía tengo que darte las gracias.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Preferiría que no.',conversation:true},
  {speaker:'ERICK',text:'Gracias por aguantarme, enano.',conversation:true},
  {speaker:'ERICK',text:'Bueno, hasta aquí el presupuesto.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Había presupuesto?',conversation:true},
  {speaker:'ERICK',text:'No le cuentes a nadie cuánto tardé en hacer esto.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'No tengo a quién contárselo.',conversation:true},
  {speaker:'ERICK',text:'Raúl, si estás leyendo esto, ya perdiste demasiado tiempo.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Y si no le gustó?',conversation:true},
  {speaker:'ERICK',text:'Pues que lo programe él la próxima vez.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Creo que eres bastante problemático.',conversation:true},
  {speaker:'ERICK',text:'Y aun así soy tu mejor compañero.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Eso no dice mucho.',conversation:true},
  {speaker:'ERICK',text:'Este diálogo no estaba en el presupuesto.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'Nada de esto parece estarlo.',conversation:true},
  {speaker:'ERICK',text:'No presiones, que todavía tengo que compilar.',conversation:true},
  {speaker:'HOLLOW KNIGHT',text:'¿Otra vez?',conversation:true},
  {speaker:'ERICK',text:'Es una tradición.',conversation:true}
];

@Component({
  selector:'app-epilogue', standalone:true, imports:[DialogueBoxComponent], templateUrl:'./epilogue.component.html', styleUrl:'./epilogue.component.css'
})
export class EpilogueComponent implements OnInit, OnDestroy {
  @ViewChild('hollowIntro') private hollowIntro?:DialogueBoxComponent;
  @ViewChild('hollowDialogue') private hollowDialogue?:DialogueBoxComponent;
  @ViewChild('erickDialogue') private erickDialogue?:DialogueBoxComponent;
  phase:'hollow'|'erick'|'happy'|'extras'= 'hollow'; exitJoke=false;
  private waitTimer:ReturnType<typeof setTimeout>|null=null;
  private epilogueMusicStarted=false;

  hollowLines:DialogueLine[]=[
    {speaker:'HOLLOW KNIGHT',text:'Este ni siquiera es mi videojuego.',image:'/assets/characters/hollow-knight.png'},
    {speaker:'HOLLOW KNIGHT',text:'Pero Erick decidió que era buena idea que fuese el narrador.',image:'/assets/characters/hollow-knight.png'},
    {speaker:'HOLLOW KNIGHT',text:'...',image:'/assets/characters/hollow-knight.png'},
    {speaker:'HOLLOW KNIGHT',text:'Supongo que no tenía nada mejor que hacer.',image:'/assets/characters/hollow-knight.png'}
  ];

  private sequence:EpilogueEntry[]=[
    {speaker:'ERICK',text:'Cállate, enano vacío.',conversation:true},
    {speaker:'ERICK',text:'No le hagas caso, manín. Solo está molesto de que no lo puse como temática principal.',conversation:false},
    {speaker:'ERICK',text:'En fin, ya lo dijo él.',conversation:false},
    {speaker:'ERICK',text:'Y es que el tiempo pasa fokin flying.',conversation:false},
    {speaker:'ERICK',text:"Pero a pesar de eso na' me impide desearte...",conversation:false},
    {speaker:'HOLLOW KNIGHT',text:'¿Siempre hablas tanto?',conversation:true},
    {speaker:'ERICK',text:'Solamente cuando tengo público.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No parece que te estén escuchando.',conversation:true},
    {speaker:'ERICK',text:'Es mi primo, está acostumbrado.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Por qué me elegiste para esto?',conversation:true},
    {speaker:'ERICK',text:'Porque eres pequeño.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Y eso qué tiene que ver?',conversation:true},
    {speaker:'ERICK',text:'Quedabas bien en la pantalla.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Creo que ya deberíamos terminar.',conversation:true},
    {speaker:'ERICK',text:'¿Tienes prisa?',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No.',conversation:true},
    {speaker:'ERICK',text:'Entonces cállate.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Qué significa XDDDD?',conversation:true},
    {speaker:'ERICK',text:'Una forma de comunicación superior.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No lo entiendo.',conversation:true},
    {speaker:'ERICK',text:'Y no estás preparado para entenderlo.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿De verdad todo esto era para felicitarlo?',conversation:true},
    {speaker:'ERICK',text:'Sí.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Podrías haber escrito un mensaje.',conversation:true},
    {speaker:'ERICK',text:'Podrías haberte quedado en tu videojuego.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Y esto cuenta como un regalo?',conversation:true},
    {speaker:'ERICK',text:'Claro. ¿Qué esperabas?',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Algo menos peligroso.',conversation:true},
    {speaker:'ERICK',text:'No seas malagradecido, le puse mucho cariño.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'También le pusiste muchos enemigos.',conversation:true},
    {speaker:'ERICK',text:'El cariño viene con dificultad.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Por qué celebran que alguien se haga más viejo?',conversation:true},
    {speaker:'ERICK',text:'Porque hay pastel. Y porque podemos recordarle a Raúl que ya está ruco.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Los humanos son extraños.',conversation:true},
    {speaker:'ERICK',text:'Eso ya lo habías dicho de mí.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No era un cumplido.',conversation:true},
    {speaker:'ERICK',text:'Lo voy a tomar como uno.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Por qué salgo yo en la portada?',conversation:true},
    {speaker:'ERICK',text:'Porque eres famoso.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Y tú?',conversation:true},
    {speaker:'ERICK',text:'Yo soy el director.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No pareces dirigir demasiado bien.',conversation:true},
    {speaker:'ERICK',text:'Estás a dos líneas de que te despida.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Crees que Raúl tiene buenos reflejos?',conversation:true},
    {speaker:'ERICK',text:'Digamos que todavía tiene espacio para mejorar.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Eso no responde mi pregunta.',conversation:true},
    {speaker:'ERICK',text:'No quiero ser cruel en su cumpleaños.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Has sido cruel durante toda la conversación.',conversation:true},
    {speaker:'ERICK',text:'Y todavía no termino.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Todavía falta mucho?',conversation:true},
    {speaker:'ERICK',text:'Para el cumple, no. Para tu paciencia, sí.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Escuché eso.',conversation:true},
    {speaker:'ERICK',text:'Era la intención.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Tu sentido del humor parece un bug que nadie se atreve a corregir.',conversation:true},
    {speaker:'ERICK',text:'Es que todavía no encuentro el chiste que lo arregle.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Creo que encontré tres errores en esa última frase.',conversation:true},
    {speaker:'ERICK',text:'Uno es que seguimos aquí hablando.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Estoy empezando a creerlo.',conversation:true},
    {speaker:'ERICK',text:'Entonces ya hicimos equipo.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No me inscribas en tu equipo.',conversation:true},
    {speaker:'ERICK',text:'Demasiado tarde, ya tienes pantalla.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Eso no es una inscripción.',conversation:true},
    {speaker:'ERICK',text:'Para mí sí.',conversation:true},
    {speaker:'ERICK',text:'Bueno, dejando el drama de lado, feliz cumpleaños, Raúl.',conversation:false},
    {speaker:'HOLLOW KNIGHT',text:'Eso casi fue normal.',conversation:true},
    {speaker:'ERICK',text:'No te acostumbres.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Hoy se supone que debes decir cosas bonitas?',conversation:true},
    {speaker:'ERICK',text:'Se supone, pero yo prefiero mantener la tradición familiar.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Molestar?',conversation:true},
    {speaker:'ERICK',text:'Afecto con mala presentación.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Suena documentado.',conversation:true},
    {speaker:'ERICK',text:'La documentación es algo que nunca hicimos.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Eso explica el programa.',conversation:true},
    {speaker:'ERICK',text:'Lo armé con fe, café y unos pedazos de código pegados con cinta.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Vi errores pasar volando.',conversation:true},
    {speaker:'ERICK',text:'Esos eran enemigos, no bugs.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Algunos enemigos tenían nombres que parecían mensajes tuyos.',conversation:true},
    {speaker:'ERICK',text:'No los leas con atención.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Demasiado tarde.',conversation:true},
    {speaker:'ERICK',text:'Tú solo mira la nave y deja de revisar mi código.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'La nave tiene reflejos mejores que los tuyos.',conversation:true},
    {speaker:'ERICK',text:'Esa conversación era entre Raúl y yo.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Raúl no está defendiendo su posición.',conversation:true},
    {speaker:'ERICK',text:'Porque sabe que tiene razón.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Cuál es la cantidad correcta de años a mencionar?',conversation:true},
    {speaker:'ERICK',text:'La menor posible.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Entonces omitiré tu edad.',conversation:true},
    {speaker:'ERICK',text:'Mi edad no, la suya.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Observación registrada.',conversation:true},
    {speaker:'ERICK',text:'De eso se trata el cariño: de llevar el registro.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Si hoy cumple años, ¿por qué soy yo el que trabaja?',conversation:true},
    {speaker:'ERICK',text:'Porque tú no pediste vacaciones.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Yo tampoco pedí venir.',conversation:true},
    {speaker:'ERICK',text:'Claro. Ya que me metieron a trabajar, al menos no trabajo solo.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No sé qué significa esa frase.',conversation:true},
    {speaker:'ERICK',text:'Así se siente jugar uno de mis juegos: nunca sabes qué va a pasar.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Esto va a terminar?',conversation:true},
    {speaker:'ERICK',text:'Esto se acaba cuando se termine el café. Qué mala suerte que no traje.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Hay café aquí?',conversation:true},
    {speaker:'ERICK',text:'No, por eso puede durar.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Voy a permanecer en silencio.',conversation:true},
    {speaker:'ERICK',text:'Hazlo una semana y luego hablamos.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Para ti, una semana son como cuarenta segundos.',conversation:true},
    {speaker:'ERICK',text:'Corrección precisa.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Bueno... al menos aquí está tranquilo.',conversation:true},
    {speaker:'ERICK',text:'¿Tranquilo? ¿No te estoy hablando?',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Ese es el único problema del lugar.',conversation:true},
    {speaker:'ERICK',text:'Qué bueno que lo dices con tanta delicadeza.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Me trajeron sin preguntar, me pusieron un cumpleaños ajeno y ahora debo felicitar a Raúl.',conversation:true},
    {speaker:'ERICK',text:'Un "feliz cumpleaños" y luego puedes volver a quejarte en paz.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No sabía que era obligatorio.',conversation:true},
    {speaker:'ERICK',text:'No lo es. Solo que así te dejo ir más rápido.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Lo sabía.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Y ese sujeto extraño no deja de dibujar cosas entre los comentarios de su código.',conversation:true},
    {speaker:'ERICK',text:'¿Qué cosas?',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Unos Among Us. No sé qué son.',conversation:true},
    {speaker:'ERICK',text:'Son unos cositos de otro videojuego.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Y por qué los dibujas?',conversation:true},
    {speaker:'ERICK',text:'No sé. Me salieron y los dejé ahí.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'También dibujas zorros.',conversation:true},
    {speaker:'ERICK',text:'Porque me gusta ese animal. Y por Rauw Alejandro.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Qué tiene que ver Rauw Alejandro con los zorros?',conversation:true},
    {speaker:'ERICK',text:'No sé. Ni yo entiendo por qué los junto.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No entiendes tus dibujos, pero los escondes en el código.',conversation:true},
    {speaker:'ERICK',text:'Exacto. Es una tradición que acabo de inventar.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Ese sujeto es más extraño de lo que pensaba.',conversation:true},
    {speaker:'ERICK',text:'Y aun así te tocó pasar el cumpleaños conmigo.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No me lo recuerdes.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No recuerdo haber aceptado participar en esto.',conversation:true},
    {speaker:'ERICK',text:'No aceptaste. Ese es el detalle.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Cuánto tiempo llevamos aquí?',conversation:true},
    {speaker:'ERICK',text:'Lo suficiente para que Raúl se coma el pastel.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Espero que al menos le haya gustado el regalo.',conversation:true},
    {speaker:'ERICK',text:'A mí me costó más trabajo del que debería. Que lo disfrute.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'¿Y si no le gusta?',conversation:true},
    {speaker:'ERICK',text:'Pues que lo programe él la próxima vez.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Creo que eres bastante problemático.',conversation:true},
    {speaker:'ERICK',text:'Y aun así soy tu mejor compañero.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Eso no dice mucho.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'Ese sujeto es más extraño de lo que pensaba.',conversation:true},
    {speaker:'ERICK',text:'Y aun así te tocó pasar el cumpleaños conmigo.',conversation:true},
    {speaker:'HOLLOW KNIGHT',text:'No me lo recuerdes.',conversation:true},
    ...EPILOGUE_BANK,
    {speaker:'ERICK',text:'Bueno, creo que ya podemos empezar.',conversation:false},
    {speaker:'ERICK',text:'¿Sigues ahí, gordo?',conversation:false},
    {speaker:'ERICK',text:'Qué bueno, pensé que te habías quedado dormido.',conversation:false},
    {speaker:'ERICK',text:'Por cierto, espero que te haya gustado el jueguito.',conversation:false},
    {speaker:'ERICK',text:'Me costó más trabajo del que debería admitir.',conversation:false},
    {speaker:'ERICK',text:'Y sí, todo esto lo hice para molestarte.',conversation:false},
    {speaker:'ERICK',text:'Espero que aprecies el esfuerzo, desgraciado.',conversation:false},
    {speaker:'ERICK',text:'Porque yo sí podría estar haciendo cosas productivas.',conversation:false},
    {speaker:'ERICK',text:'Pero aquí estamos.',conversation:false},
    {speaker:'ERICK',text:'Un año más de vida.',conversation:false},
    {speaker:'ERICK',text:'Un año más cerca de que te duelan las rodillas.',conversation:false},
    {speaker:'ERICK',text:'Disfruta mientras todavía puedes levantarte sin hacer ruidos.',conversation:false},
    {speaker:'ERICK',text:'JAJAJAJAJA.',conversation:false},
    {speaker:'ERICK',text:'Bueno, ya.',conversation:false},
    {speaker:'ERICK',text:'Creo.',conversation:false},
    {speaker:'ERICK',text:'Ah, no.',conversation:false},
    {speaker:'ERICK',text:'Se me olvidaba algo.',conversation:false},
    {speaker:'ERICK',text:'¿Qué?',conversation:false},
    {speaker:'ERICK',text:'No sé.',conversation:false},
    {speaker:'ERICK',text:'Se me olvidó.',conversation:false},
    {speaker:'ERICK',text:'En fin.',conversation:false},
    {speaker:'ERICK',text:'Qué bonita experiencia, ¿verdad?',conversation:false},
    {speaker:'ERICK',text:'Ahora puedes volver a tus asuntos de gordo.',conversation:false},
    {speaker:'ERICK',text:'Espero que este año sí aprendas a esquivar.',conversation:false},
    {speaker:'ERICK',text:'Lo de los reflejos no era una broma.',conversation:false},
    {speaker:'ERICK',text:'Si llegaste hasta aquí sin saltarte nada, felicidades.',conversation:false},
    {speaker:'ERICK',text:'Si te saltaste el nivel, no tenemos palabras.',conversation:false},
    {speaker:'ERICK',text:'Bueno, sí tenemos, pero mejor no las decimos.',conversation:false},
    {speaker:'ERICK',text:'¿Ya reclamaste el regalo?',conversation:false},
    {speaker:'ERICK',text:'Que no se te olvide entrar a Steam.',conversation:false},
    {speaker:'ERICK',text:'No, no es una estafa.',conversation:false},
    {speaker:'ERICK',text:'Bueno, eso diría alguien que estuviera haciendo una estafa.',conversation:false},
    {speaker:'ERICK',text:'JAJAJA.',conversation:false},
    {speaker:'ERICK',text:'Gordo seboso XD.',conversation:false},
    {speaker:'ERICK',text:'Pero no te emociones.',conversation:false},
    {speaker:'ERICK',text:'Te quiero, desgraciado.',conversation:false},
    {speaker:'ERICK',text:'Feliz cumpleaños, Rulox.',conversation:false},
    {speaker:'HOLLOW KNIGHT',text:'¿Ya terminaste?',conversation:false},
    {speaker:'ERICK',text:'No.',conversation:false},
    {speaker:'ERICK',text:'...',conversation:false},
    {speaker:'ERICK',text:'Ahora sí.',conversation:false},
    {speaker:'HOLLOW KNIGHT',text:'Qué sujeto tan extraño.',conversation:false},
    {speaker:'ERICK',text:'¿Sigues ahí, gordo?',conversation:false},
    {speaker:'ERICK',text:'Ya te puedes ir.',conversation:false},
    {speaker:'ERICK',text:'De verdad.',conversation:false},
    {speaker:'ERICK',text:'¿Qué haces?',conversation:false}
  ];

  sequenceIndex=0;
  currentLine:DialogueLine[]=[];
  hollowLine:DialogueLine[]=[];
  erickLine:DialogueLine[]=[];

  get currentEntry():EpilogueEntry|undefined{return this.sequence[this.sequenceIndex];}

  constructor(private flow:GameFlowService, private audio:AudioManagerService){}
  ngOnInit():void {this.syncDialogueLines();}
  ngOnDestroy():void {if(this.waitTimer)clearTimeout(this.waitTimer);}

  onHollowComplete():void {
    this.phase='erick';this.sequenceIndex=0;this.syncDialogueLines();
  }

  advanceSequence():void {
    const entry=this.currentEntry;
    if(!entry)return;
    this.sequenceIndex++;
    this.syncDialogueLines();
    if(this.sequenceIndex>=this.sequence.length)this.scheduleFinalPause();
  }

  private syncDialogueLines():void {
    const entry=this.currentEntry;
    const line=entry?[{
      speaker:entry.speaker,
      text:entry.text,
      image:entry.speaker==='ERICK'?'/assets/characters/erick.png':'/assets/characters/hollow-knight.png'
    }]:[];
    this.currentLine=line;

    if(entry?.speaker==='HOLLOW KNIGHT'){
      this.hollowLine=line;
      this.erickLine=[{speaker:'ERICK',text:'...',image:'/assets/characters/erick.png'}];
    }else if(entry?.speaker==='ERICK'){
      this.hollowLine=[{speaker:'HOLLOW KNIGHT',text:'...',image:'/assets/characters/hollow-knight.png'}];
      this.erickLine=line;
    }else{
      this.hollowLine=[];
      this.erickLine=[];
    }
  }

  onDialogueLineStarted(line:DialogueLine):void {
    if(line.speaker==='ERICK'&&line.text !== '...'&&!this.epilogueMusicStarted){
      this.epilogueMusicStarted=true;
      this.audio.playLoop('/assets/music/jeje.mp3',0.48);
    }
  }

  @HostListener('window:keydown.enter', ['$event'])
  onDialogueKey(event:Event):void {
    if(!(event instanceof KeyboardEvent))return;
    if(event.repeat)return;
    event.preventDefault();
    this.activeDialogue?.advance();
  }

  onConversationClick(event:MouseEvent):void {
    if(event.defaultPrevented)return;
    this.activeDialogue?.advance();
  }

  private get activeDialogue():DialogueBoxComponent|undefined{
    if(this.phase==='hollow')return this.hollowIntro;
    return this.currentEntry?.speaker==='ERICK'?this.erickDialogue:this.hollowDialogue;
  }

  onExitClick(event:MouseEvent):void {
    event.stopPropagation();
    this.requestExit();
  }

  claimReward(event:MouseEvent):void {
    event.stopPropagation();
    openSteamReward();
  }

  private scheduleFinalPause():void {if(this.waitTimer)return;this.waitTimer=setTimeout(()=>{this.waitTimer=null;this.sequenceIndex=Math.max(0,this.sequence.length-4);this.syncDialogueLines();},14000);}

  requestExit():void {this.exitJoke=true;}
  dismissExitJoke():void {this.exitJoke=false;}
  restart():void {this.audio.stopMusic();this.flow.reset();}
  @HostListener('window:keydown.escape') onEscape():void {this.requestExit();}
}
