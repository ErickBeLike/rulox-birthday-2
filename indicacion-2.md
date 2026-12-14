# RULOX BIRTHDAY — SEGUNDA FASE DE DESARROLLO
## Audio procedural, rediseño del gameplay, diálogos y pulido audiovisual

Actúa como un desarrollador senior especializado en Angular, TypeScript, HTML5 Canvas, videojuegos arcade 2D, síntesis de audio y diseño de interfaces.

El proyecto ya tiene una primera implementación funcional. Tu tarea es mejorarla sustancialmente sin destruir ni reemplazar innecesariamente lo que ya funciona.

IMPORTANTE:
- Inspecciona primero el código existente.
- Comprende la arquitectura y el flujo actual.
- Identifica qué componentes y servicios ya están implementados.
- Modifica los archivos existentes cuando corresponda.
- No dupliques componentes ni servicios.
- No reconstruyas la aplicación desde cero.
- Conserva las funcionalidades actuales, incluyendo el sistema de derrota, continuar, reintentar y omitir.
- No elimines funcionalidades para simplificar el trabajo.

La prioridad es conseguir una experiencia mucho más pulida, expresiva y cercana a la identidad de ZeroRanger.

---

# 1. SISTEMA DE AUDIO COMPLETO Y PROCEDURAL

Actualmente la experiencia necesita mucho más trabajo audiovisual.

No quiero tener que buscar, descargar ni proporcionar manualmente archivos de sonido para cada interacción.

Implementa un sistema de audio que genere los sonidos y la música mediante síntesis de audio en tiempo real.

## Dependencias

Instala y utiliza:

npm install tone zzfx (Ya instalado)

Utiliza:

- Tone.js para música, sintetizadores, melodías, secuencias y ambientes.
- ZzFX para efectos de sonido cortos y procedurales.

Consulta las APIs y los tipos disponibles en las versiones realmente instaladas. No inventes métodos ni asumas firmas de funciones.

No descargues archivos de audio de ZeroRanger, Hollow Knight ni de otros juegos.

Todos los sonidos deben ser originales y generados proceduralmente.

## AudioService

Amplía el AudioService existente para centralizar el control de audio.

Debe gestionar:

- Música de fondo.
- Efectos de sonido.
- Volumen maestro.
- Volumen de música.
- Volumen de efectos.
- Silenciar y reactivar.
- Transiciones entre pistas.
- Detener música al cambiar de escena cuando corresponda.
- Evitar la reproducción simultánea accidental de múltiples pistas.
- Liberar recursos correctamente.

Debe existir un mecanismo para desbloquear el AudioContext mediante la primera interacción del usuario.

No intentes reproducir audio automáticamente antes de que el navegador lo permita.

## Sonidos de conversaciones

Generar sonidos para:

- Aparición de un personaje.
- Aparición de una caja de diálogo.
- Escritura de texto.
- Finalización de una frase.
- Cambio de interlocutor.
- Aparición de un mensaje especial.
- Pausas dramáticas.
- Transiciones entre conversaciones.

Los sonidos de escritura no deben ser excesivamente frecuentes ni molestos.

Crear variaciones sutiles para evitar que cada carácter produzca exactamente el mismo sonido.

## Sonidos de gameplay

Generar sonidos originales para:

- Disparo del jugador.
- Disparo enemigo.
- Impacto de proyectil.
- Destrucción de enemigos.
- Explosiones.
- Recibir daño.
- Perder una vida.
- Recoger objetos.
- Activar mejoras.
- Aparición de jefe.
- Cambio de fase del jefe.
- GAME OVER.
- CONTINUE.
- VICTORIA.

Los sonidos deben tener identidad arcade, electrónica y retro.

## Música procedural

Crear al menos tres composiciones originales:

### A. Intro
Ambiente oscuro, misterioso y minimalista.

Debe acompañar la aparición del Caballerito y sus conversaciones.

### B. Gameplay
Música arcade energética, rápida y electrónica.

Debe tener:
- Melodía principal.
- Bajo.
- Percusión.
- Arpegios.
- Variaciones.
- Ritmo constante.
- Sensación de urgencia.

Evitar que sea una simple secuencia de pitidos aleatorios.

