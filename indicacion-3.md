# RULOX BIRTHDAY — TERCERA FASE: GAMEPLAY POLISH & PERFORMANCE

Actúa como un desarrollador senior especializado en videojuegos 2D, HTML5 Canvas, TypeScript, optimización de renderizado, diseño de shoot'em ups arcade y síntesis de audio.

El proyecto Angular ya cuenta con una implementación funcional. Necesito una tercera fase de mejoras enfocada en corregir problemas de rendimiento, rediseñar el audio, implementar una habilidad de dash y mejorar considerablemente la fidelidad estética del gameplay respecto a ZeroRanger.

IMPORTANTE:

- Inspecciona primero la implementación actual.
- No reconstruyas el proyecto.
- No elimines funcionalidades existentes.
- No cambies innecesariamente la arquitectura.
- Conserva los sistemas de diálogos, audio, escenas, puntuación, vidas, jefes y transiciones.
- Corrige los problemas existentes antes de agregar nuevas funcionalidades.
- No consideres terminada una mejora únicamente porque compila.

---

# 1. PRIORIDAD MÁXIMA: ELIMINAR LOS TIRONES DEL GAMEPLAY

Actualmente el juego presenta tirones y pérdida de fluidez durante la partida.

Este problema debe investigarse antes de continuar mejorando los efectos visuales.

No quiero simplemente reducir la cantidad de enemigos o eliminar partículas para ocultar el problema.

Quiero identificar y corregir las causas reales.

## 1.1. Auditar el bucle de renderizado

Inspeccionar el uso actual de:

- requestAnimationFrame.
- Delta time.
- Actualización de entidades.
- Renderizado del Canvas.
- Eventos de teclado.
- Generación de enemigos.
- Colisiones.
- Partículas.
- Efectos visuales.
- Audio.

Identificar operaciones que estén bloqueando el hilo principal.

El bucle de juego debe estar completamente desacoplado del ciclo de detección de cambios de Angular.

Ejecutar la simulación y el renderizado fuera de Angular Zone cuando corresponda.

No utilizar detección de cambios de Angular en cada frame.

## 1.2. Optimización de Canvas

Implementar las siguientes mejoras cuando sean pertinentes:

- Evitar crear objetos, arrays y estructuras innecesarias dentro del bucle principal.
- Evitar cálculos repetitivos que puedan precalcularse.
- Reutilizar objetos mediante pools de entidades.
- Reutilizar proyectiles y partículas.
- Eliminar entidades fuera de pantalla.
- Evitar operaciones innecesarias de Canvas.
- Agrupar operaciones de dibujo cuando sea conveniente.
- Evitar cambios constantes de fillStyle, strokeStyle y globalAlpha.
- Evitar sombras y filtros costosos en cada frame.
- Utilizar canvas auxiliar u offscreen caching para elementos estáticos.
- Evitar redimensionar el Canvas constantemente.
- Separar la resolución lógica de la resolución física.
- Utilizar imageSmoothingEnabled = false cuando corresponda.

No utilizar operaciones como getImageData o lecturas del Canvas dentro del bucle de juego salvo que sean estrictamente necesarias.

## 1.3. Actualización y renderizado

Separar claramente:

- update(deltaTime)
- render(context)
- updateEntities(deltaTime)
- checkCollisions()
- cleanupEntities()

La lógica del juego debe utilizar delta time.

Evitar que una caída de FPS provoque que la nave se mueva más lentamente o que los proyectiles cambien su velocidad.

Utilizar un timestep fijo para la simulación si resulta conveniente, con un acumulador y un límite de pasos para evitar el efecto de espiral de la muerte.

El renderizado puede ejecutarse con requestAnimationFrame.

Controlar correctamente el tiempo transcurrido cuando la pestaña pierde el foco.

Cuando el usuario cambie de pestaña:
- Pausar el gameplay o suspender su simulación.
- Evitar acumular un deltaTime gigantesco.
- Reanudar de manera controlada.

## 1.4. Instrumentación

Incorporar temporalmente un modo DEBUG accesible mediante F2.

Mostrar:

- FPS actuales.
- FPS promedio.
- Tiempo de actualización.
- Tiempo de renderizado.
- Cantidad de entidades.
- Cantidad de proyectiles.
- Cantidad de partículas.

