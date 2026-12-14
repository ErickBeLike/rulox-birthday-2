# PROYECTO: RULOX BIRTHDAY — IMPLEMENTACIÓN COMPLETA

Actúa como un desarrollador senior especializado en Angular, TypeScript, videojuegos 2D, HTML5 Canvas, CSS y diseño de interfaces.

Quiero que desarrolles una experiencia interactiva de cumpleaños para un familiar, utilizando el proyecto Angular que ya existe.

No quiero solamente una propuesta, un prototipo visual o fragmentos de código: quiero que implementes el flujo completo, integrando los componentes, servicios y estilos existentes.

## 1. REGLAS GENERALES

Antes de modificar cualquier archivo:

1. Inspecciona la estructura completa del proyecto.
2. Identifica la versión de Angular, las dependencias instaladas y la configuración de Tailwind.
3. Identifica los componentes y servicios que ya existen.
4. Reutiliza los componentes existentes en lugar de duplicarlos.
5. Respeta la arquitectura standalone de Angular.
6. No cambies versiones de dependencias ni instales librerías innecesarias.
7. No elimines archivos o configuraciones que ya funcionen.

Utiliza Angular y TypeScript para la lógica, HTML para las interfaces, CSS/Tailwind para el diseño y HTML5 Canvas para el videojuego.

Toda la experiencia debe ejecutarse dentro de una única aplicación, sin recargas de página ni navegación entre rutas.

## 2. CONCEPTO GENERAL

La aplicación será una experiencia interactiva dividida en cuatro actos:

- INTRO: presentación de Hollow Knight.
- ZERO RANGER: pequeño videojuego arcade jugable.
- RESULTS: celebración del cumpleaños y anuncio del regalo.
- EPILOGUE: conversación entre Hollow Knight y Erick.

La experiencia debe sentirse como una pequeña producción de videojuego, no como una página web convencional.

Debe utilizar toda la ventana disponible, sin scroll, con transiciones cinematográficas y una identidad visual diferenciada entre las escenas.

## 3. RECURSOS Y ASSETS

Mantener una estructura mínima de recursos externos.

Únicamente utilizar imágenes externas para los personajes que participan en los diálogos:

public/assets/characters/hollow-knight.png
public/assets/characters/erick.png

Todos los demás elementos visuales deben generarse mediante código:

- Escenarios: HTML y CSS.
- Fondos animados: CSS.
- Interfaz: HTML y CSS.
- Nave: Canvas.
- Enemigos: Canvas.
- Proyectiles: Canvas.
- Jefes: Canvas.
- Explosiones: Canvas.
- Partículas: Canvas.
- Efectos CRT: CSS.
- Glitches: CSS.

No crear carpetas de sprites, backgrounds, effects ni imágenes adicionales.

No utilizar imágenes externas para simular elementos que puedan dibujarse fácilmente mediante Canvas o CSS.

La música y los efectos de sonido serán opcionales y podrán incorporarse posteriormente mediante archivos locales, sin hacerlos requisitos para ejecutar la aplicación.

## 4. ARQUITECTURA Y CONTROL DEL FLUJO

Utiliza un servicio central GameFlowService para administrar el estado de la experiencia.

Estados:

- intro
- zeroranger
- results
- epilogue

Debe existir una transición controlada entre cada estado.

Los componentes existentes deben tener responsabilidades claras:

### IntroComponent
Presentación de Hollow Knight y sistema de diálogo.

### ZeroRangerComponent
Videojuego arcade en Canvas.

### ResultsComponent
Pantalla de victoria, derrota u omisión y revelación del regalo.

### EpilogueComponent
Conversación final entre Hollow Knight y Erick.

### DialogueBoxComponent
Componente reutilizable para mostrar diálogos con efecto de escritura.

### CharacterSpriteComponent
Componente para mostrar los personajes mediante sus imágenes.

### TransitionEffectComponent
Transiciones entre escenas, glitches, fundidos y efectos visuales.

### GameFlowService
Control de la escena actual, progreso y transiciones.