Crear una composición musical estructurada, con patrones, compases y progresión.

### C. Epílogo
Música tranquila, ligera y ligeramente cómica.

Debe permitir escuchar claramente las conversaciones.

## Transiciones musicales

Realizar crossfades entre las composiciones.

Cuando termine el gameplay y comience la felicitación, la música debe cambiar de manera intencionada.

Evitar cortes abruptos, excepto cuando sean un recurso dramático.

IMPORTANTE: el sistema de audio no debe bloquear el gameplay ni generar errores si el usuario tiene el sonido desactivado.

---

# 2. REDISEÑO DE LAS CONVERSACIONES Y PERSONAJES

Hay un problema visual que debe corregirse.

Actualmente las imágenes de los personajes pueden aparecer detrás de las cajas de diálogo o como elementos independientes de la escena.

Quiero cambiar completamente ese comportamiento.

## Personajes dentro de las cajas

Las imágenes de Hollow Knight y Erick deben aparecer exclusivamente dentro de sus respectivas cajas de conversación.

No deben existir retratos flotantes, imágenes gigantes detrás del texto ni personajes duplicados en el fondo.

El escenario debe permanecer limpio.

La caja de conversación contendrá:

- Imagen del personaje.
- Nombre del personaje.
- Texto.
- Indicador para continuar.

La imagen debe tener un tamaño controlado y conservar su proporción.

No deformar los JPG ni recortar las caras de manera incorrecta.

## Conversaciones entre dos personajes

Actualmente se utiliza una única caja de diálogo para ambos personajes.

Quiero cambiarlo.

Cuando exista una conversación entre Hollow Knight y Erick, deben aparecer DOS cajas de diálogo independientes.

Distribución propuesta:

- Hollow Knight: caja alineada a la izquierda.
- Erick: caja alineada a la derecha.

Cada caja debe tener su propio retrato, nombre y texto.

No colocar ambos personajes dentro de una sola caja.

No fusionar los mensajes de los dos personajes.

Cuando hable uno de ellos:
- Su caja debe destacar visualmente.
- La caja del otro puede permanecer visible, pero atenuada o mostrando su último mensaje.
- El personaje activo debe ser claramente identificable.

Cuando se trate de un monólogo:
- Mostrar únicamente la caja del personaje que habla.
- No mostrar una segunda caja vacía.

Las cajas deben tener estilos ligeramente diferentes:

HOLLOW KNIGHT:
- Estética oscura.
- Bordes discretos.
- Tipografía elegante.
- Detalles inspirados en Hollow Knight.

ERICK:
- Interfaz más desenfadada.
- Estilo visual ligeramente más informal.
- Algún detalle de color distintivo.

Mantener una composición equilibrada y responsive.

---

# 3. REDISEÑO PROFUNDO DEL GAMEPLAY — ZERO RANGER

Esta es una de las partes más importantes de la actualización.

El gameplay actual necesita una mejora considerable.

No quiero simplemente un shooter genérico con una nave que dispara círculos.

Quiero una experiencia inspirada visual y mecánicamente en ZeroRanger, conservando una implementación original.

Referencia visual y conceptual:
ZeroRanger de System Erasure.

Consultar su página oficial, capturas, notas de desarrollo, entrevistas y análisis de jugadores.

No copiar directamente sus sprites, música, escenarios ni código.

La intención es estudiar sus decisiones de diseño y recrear una experiencia con una identidad visual semejante.

## 3.1. Identidad visual

Implementar una paleta limitada y consistente.

Paleta principal:

- Negro profundo.
- Verde brillante.
- Verde oscuro.
- Naranja intenso.
- Naranja oscuro.
- Blanco o tonos neutros únicamente para contraste.

Utilizar una cantidad limitada de colores.

No introducir gradientes modernos, colores pastel, neones de múltiples tonalidades ni efectos visuales que rompan la estética.

El aspecto debe recordar a un shooter arcade de pixel art.

La resolución lógica debe ser fija y los gráficos deben escalar mediante nearest-neighbor o una técnica equivalente que evite el suavizado de los píxeles.

Toda la interfaz del gameplay debe respetar la misma identidad visual.

## 3.2. Escenario

