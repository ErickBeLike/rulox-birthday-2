# Octava fase: pulido de conversación, música, fondo animado y proyectiles

Trabaja sobre el proyecto actual. Esta fase debe ampliar y pulir las funcionalidades existentes, no reconstruirlas.

Antes de realizar cambios, inspecciona la arquitectura actual, los componentes de diálogo, el sistema de escenas, el renderizado Canvas y la ubicación de los recursos.

Conserva todas las mecánicas, animaciones, personajes, estadísticas y transiciones que ya funcionan.

# 1. Conversación final: ambos personajes siempre visibles

La conversación final ya tiene el diseño visual correcto basado en los recuadros del diálogo inicial de Hollow Knight.

Quiero conservar exactamente ese diseño, pero modificar el comportamiento de los dos recuadros.

## 1.1. Los dos recuadros deben permanecer fijos

Actualmente, los recuadros pueden desaparecer dependiendo de quién esté hablando.

Esto debe corregirse.

El comportamiento debe ser el siguiente:

- Al inicio de la aplicación, Hollow Knight conserva su presentación original con su único recuadro.
- Cuando se entra a la escena de conversación final entre Hollow Knight y Erick, aparecen ambos recuadros.
- Desde ese momento, los dos recuadros permanecen visibles hasta que termina la conversación.
- Ninguno debe desaparecer, ocultarse, desmontarse ni cambiar de posición cuando le corresponda hablar al otro.
- Ambos deben conservar sus dimensiones y posiciones fijas.

La disposición actual debe mantenerse: Hollow Knight a la izquierda y Erick a la derecha, ambos en la zona inferior de la pantalla, con sus respectivos márgenes y separación.

## 1.2. Opacidad según el personaje que habla

Quiero que sea visualmente evidente quién tiene el turno.

Cuando Hollow Knight esté hablando:
- Su recuadro y retrato deben mostrarse con opacidad completa.
- El recuadro y retrato de Erick deben verse ligeramente transparentes.

Cuando Erick esté hablando:
- Su recuadro y retrato deben mostrarse con opacidad completa.
- El recuadro y retrato de Hollow Knight deben verse ligeramente transparentes.

Utiliza una opacidad aproximada de 50–60% para el personaje que no está hablando.

El cambio debe ser suave, con una pequeña transición de opacidad, sin mover ni redimensionar los elementos.

No apliques la transparencia al fondo general de la escena.

## 1.3. Mensaje de espera "..."

Cuando uno de los personajes no tenga una intervención activa, su recuadro no debe quedarse vacío.

Debe mostrar exactamente:

`...`

Ejemplo:

- Hollow Knight habla: su recuadro muestra su mensaje normal. Erick muestra `...` y está ligeramente transparente.
- Erick habla: su recuadro muestra su mensaje normal. Hollow Knight muestra `...` y está ligeramente transparente.

Cuando vuelva el turno del personaje, los tres puntos deben sustituirse por su siguiente intervención.

El mensaje `...` debe:
- Mantener el tamaño de letra correspondiente al personaje.
- Permanecer dentro del recuadro original.
- No provocar cambios en las dimensiones del recuadro.
- No iniciar una animación de escritura independiente que interfiera con la conversación.

**Importante:** los tres puntos son un mensaje de espera visual. No deben contar como una línea adicional ni requerir una interacción para avanzar.

## 1.4. Añadir muchas más líneas de conversación

Quiero ampliar considerablemente la conversación final. La actual se siente demasiado corta.

Añade bastantes intervenciones nuevas, conservando el humor y la personalidad que ya tienen los personajes.

Necesito variedad en los siguientes tipos:

- Conversaciones entre Hollow Knight y Erick.
- Conversaciones entre Erick y Hollow Knight.
- Monólogos de Hollow Knight.
- Monólogos de Erick.

La conversación debe alternar naturalmente entre ambos personajes. No quiero que un personaje tenga diez intervenciones seguidas sin que el otro participe, salvo cuando el propio chiste lo justifique.

### Personalidad y estilo

**Hollow Knight:**
- Seco.
- Directo.
- Algo confundido por las ocurrencias de Erick.
- Respuestas cortas y sarcásticas.
- Puede cuestionar la lógica de lo que está ocurriendo.

**Erick:**
- Informal.
- Bromista.
- Sarcástico.
- Con humor de confianza entre familiares.
- Puede burlarse de Hollow Knight, de Raúl y de la situación.
- No debe sonar como un narrador genérico ni como un texto formal de cumpleaños.

Mantén el estilo de las conversaciones existentes. No conviertas la escena en un discurso sentimental.

Puedes incorporar bromas sobre:
- El cumpleaños y el paso del tiempo.
- Los reflejos y la edad.
- El desarrollo del videojuego.
- Los bugs y errores de programación.
- La participación involuntaria de Hollow Knight.
- La relación entre Erick y Raúl.
- El propio hecho de estar dentro de un videojuego.