El indicador debe permitir identificar si los tirones provienen de la simulación, el renderizado o la cantidad de objetos.

Objetivo:
- 60 FPS estables en equipos de escritorio normales.
- Evitar caídas bruscas de rendimiento.
- Mantener un tiempo de frame cercano a 16.67 ms.

No simular FPS ni mostrar valores inventados.

---

# 2. REDISEÑO COMPLETO DEL AUDIO DE CONVERSACIONES

El audio actual de las conversaciones es incorrecto.

Actualmente produce un pitido que aumenta progresivamente su tono y volumen.

Eliminar por completo ese comportamiento.

No quiero un tono continuo, un oscilador ascendente ni una alarma.

Quiero un sonido de diálogo inspirado en los efectos de escritura de Undertale.

## 2.1. Nuevo sonido de escritura

Cada personaje debe tener un efecto de voz textual propio.

HOLLOW KNIGHT:

- Sonido corto.
- Tono ligeramente agudo.
- Textura electrónica.
- Sensación de pequeños golpes digitales.
- Timbre suave y misterioso.

ERICK:

- Sonido ligeramente más grave.
- Textura digital.
- Ritmo de escritura algo más informal.
- Timbre diferente al del Caballerito.

El sonido debe parecer una máquina de escribir electrónica distorsionada.

No debe parecer un pitido de frecuencia creciente.

Utilizar síntesis procedural mediante Web Audio API, Tone.js o ZzFX.

Investigar las capacidades de las librerías instaladas y reutilizar la infraestructura existente.

Crear sonidos de corta duración, con envolventes rápidas y pequeñas variaciones de tono.

El sonido debe tener:
- Ataque rápido.
- Duración breve.
- Caída rápida de volumen.
- Pequeña distorsión o saturación controlada.
- Variaciones sutiles entre caracteres.

No reproducir el efecto en espacios, saltos de línea ni caracteres sin contenido.

## 2.2. Control del efecto

El efecto de escritura debe respetar la velocidad de aparición del texto.

Evitar generar un sonido por cada carácter a velocidades excesivas.

Implementar un pequeño intervalo entre sonidos para que el resultado no se convierta en ruido continuo.

No aumentar automáticamente el volumen ni el tono conforme avanza una frase.

Cuando el usuario complete una línea de diálogo:
- Detener inmediatamente los sonidos de escritura.
- No dejar osciladores activos.
- No dejar colas de audio innecesarias.

Cuando cambie el interlocutor, utilizar un pequeño efecto de transición.

El usuario debe poder regular o silenciar estos sonidos.

## 2.3. Otros sonidos de conversación

Generar efectos adicionales:

- Aparición del personaje.
- Apertura de caja de diálogo.
- Cambio de interlocutor.
- Confirmación.
- Mensaje importante.
- Aparición de HAPPY BIRTHDAY.
- Interacciones humorísticas.

Evitar que todos los eventos utilicen el mismo sonido.

---

# 3. SONIDOS DE DISPARO: IDENTIDAD ARCADE

Los disparos actuales necesitan mucha más personalidad.

Quiero sonidos cortos, enérgicos y reconocibles, del estilo:

"PIU"
"PEW"
"ZAP"
"PAK"

No utilizar pitidos largos.

No utilizar una frecuencia creciente como sonido principal.

## 3.1. Arma del jugador

Crear un efecto principal de disparo con:

- Ataque inmediato.
- Caída rápida.
- Pequeño componente electrónico.
- Sensación de disparo láser.
- Frecuencia y timbre consistentes.

Debe sonar como un disparo arcade retro.

Cada disparo debe tener una duración corta.

Crear pequeñas variaciones controladas para evitar que todos los disparos sean absolutamente idénticos.

## 3.2. Otros sonidos de gameplay

Crear sonidos diferenciados para:

- Disparo normal.
- Disparo cargado.
- Disparo enemigo.
- Proyectil pesado.
- Impacto.
- Destrucción de enemigo pequeño.
- Destrucción de enemigo pesado.
- Explosión de jefe.
- Recibir daño.
- Activar dash.
- Terminar invulnerabilidad.
- Recuperar el dash.