### AudioService
Reproducción y control de música y efectos de sonido.

Adapta los nombres y rutas a los archivos reales del proyecto.

No concentres toda la lógica en AppComponent.

## 5. ACTO I — INTRO: THE PASSAGE OF TIME

La pantalla comienza completamente negra.

Después de aproximadamente dos segundos, aparece el Caballerito en el centro de la pantalla.

Debe tener una animación idle sutil, utilizando CSS cuando sea posible.

La caja de diálogo debe tener una estética inspirada en Hollow Knight: fondo oscuro, bordes discretos, tipografía legible y texto progresivo.

Diálogos, en este orden:

HOLLOW KNIGHT:

"Cómo pasa el tiempo, ¿eh?"

"Dicen que con la edad se van perdiendo los buenos reflejos..."

"Veamos si es cierto."

Después de una pequeña pausa:

"..."

"Buena suerte."

Al finalizar, iniciar una transición abrupta hacia el segundo acto.

La transición debe sentirse como un cambio de videojuego inesperado:

- Glitch.
- Parpadeo.
- Interferencia visual.
- Desaparición del personaje.
- Entrada repentina del escenario arcade.

Evitar transiciones demasiado lentas.

## 6. ACTO II — ZERO RANGER: BIRTHDAY PROTOCOL

Este acto debe contener un minijuego arcade real y jugable.

Implementarlo utilizando HTML5 Canvas.

No utilizar elementos HTML independientes para cada proyectil o enemigo.

### Presentación

Mostrar brevemente:

OPERATION: BIRTHDAY PROTOCOL

PLAYER: RULOX

OBJECTIVE: SURVIVE

Después comenzar automáticamente el nivel.

### Jugabilidad

Crear un pequeño shooter vertical con:

- Nave controlable.
- Movimiento horizontal y vertical.
- Disparos.
- Enemigos.
- Proyectiles enemigos.
- Colisiones.
- Barra de vida.
- Sistema de puntuación.
- Efectos de explosión.
- Partículas.
- Jefe final.

Controles:

- WASD o flechas: movimiento.
- ESPACIO o Z: disparar.
- P: pausar y reanudar.

Los controles deben funcionar correctamente sin depender de que el usuario haga clic constantemente sobre el Canvas.

Evitar que las teclas de movimiento provoquen scroll en la página.

### Diseño visual

Inspirarse en ZeroRanger:

- Pixel art.
- Fondo oscuro.
- Paleta verde, naranja y negro.
- Interfaz arcade.
- Elementos geométricos.
- Proyectiles luminosos.
- Efectos de impacto.
- Sensación de velocidad.

Crear los sprites mediante Canvas y formas geométricas originales.

El fondo debe tener movimiento, por ejemplo, estrellas, partículas o elementos de profundidad.

No es necesario reproducir exactamente los gráficos del juego original.

### Duración y dificultad

El nivel debe durar aproximadamente entre 60 y 120 segundos.

Crear una dificultad progresiva:

- Inicio relativamente sencillo.
- Incremento gradual de enemigos.
- Patrones de proyectiles.
- Aparición de un jefe final.

El jefe debe tener una barra de vida y patrones de ataque identificables.

La experiencia debe ser desafiante pero razonable.

No crear un nivel excesivamente difícil ni imposible de completar.

### Sistema de derrota

El jugador tendrá un número limitado de vidas.

Al perder todas las vidas, detener el juego y mostrar una pantalla GAME OVER.

Incluir las siguientes opciones:

- CONTINUE: recuperar una oportunidad y continuar desde un punto de control razonable.
- RETRY: reiniciar el nivel.
- SKIP: omitir el videojuego y continuar con la felicitación.

Al seleccionar SKIP, mostrar mensajes humorísticos:

"JAJAJAJAJAJAJA"

"Ni siquiera pudiste con esto, gordo."

"Está bien, tampoco esperábamos mucho de ti."

"Vamos, continúa. El regalo no se va a entregar solo."

Permitir continuar después de los mensajes.

La omisión nunca debe bloquear el progreso.