El escenario debe desplazarse verticalmente de manera continua.

No quiero un fondo estático.

Crear un entorno original mediante Canvas:

- Estructuras geométricas.
- Instalaciones alienígenas.
- Líneas de energía.
- Formaciones mecánicas.
- Elementos de profundidad.
- Partículas ambientales.
- Elementos que sugieran movimiento y velocidad.

El fondo debe tener diferentes capas de desplazamiento para crear profundidad.

Evitar fondos excesivamente cargados que dificulten identificar los proyectiles.

Crear variaciones durante el nivel para que el escenario evolucione.

## 3.3. Nave del jugador

Rediseñar la nave.

No utilizar un simple triángulo.

Debe tener una silueta reconocible de nave arcade:

- Cabina.
- Alas.
- Propulsores.
- Núcleo central.
- Detalles geométricos.
- Animación de propulsión.

Utilizar Canvas para dibujarla.

Añadir una animación de movimiento y pequeñas partículas en los propulsores.

El disparo debe salir visualmente de la nave y tener una trayectoria clara.

Implementar un sistema de disparo consistente.

## 3.4. Enemigos

Crear diferentes tipos de enemigos.

No utilizar exclusivamente un único enemigo repetido.

Como mínimo:

1. Enemigo básico: movimientos sencillos y disparos individuales.
2. Enemigo rápido: entra y sale de la pantalla mediante trayectorias curvas.
3. Enemigo pesado: mayor resistencia y ataques más intensos.
4. Enemigo de formación: aparece junto con otros enemigos y genera patrones coordinados.
5. Enemigo especial: utiliza ataques de proyectiles en abanico.

Cada enemigo debe tener:

- Silueta diferenciada.
- Animación.
- Resistencia.
- Comportamiento.
- Patrón de ataque.
- Efecto de destrucción.

Los enemigos deben aparecer en oleadas y formaciones, no mediante generación completamente aleatoria.

## 3.5. Bullet patterns

Implementar patrones de proyectiles variados.

Como mínimo:

- Disparo individual.
- Disparo doble.
- Abanico.
- Disparo radial.
- Espiral.
- Ondas alternadas.
- Patrones dirigidos hacia el jugador.
- Patrones de zona.

Los proyectiles deben ser visualmente diferenciables.

Utilizar proyectiles geométricos y formas originales.

No hacer que todos los enemigos disparen simultáneamente sin lógica.

La dificultad debe incrementarse de manera progresiva.

Los patrones deben ser visualmente interesantes, pero siempre permitir identificar zonas seguras.

No generar combinaciones imposibles de esquivar.

## 3.6. Sistema de colisiones

Mejorar las colisiones.

El jugador debe tener una hitbox más pequeña que su representación visual.

Añadir una pequeña indicación visual de su punto vulnerable.

Cuando reciba daño:

- Mostrar un destello.
- Aplicar un breve periodo de invulnerabilidad.
- Reproducir un efecto sonoro.
- Reducir las vidas.
- Evitar recibir múltiples impactos en un solo instante.

El daño debe sentirse claro y justo.

## 3.7. Jefe final

Crear un jefe con identidad propia.

Debe ocupar una parte importante de la pantalla.

No debe ser simplemente un enemigo grande.

Implementar como mínimo tres fases:

FASE 1:
Ataques relativamente sencillos y predecibles.

FASE 2:
Mayor cantidad de proyectiles y patrones combinados.

FASE 3:
Ataques más intensos y una pequeña secuencia de desesperación final.

Mostrar barra de vida, indicador de fase y efectos al recibir daño.

Cuando cambie de fase, debe producirse una pequeña transición visual y sonora.

Cuando sea derrotado, ejecutar una explosión considerable con partículas, destellos y un pequeño impacto de pantalla.

## 3.8. HUD

Rediseñar completamente la interfaz de juego.

Mostrar:

- SCORE.
- HIGH SCORE.
- LIVES.
- PLAYER.
- BOSS HP cuando corresponda.
- Indicadores de estado.

Utilizar tipografía monoespaciada o pixelada.

Mantener la interfaz discreta y ordenada.

El HUD no debe ocupar demasiado espacio de juego.

## 3.9. Efectos visuales