Los efectos deben tener prioridad adecuada.

Por ejemplo, no permitir que cientos de disparos simultáneos creen cientos de voces de audio acumuladas.

Implementar limitación de voces o agrupación de eventos repetitivos.

Los sonidos de disparos deben acompañar el gameplay sin saturar la mezcla.

---

# 4. NUEVA MECÁNICA: DASH

Implementar una habilidad de dash para la nave.

El dash debe permitir al jugador realizar un desplazamiento rápido en la dirección de movimiento.

## 4.1. Controles

Asignar:

- SHIFT izquierdo: dash.
- ESPACIO o Z: disparar.
- WASD o flechas: movimiento.

Evitar que las teclas provoquen scroll.

El dash debe funcionar tanto con teclado como con una pulsación independiente del movimiento normal.

## 4.2. Comportamiento

Características iniciales:

- Duración aproximada: 250 ms.
- Cooldown aproximado: 2.5 segundos.
- Desplazamiento claramente más rápido que el movimiento normal.
- Efecto visual de estela.
- Efecto sonoro propio.
- Breve periodo de invulnerabilidad durante el dash.

Los valores deben ser configurables.

El dash no debe permitir salir de los límites del escenario.

El desplazamiento debe sentirse inmediato y contundente.

No convertirlo en un teletransporte.

No permitir mantener SHIFT para repetirlo automáticamente.

Debe activarse una vez por pulsación.

## 4.3. Dirección

Si el jugador se está moviendo:
- El dash debe realizarse en la dirección de movimiento.

Si no se está moviendo:
- Realizar el dash en la última dirección válida.
- Si no existe una dirección anterior, utilizar la dirección vertical superior.

Normalizar el vector de movimiento para evitar que los desplazamientos diagonales sean más rápidos.

## 4.4. Indicador visual del dash

Añadir un indicador visible en el HUD.

Debe mostrar:

- Estado disponible.
- Estado en cooldown.
- Progreso de recuperación.
- Estado de dash activo.

Cuando esté disponible:

Mostrar un indicador verde brillante con la palabra DASH o READY.

Cuando se utilice:

Mostrar una animación de consumo.

Durante la recuperación:

Mostrar una barra o medidor que se vaya rellenando progresivamente.

Cuando se recupere:

Reproducir un pequeño sonido de confirmación y realizar un destello visual.

El indicador debe ser visible sin distraer del combate.

Ubicarlo cerca de la información de vidas y puntuación.

No utilizar temporizadores independientes que puedan desincronizarse de la simulación del juego.

El estado del cooldown debe depender del reloj interno del gameplay.

## 4.5. Balance

El dash debe servir para esquivar patrones de proyectiles.

No debe permitir ignorar todos los ataques.

La invulnerabilidad debe ser breve y limitada al dash.

Al terminar, puede existir un periodo mínimo de recuperación visual antes de permitir recibir daño.

Evitar que el jugador pueda encadenar dashes de manera indefinida.

---

# 5. DIRECCIÓN ARTÍSTICA: ACERCARSE MUCHO MÁS A ZERORANGER

Quiero una mejora importante en la fidelidad estética.

La referencia principal es ZeroRanger, desarrollado por System Erasure.

Investiga y analiza:

- Capturas oficiales.
- Gameplay.
- Presentación de enemigos.
- Fondos.
- Jefes.
- Interfaz.
- Proyectiles.
- Animaciones.
- Paleta.
- Efectos visuales.
- Diseño de las oleadas.

No copiar assets, sprites, música, código ni elementos protegidos.

Crear recursos originales mediante Canvas y CSS que reproduzcan las decisiones visuales y de diseño que hacen reconocible al género y a ZeroRanger.

## 5.1. Paleta

No limitar todo a verde y naranja.

Utilizar una paleta reducida de aproximadamente ocho colores.

Verde y naranja deben ser protagonistas.

Utilizar colores secundarios únicamente para mejorar el contraste y diferenciar elementos.

Definir una paleta centralizada mediante constantes.

No introducir colores aleatorios.

Toda la interfaz, enemigos, proyectiles y escenarios deben respetar esta paleta.

## 5.2. Pixel art