Registrar estadísticas como:

- Tiempo de juego.
- Puntuación.
- Enemigos eliminados.
- Daño recibido.
- Muertes.
- Si el jugador omitió el nivel.

Estas estadísticas deben conservarse para mostrarlas posteriormente.

### Rendimiento

Implementar el bucle del juego con requestAnimationFrame.

Utilizar delta time para mantener una velocidad consistente independientemente de los FPS.

Gestionar correctamente:

- Inicio y detención del bucle.
- Pausa.
- Reinicio.
- Limpieza de eventos.
- Redimensionamiento del Canvas.
- Colisiones.
- Destrucción de entidades.

Evitar múltiples bucles simultáneos y fugas de memoria.

## 7. ACTO III — RESULTS: MISSION COMPLETE

Este acto debe ejecutarse tanto si el usuario gana como si omite el nivel.

La transición debe mostrar una pequeña animación de celebración.

El jefe explota y sus partículas desaparecen progresivamente.

Después aparece una pantalla arcade.

Contenido:

OPERATION COMPLETE

HAPPY BIRTHDAY

RULOX!

REWARD UNLOCKED

STEAM GIFT

"Your present is waiting for you."

Mostrar también las estadísticas del nivel.

Si el jugador omitió el nivel, reflejarlo en la clasificación mediante un mensaje humorístico.

Por ejemplo:

RANK: CERTIFIED GRANDPA

Si ganó:

RANK: REFLEXES STILL OPERATIONAL

Añadir un botón CLAIM REWARD.

Este botón debe tener una acción configurable. No inventar enlaces de Steam ni códigos de regalo. Dejar una propiedad configurable para establecer posteriormente el enlace o la instrucción de reclamación.

El objetivo es dejar claro que su regalo de cumpleaños está esperando en Steam.

## 8. ACTO IV — EPILOGUE

Regresar a una pantalla completamente oscura.

Aparece Hollow Knight en el centro.

La conversación debe utilizar el mismo sistema de diálogos del primer acto.

Primero habla Hollow Knight:

"Este ni siquiera es mi videojuego."

"Pero Erick decidió que era buena idea que fuese el narrador."

"..."

"Supongo que no tenía nada mejor que hacer."

Después de una pequeña pausa aparece Erick.

La entrada de Erick debe tener una animación propia, por ejemplo, deslizamiento lateral o pequeño glitch.

DIÁLOGOS DE ERICK:

"Cállate, enano vacío."

"No le hagas caso, solo está molesto de que no lo puse como temática principal de este año."

"En fin, ya lo dijo él."

"Y es que el tiempo pasa fokin flying."

"Pero a pesar de eso na' me impide desearte..."

Mostrar un mensaje central grande:

"¡UN FELIZ CUMPLEAÑOS!"

Continuar:

"Gordo seboso XD"

"..."

"Ya puedes salir."

### Conversación posterior

No terminar inmediatamente después del último diálogo.

Permitir que la escena permanezca activa y que aparezcan pequeños mensajes adicionales si el usuario sigue interactuando o espera un tiempo.

Ejemplos:

HOLLOW KNIGHT:

"¿Ya terminaste?"

ERICK:

"No."

"..." 

"Ahora sí."

HOLLOW KNIGHT:

"Qué sujeto tan extraño."

ERICK:

"¿Sigues ahí, gordo?"

"Ya te puedes ir."

"De verdad."

"¿Qué haces?"

Si el usuario intenta cerrar la experiencia mediante un botón de salida, mostrar una última broma.

No impedir realmente que cierre la aplicación.

Los diálogos adicionales deben tener cierta aleatoriedad controlada y no repetirse constantemente.

## 9. SISTEMA DE DIÁLOGOS

Crear un sistema reutilizable.

Características:

- Efecto typewriter.
- Velocidad configurable.
- Nombre del personaje.
- Imagen del personaje.
- Texto.
- Indicador de continuar.
- Sonido opcional por carácter o diálogo.
- Posibilidad de acelerar el texto.
- Posibilidad de saltar una línea completa.
- Pausas entre diálogos.
- Eventos para ejecutar acciones al terminar una secuencia.