Añade suficientes líneas para que la conversación final dure considerablemente más que la versión actual.

No elimines ninguna línea existente. Integra las nuevas intervenciones en una secuencia coherente.

## 1.5. Control del diálogo

Conserva el controlador único de conversación.

- Un clic en cualquier parte de la pantalla avanza el diálogo.
- ENTER también avanza.
- Si el texto está escribiéndose, la primera interacción completa la línea.
- La siguiente interacción avanza a la siguiente intervención.
- Los mensajes `...` no cuentan como intervenciones.
- Un solo clic o pulsación nunca debe provocar dos avances.

# 2. Incorporar música y efectos de sonido

Ahora sí vamos a incorporar audio utilizando los archivos que ya están preparados.

Primero localiza los siguientes archivos dentro de los recursos del proyecto:

- `start-music.mp3`
- `menu-music.mp3`
- `bg-music.mp3`
- `lose-sound.mp3`
- `win-sound.mp3`
- `jeje.mp3`

No cambies sus nombres ni sustituyas los archivos por otros sonidos.

## 2.1. Música del inicio

Archivo: `start-music.mp3`

- Debe comenzar cuando aparece Hollow Knight al inicio de la aplicación.
- Debe reproducirse en bucle infinito.
- Debe mantenerse durante la escena inicial.
- Debe detenerse o realizar una transición de volumen cuando se abandone esa escena.

## 2.2. Música del menú de selección

Archivo: `menu-music.mp3`

- Debe comenzar cuando aparece el menú de selección de personajes.
- Debe reproducirse en bucle infinito.
- Debe sustituir a la música del inicio.
- No deben reproducirse ambas canciones simultáneamente.

## 2.3. Música del gameplay

Archivo: `bg-music.mp3`

- Debe comenzar en cuanto empieza el gameplay.
- Debe reproducirse en bucle infinito durante la partida.
- Debe sustituir a la música del menú.
- Al perder o ganar, debe detenerse correctamente para permitir el sonido correspondiente.

## 2.4. Sonido al perder

Archivo: `lose-sound.mp3`

- Debe reproducirse cuando el jugador pierde.
- Representa una explosión.
- Debe reproducirse una sola vez por derrota.
- No debe entrar en bucle.
- No debe repetirse por cada actualización del juego ni por cada cambio de estado de la pantalla de derrota.

## 2.5. Sonido y música al ganar

Archivo: `win-sound.mp3`

- Debe comenzar exactamente cuando se muestra el menú de victoria.
- Debe reproducirse en bucle infinito mientras permanezca esa pantalla.
- Debe sustituir a la música del gameplay.
- No debe comenzar antes de que aparezca el menú de victoria.

## 2.6. Música de la conversación final

Archivo: `jeje.mp3`

Este detalle es importante:

- Debe comenzar cuando Erick pronuncie su primera línea de toda la conversación final.
- No debe comenzar cuando aparece la escena, cuando aparece Hollow Knight ni cuando se muestra el primer recuadro.
- Debe comenzar exactamente en la primera intervención de Erick.
- Debe reproducirse en bucle infinito durante el resto de la conversación.
- No debe reiniciarse cada vez que Erick vuelva a hablar.
- Debe mantenerse sonando mientras Hollow Knight intervenga.
- Debe detenerse al abandonar la escena final.

## 2.7. Gestión general del audio

Implementa o adapta un único administrador de audio para gestionar los cambios de escena.

Requisitos:
- No reproducir dos músicas de fondo simultáneamente.
- No crear instancias nuevas de música en cada actualización del Canvas.
- Mantener correctamente los bucles.
- Detener las canciones anteriores al cambiar de escena.
- Evitar que los efectos de sonido se reproduzcan repetidamente por errores de actualización.
- Evitar fugas de memoria o acumulación de instancias de audio.
- Mantener los volúmenes configurables.

**Importante sobre los navegadores:** respeta las políticas de reproducción automática. Si el navegador bloquea el audio al iniciar, prepara la reproducción para desbloquearse mediante la primera interacción legítima del usuario y conserva la lógica de escenas. No muestres errores ni detengas el juego si el audio tarda en habilitarse.

No reincorpores Tone.js, ZzFX ni sistemas de síntesis procedural. Utiliza los archivos de audio proporcionados y las APIs nativas del navegador.

# 3. Fondo animado con desplazamiento infinito

Hay una nueva imagen preparada para utilizarse como fondo:

`bg.jpeg`

Dimensiones originales: 1512 × 2688 píxeles.

Quiero utilizarla como fondo del gameplay, con un desplazamiento vertical lento hacia abajo que simule que la nave avanza continuamente por el escenario.

## Comportamiento