El juego debe tener una resolución lógica baja.

Dibujar los elementos en esa resolución y escalar posteriormente sin interpolación.

Evitar que los sprites parezcan formas vectoriales modernas con bordes suavizados.

La nave, enemigos y jefes deben tener:

- Siluetas claras.
- Detalles geométricos.
- Contornos definidos.
- Animaciones por cuadros.
- Proporciones consistentes.

No dibujar todo mediante círculos y rectángulos básicos.

Se pueden utilizar polígonos, patrones de píxeles, máscaras y pequeñas animaciones generadas proceduralmente.

## 5.3. Enemigos y animaciones

Mejorar notablemente los enemigos existentes.

Crear animaciones de:
- Entrada.
- Movimiento.
- Ataque.
- Daño.
- Destrucción.

Cada enemigo debe sentirse como una entidad diseñada, no como una figura geométrica genérica.

Incorporar pequeñas diferencias de animación y movimiento.

## 5.4. Escenario

El fondo debe tener una composición visual más elaborada.

Crear escenarios originales inspirados en instalaciones mecánicas y estructuras alienígenas.

Utilizar diferentes planos de profundidad.

Implementar desplazamiento vertical y elementos de escenario con movimiento.

Añadir cambios de entorno entre oleadas.

Evitar el fondo de estrellas genérico como único elemento visual.

## 5.5. Proyectiles

Los proyectiles deben tener diseños reconocibles.

Diferenciar claramente:
- Disparos del jugador.
- Disparos enemigos.
- Proyectiles pesados.
- Proyectiles del jefe.

Utilizar formas geométricas y animaciones de brillo sencillas.

No hacer que todos los proyectiles sean círculos del mismo tamaño.

La prioridad es que sean legibles y fáciles de esquivar.

## 5.6. Interfaz

Mejorar la composición del HUD.

Utilizar una interfaz arcade integrada con el escenario.

No utilizar tarjetas modernas ni componentes con estética de dashboard.

Mostrar puntuación, vidas, estado del dash y barra del jefe de forma compacta.

Utilizar tipografía monoespaciada o pixelada.

## 5.7. Inspiración en la presentación de ZeroRanger

Prestar especial atención a:

- Consistencia entre sprites y escenarios.
- Animaciones de varios cuadros.
- Paleta limitada.
- Lectura clara de los proyectiles.
- Presentación de enemigos y jefes.
- Transiciones entre secuencias.
- Ritmo de las oleadas.
- Identidad visual coherente.

El resultado debe parecer un pequeño shooter arcade completo, no una demostración técnica de Canvas.

---

# 6. CONTROL DE CALIDAD Y PRUEBAS

Después de implementar las mejoras, probar específicamente:

### Rendimiento
- Gameplay con pocos enemigos.
- Gameplay con muchos proyectiles.
- Gameplay durante una explosión grande.
- Gameplay con partículas.
- Gameplay con jefe y múltiples patrones.
- Pausa y reanudación.
- Cambio de pestaña.

### Audio
- Conversación con Hollow Knight.
- Conversación con Erick.
- Conversación entre ambos.
- Disparos repetidos.
- Explosiones.
- Dash.
- GAME OVER.
- Transiciones.

Comprobar que no se acumulen sonidos ni osciladores.

### Dash
- Activación.
- Dirección.
- Cooldown.
- Indicador.
- Invulnerabilidad.
- Recuperación.
- Límites del escenario.

### Visual
- Escalado.
- Resolución.
- Claridad de proyectiles.
- Animaciones.
- Consistencia de la paleta.

---

# 7. ENTREGA

No te limites a modificar código y afirmar que funciona.

Ejecuta la aplicación y verifica la compilación.

Documenta:

- Causas encontradas de los tirones.
- Optimizaciones implementadas.
- Cambios realizados en el sistema de audio.
- Nuevos sonidos generados.
- Funcionamiento del dash.
- Mejoras artísticas realizadas.
- Problemas que todavía deban corregirse.

No sacrifiques la calidad visual para conseguir rendimiento si existen otras soluciones técnicas.

La prioridad es conseguir un gameplay fluido, satisfactorio, visualmente coherente y con una identidad arcade mucho más cercana a ZeroRanger.