Controles:

- Clic: avanzar.
- ENTER: avanzar.
- ESPACIO: avanzar.

Si el texto todavía está escribiéndose, la primera pulsación debe completar la línea. La siguiente debe avanzar.

Evitar que una misma pulsación provoque el salto de varias líneas.

## 10. AUDIO

Crear un sistema centralizado de audio.

Permitir:

- Música de fondo.
- Efectos de sonido.
- Volumen general.
- Silenciar y activar sonido.

El navegador puede bloquear la reproducción automática. Por ello, implementar una pantalla inicial con un botón START que habilite el audio mediante interacción del usuario.

Dejar los archivos de música y efectos configurables desde AudioService.

No utilizar música protegida descargada de terceros sin autorización.

## 11. PRESENTACIÓN Y DISEÑO

La experiencia debe tener una resolución lógica de referencia de 1280x720.

Debe adaptarse a diferentes tamaños de ventana.

Utilizar:

- Pantalla completa visual.
- Fondos oscuros.
- Transiciones cuidadas.
- Animaciones suaves.
- Tipografías apropiadas para cada acto.
- Efectos de partículas.
- CRT y scanlines durante ZeroRanger.
- Glitches en las transiciones.
- Contraste adecuado.

La interfaz debe tener personalidad propia.

No utilizar diseños genéricos de dashboard, tarjetas administrativas o interfaces corporativas.

La escena de Hollow Knight debe sentirse minimalista y misteriosa.

La escena de ZeroRanger debe sentirse como un arcade.

La escena final debe sentirse más cercana y humorística.

## 12. CALIDAD DEL CÓDIGO

Requisitos obligatorios:

- TypeScript correctamente tipado.
- Componentes standalone.
- Separación de responsabilidades.
- Servicios para lógica compartida.
- Limpieza de listeners y recursos.
- Evitar any siempre que sea posible.
- Evitar código duplicado.
- Evitar dependencias innecesarias.
- Evitar errores en consola.
- No utilizar setTimeout de forma descontrolada.
- No bloquear la interfaz durante las animaciones.
- Respetar las convenciones de Angular existentes.

Implementar también un mecanismo para reiniciar toda la experiencia desde el principio.

## 13. PLAN DE IMPLEMENTACIÓN

Trabaja en este orden:

1. Inspeccionar el proyecto existente.
2. Crear el sistema de escenas y GameFlowService.
3. Implementar el sistema de diálogos.
4. Implementar IntroComponent.
5. Implementar ZeroRangerComponent y el Canvas.
6. Implementar el sistema de derrota, continuación y omisión.
7. Implementar ResultsComponent.
8. Implementar EpilogueComponent.
9. Integrar AudioService.
10. Implementar transiciones y efectos.
11. Ajustar el diseño responsive.
12. Ejecutar ng build y corregir todos los errores.

No te detengas después de crear la arquitectura o los archivos iniciales.

Quiero que implementes el flujo funcional completo.

Al terminar:

- Indica qué archivos modificaste.
- Indica qué funcionalidades quedaron implementadas.
- Indica dónde debo colocar las imágenes de los personajes.
- Indica dónde debo colocar los archivos de audio.
- Indica qué valores debo configurar para el regalo de Steam.
- Ejecuta y verifica la compilación de producción.

Si alguna decisión requiere información que todavía no tengo, utiliza una configuración provisional claramente identificada en lugar de detener toda la implementación.

## Estructura 
public/
└── assets/
    └── characters/
        ├── hollow-knight.jpg
        └── erick.jpg

src/
└── app/
    ├── core/
    │   ├── audio.service.ts
    │   └── game-flow.service.ts
    │
    ├── features/
    │   ├── intro/
    │   ├── zeroranger/
    │   ├── results/
    │   └── epilogue/
    │
    ├── shared/
    │   ├── dialogue-box/
    │   ├── character-sprite/
    │   └── transition-effect/
    │
    ├── app.ts
    └── app.html