Incorporar:

- Scanlines.
- Ligera curvatura o distorsión CRT opcional.
- Pequeño ruido visual.
- Flash al disparar.
- Explosiones.
- Partículas.
- Screen shake moderado.
- Parpadeos.
- Destellos al derrotar jefes.
- Transiciones entre oleadas.

No abusar de los efectos hasta dificultar la visibilidad de los proyectiles.

La prioridad es la legibilidad y la fluidez.

## 3.10. Rendimiento

Mantener una simulación estable, idealmente a 60 FPS.

Implementar correctamente:
- requestAnimationFrame.
- Delta time.
- Escalado del Canvas.
- Sistema de entidades.
- Pooling de proyectiles cuando sea conveniente.
- Limpieza de objetos fuera de pantalla.
- Pausa y reanudación.
- Reinicio completo.
- Limpieza de eventos.

Evitar fugas de memoria y múltiples ciclos de animación.

---

# 4. SISTEMA DE CONVERSACIONES — AMPLIACIÓN IMPORTANTE

Quiero ampliar considerablemente el epílogo.

La conversación final debe ser mucho más extensa, con abundantes intervenciones de Erick, bromas, interrupciones y diálogos absurdos.

La personalidad de Erick debe ser informal, bromista, ligeramente insultante y espontánea.

Utilizar expresiones como:

- Manín.
- Gordo.
- Seboso.
- Fokin.
- XDDDD.
- JAJAJA.
- Na'.
- Vro.
- En fin.
- Ya puedes salir.

No convertir los diálogos en un discurso sentimental exagerado.

Debe sentirse como una conversación real entre familiares que tienen confianza y se molestan mutuamente.

## 4.1. Monólogos de Erick

Añadir una gran cantidad de mensajes en los que Erick hable solo.

Ejemplos:

"Bueno, creo que ya podemos empezar."

"¿Sigues ahí, gordo?"

"Qué bueno, pensé que te habías quedado dormido."

"Por cierto, espero que te haya gustado el jueguito."

"Me costó más trabajo del que debería admitir."

"Y sí, todo esto lo hice para molestarte."

"Espero que aprecies el esfuerzo, desgraciado."

"Porque yo sí podría estar haciendo cosas productivas."

"Pero aquí estamos."

"Un año más de vida."

"Un año más cerca de que te duelan las rodillas."

"Disfruta mientras todavía puedes levantarte sin hacer ruidos."

"JAJAJAJAJA."

"Bueno, ya."

"Creo."

"Ah, no."

"Se me olvidaba algo."

"¿Qué?"

"No sé."

"Se me olvidó."

"En fin."

## 4.2. Conversaciones entre Erick y Hollow Knight

Añadir numerosas conversaciones entre ambos.

Cada personaje debe tener su propia caja de diálogo independiente.

Ejemplos:

HOLLOW KNIGHT:
"¿Siempre hablas tanto?"

ERICK:
"Solamente cuando tengo público."

HOLLOW KNIGHT:
"No parece que te estén escuchando."

ERICK:
"Es mi primo, está acostumbrado."

---

HOLLOW KNIGHT:
"¿Por qué me elegiste para esto?"

ERICK:
"Porque eres pequeño."

HOLLOW KNIGHT:
"¿Y eso qué tiene que ver?"

ERICK:
"Quedabas bien en la pantalla."

---

HOLLOW KNIGHT:
"Creo que ya deberíamos terminar."

ERICK:
"¿Tienes prisa?"

HOLLOW KNIGHT:
"No."

ERICK:
"Entonces cállate."

---

HOLLOW KNIGHT:
"¿Qué significa XDDDD?"

ERICK:
"Una forma de comunicación superior."

HOLLOW KNIGHT:
"No lo entiendo."

ERICK:
"Y no estás preparado para entenderlo."

---

HOLLOW KNIGHT:
"¿De verdad todo esto era para felicitarlo?"

ERICK:
"Sí."

HOLLOW KNIGHT:
"Podrías haber escrito un mensaje."

ERICK:
"Podrías haberte quedado en tu videojuego."

---

## 4.3. Más bromas de Erick

Incluir variaciones de estas frases:

"Qué bonita experiencia, ¿verdad?"

"Ahora puedes volver a tus asuntos de gordo."

"Espero que este año sí aprendas a esquivar."

"Lo de los reflejos no era una broma."

"Si llegaste hasta aquí sin saltarte nada, felicidades."

"Si te saltaste el nivel, no tenemos palabras."

"Bueno, sí tenemos, pero mejor no las decimos."

"¿Ya reclamaste el regalo?"

"Que no se te olvide entrar a Steam."

"No, no es una estafa."

"Bueno, eso diría alguien que estuviera haciendo una estafa."

"JAJAJA."

"Te quiero, desgraciado."

"Pero no te emociones."

"Feliz cumpleaños, Rulox."

## 4.4. Sistema de diálogos adicionales

Implementar una secuencia de epílogo más larga y con pequeños eventos.

No mostrar todos los mensajes de golpe.

Distribuirlos mediante interacciones y pausas.

Algunas intervenciones deben aparecer después de que parezca que la conversación terminó.

Ejemplos:

- Mensaje inesperado después de unos segundos.
- Hollow Knight interrumpiendo a Erick.
- Erick contestando a algo que no se ha preguntado.
- Una pausa incómoda.
- Un mensaje que parece despedida pero no lo es.
- Una última broma al intentar salir.

No utilizar aleatoriedad sin control.

Crear una secuencia principal definida y pequeños diálogos opcionales seleccionados de una colección.

No repetir inmediatamente una misma frase.

## 4.5. Personalidad y coherencia

Es importante que los mensajes de Erick no parezcan frases genéricas de un asistente.

Mantener un lenguaje mexicano informal, natural y espontáneo.

Utilizar humor absurdo, bromas familiares y referencias a la experiencia de juego.

No inventar acontecimientos personales concretos que no estén definidos.

Dejar los diálogos organizados en una estructura de datos TypeScript para poder modificarlos fácilmente sin tocar la lógica de presentación.

---

# 5. REVELACIÓN DEL CUMPLEAÑOS

Mejorar la escena de felicitación.

Debe existir una transición audiovisual desde el jefe final hasta el mensaje de cumpleaños.

Incluir:

- Explosión del jefe.
- Congelación breve de pantalla.
- Aparición del mensaje HAPPY BIRTHDAY.
- Efectos de celebración.
- Fanfarria original generada mediante síntesis.
- Información del regalo de Steam.

Mantener una presentación arcade, evitando una tarjeta de cumpleaños convencional.

---

# 6. CRITERIOS DE ACEPTACIÓN

No considerar terminada esta actualización hasta cumplir los siguientes puntos:

1. Todas las escenas tienen efectos de sonido.
2. Existe música original para intro, gameplay y epílogo.
3. El audio funciona después de una interacción inicial.
4. Las imágenes de los personajes aparecen exclusivamente dentro de sus respectivas cajas.
5. Las conversaciones entre dos personajes utilizan dos cajas independientes.
6. Los monólogos muestran solamente una caja.
7. El gameplay tiene un fondo con desplazamiento vertical.
8. La nave tiene una silueta y animación propias.
9. Existen al menos cinco tipos de enemigos.
10. Existen distintos patrones de proyectiles.
11. El jefe tiene al menos tres fases.
12. El HUD tiene una identidad arcade consistente.
13. Los efectos visuales no perjudican la legibilidad.
14. El epílogo tiene una cantidad considerable de nuevos diálogos.
15. Existen tanto monólogos de Erick como conversaciones con Hollow Knight.
16. Se conserva el sistema de continuar, reintentar y omitir.
17. No existen errores en consola.
18. La aplicación compila correctamente.

## 7. ENTREGA

Trabaja directamente sobre el proyecto existente.

Implementa los cambios, no te limites a describirlos.

Al terminar, informa:

- Qué archivos modificaste.
- Qué dependencias instalaste.
- Cómo se genera el audio.
- Qué mejoras recibió el gameplay.
- Cuántos diálogos nuevos incorporaste.
- Qué limitaciones siguen existiendo.

Ejecuta una compilación de producción y corrige los errores encontrados.

La prioridad absoluta es conseguir una experiencia mucho más pulida y memorable para Rulox.