- La imagen debe desplazarse verticalmente a velocidad constante y lenta.
- El movimiento debe ser continuo.
- Cuando la imagen salga completamente del área visible, debe volver a entrar por el extremo opuesto.
- El desplazamiento debe repetirse indefinidamente.
- No debe existir un instante donde aparezca un hueco negro o se note un reinicio brusco.
- Mantén la proporción original de la imagen.
- Adapta el renderizado al tamaño del Canvas sin deformarla.

Para conseguir el efecto infinito:
- Utiliza dos instancias de la misma imagen, una a continuación de la otra.
- Ambas deben desplazarse a la misma velocidad.
- Cuando una salga del área visible, debe reposicionarse inmediatamente después de la otra.
- Asegúrate de que no exista separación entre ellas.

Si los bordes superior e inferior de `bg.jpeg` no coinciden visualmente, implementa una transición o unión que disimule el empalme. No permitas que se note un corte al repetirse la imagen.

El fondo debe permanecer detrás de los elementos del gameplay y no interferir con enemigos, proyectiles, jugador, HUD ni colisiones.

La velocidad de desplazamiento debe ser configurable para futuros ajustes.

# 4. Cambiar los sprites de los proyectiles del jugador

Nuevo recurso:

`py-pj.png`

Este archivo ya está orientado hacia arriba, por lo que debe utilizarse directamente como sprite de los proyectiles del jugador.

Cambios:
- Sustituye el sprite visual actual de los proyectiles del jugador por `py-pj.png`.
- Respeta su orientación original.
- No lo gires ni inviertas innecesariamente.
- Conserva las diferencias de distribución entre Decker y Rybb.
- Ajusta las dimensiones visuales para que el proyectil se vea correctamente respecto a las naves y enemigos.

**Hitbox:**
- Conserva exactamente el sistema de hitbox que ya utilizan los proyectiles del jugador.
- La imagen nueva es únicamente visual.
- No utilices las dimensiones de la imagen como dimensiones automáticas de colisión.
- No alteres el daño, velocidad, alcance ni cadencia por cambiar el sprite.

# 5. Cambiar los sprites de los proyectiles enemigos

Nuevo recurso:

`py-enemy.png`

Este archivo debe utilizarse para representar visualmente los proyectiles disparados por los enemigos.

Cambios:
- Sustituye el sprite visual actual de los proyectiles enemigos por `py-enemy.png`.
- Conserva la orientación apropiada según la dirección de desplazamiento del proyectil.
- Si los proyectiles se mueven en distintas direcciones, rota el sprite visual para que acompañe su trayectoria cuando sea necesario.
- No alteres la velocidad ni los patrones de disparo actuales.

**Hitbox:**
- Conserva exactamente las hitboxes actuales de los proyectiles enemigos.
- La imagen es exclusivamente visual.
- No utilices el tamaño de `py-enemy.png` para definir las colisiones.
- No aumentes el área de impacto del proyectil por cambiar su apariencia.

# 6. Requisitos de integración y validación

Después de implementar todo, realiza las siguientes pruebas:

### Conversación
1. Entrar a la escena final.
2. Comprobar que los dos recuadros aparezcan y permanezcan visibles.
3. Verificar que el personaje que no habla muestre `...`.
4. Comprobar que la opacidad cambie según el turno.
5. Verificar que los recuadros nunca cambien de tamaño.
6. Recorrer toda la conversación y comprobar que se añadieron muchas más líneas.
7. Confirmar que `jeje.mp3` comienza en la primera intervención de Erick y no vuelve a reiniciarse.

### Audio
1. Inicio: `start-music.mp3` en bucle.
2. Selección: `menu-music.mp3` en bucle.
3. Gameplay: `bg-music.mp3` en bucle.
4. Derrota: `lose-sound.mp3` una sola vez.
5. Victoria: `win-sound.mp3` en bucle.
6. Conversación: `jeje.mp3` en bucle desde la primera intervención de Erick.
7. Comprobar que nunca se mezclen accidentalmente dos músicas de escena.

### Fondo
1. Verificar que `bg.jpeg` se desplace continuamente.
2. Comprobar que el desplazamiento sea fluido.
3. Verificar que no aparezcan huecos al repetirse.
4. Comprobar que el fondo no interfiera con el rendimiento ni las colisiones.

### Proyectiles
1. Comprobar que los proyectiles del jugador utilicen `py-pj.png`.
2. Comprobar que los enemigos utilicen `py-enemy.png`.
3. Verificar la orientación visual.
4. Confirmar que las hitboxes sigan siendo exactamente las anteriores.

No elimines funcionalidades existentes ni reincorpores librerías de audio anteriores.

Finalmente, ejecuta la compilación del proyecto, corrige los errores y comprueba que las escenas sigan funcionando correctamente.