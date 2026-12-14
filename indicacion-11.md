# Novena fase: correcciones de audio, diálogo, HUD y menú de pausa

Trabaja sobre el proyecto existente. No reconstruyas sistemas ni alteres funcionalidades que ya funcionan. Revisa primero la implementación actual del administrador de audio, el controlador de diálogos, el HUD y el menú de pausa.

## 1. Corregir definitivamente la reproducción de música

Actualmente existen problemas importantes con el audio:

- Varias músicas se reproducen simultáneamente.
- Algunas canciones comienzan más de una vez.
- La música de gameplay continúa sonando cuando comienza la pantalla de victoria.
- Las transiciones entre escenas no detienen correctamente la música anterior.

Quiero que esto se corrija desde la raíz, no mediante parches individuales.

### 1.1. Una sola música de fondo activa

Implementa un control centralizado de música por escena.

**Regla absoluta: nunca debe haber dos músicas de fondo reproduciéndose simultáneamente.**

Cada escena debe tener asignada su propia música:

| Escena | Archivo | Comportamiento |
|---|---|---|
| Inicio / presentación de Hollow Knight | `start-music.mp3` | Bucle |
| Selección de personaje | `menu-music.mp3` | Bucle |
| Gameplay | `bg-music.mp3` | Bucle |
| Victoria | `win-sound.mp3` | Bucle |
| Epílogo / conversación final | `jeje.mp3` | Bucle, con inicio especial |

Al cambiar de escena:
1. Detener inmediatamente la música de la escena anterior.
2. Reiniciar su estado de reproducción para evitar instancias duplicadas.
3. Iniciar únicamente la música correspondiente a la nueva escena, cuando corresponda.
4. Comprobar que no quede ningún audio anterior reproduciéndose en segundo plano.

Ejemplos:
- Inicio → selección: detener `start-music.mp3` y comenzar `menu-music.mp3`.
- Selección → gameplay: detener `menu-music.mp3` y comenzar `bg-music.mp3`.
- Gameplay → victoria: detener `bg-music.mp3` y comenzar `win-sound.mp3`.
- Gameplay → derrota: detener `bg-music.mp3` y reproducir el efecto de derrota.
- Victoria → epílogo: detener `win-sound.mp3` y esperar la primera intervención de Erick antes de iniciar `jeje.mp3`.

No basta con cambiar el volumen de la música anterior: debe detenerse realmente.

### 1.2. Evitar reproducciones duplicadas

Actualmente parece que algunas músicas se activan dos o tres veces.

Revisa especialmente:
- Los listeners de cambios de escena.
- Los ciclos de actualización del Canvas.
- Los eventos de victoria y derrota.
- Los efectos de montaje y desmontaje de componentes.
- Los eventos de inicio y finalización de diálogos.

Requisitos:
- No crear una instancia nueva de audio en cada frame.
- No llamar a `play()` repetidamente desde el ciclo de renderizado.
- No registrar listeners duplicados.
- No iniciar una canción si ya es la música activa de esa escena.
- Cada transición debe ejecutarse una sola vez.
- Los cambios de escena deben ser idempotentes.

Mantén una referencia única para cada recurso de audio y administra su estado desde un único controlador.

### 1.3. Música del epílogo: `jeje.mp3`

Este comportamiento es especial y debe respetarse exactamente.

Cuando comienza la escena final:
- No debe sonar ninguna música.
- Hollow Knight puede aparecer y comenzar a hablar, pero la escena permanece en silencio.
- La música `jeje.mp3` debe comenzar exclusivamente cuando Erick pronuncie su primera intervención.

Cuando Erick habla por primera vez:
1. Detectar su primera intervención real.
2. Iniciar `jeje.mp3`.
3. Activar el bucle infinito.
4. Marcar que la música del epílogo ya fue iniciada.

A partir de ese momento:
- La música continúa durante el resto de la conversación.
- No debe reiniciarse cuando Erick vuelva a hablar.
- No debe detenerse cuando Hollow Knight tome la palabra.
- No debe iniciarse por mostrar el retrato de Erick, por cargar el diálogo o por entrar en la escena.
- No debe haber reproducciones duplicadas.

**El evento que inicia la música debe ser la primera intervención de Erick, no simplemente la presencia del personaje en pantalla.**

### 1.4. Sonido de derrota

Conserva `lose-sound.mp3` como efecto de explosión.

- Se reproduce una sola vez al perder.
- No entra en bucle.
- No debe reproducirse varias veces por actualizaciones del estado de derrota.
- La música de gameplay debe detenerse antes de reproducirlo.

### 1.5. Volumen general

Reduce el volumen de todas las músicas y efectos de sonido al **80% de su volumen actual de referencia**.

Aplica el ajuste desde el administrador de audio, mediante un multiplicador global de volumen de `0.8`.

No modifiques los archivos originales ni alteres individualmente los volúmenes de manera que terminen teniendo intensidades inconsistentes.

Conserva la posibilidad de ajustar el volumen global posteriormente.

### 1.6. Compatibilidad con reproducción automática

Respeta las políticas del navegador.

Si el audio todavía no está habilitado por el navegador:
- Espera a la primera interacción legítima del usuario.
- Habilita la reproducción cuando sea posible.
- Conserva la música correspondiente a la escena actual.
- No intentes iniciar repetidamente la misma canción mientras el navegador la bloquea.

El juego debe seguir funcionando aunque el audio no pueda reproducirse inmediatamente.

---

## 2. Corregir la distribución del diálogo de Erick

La conversación final ya tiene los dos recuadros con el diseño correcto. No cambies sus dimensiones, posiciones generales, fondo, opacidad ni funcionamiento.

Únicamente hay que corregir la distribución interna del recuadro de Erick.

### Hollow Knight

Conserva su distribución actual:
- Imagen del personaje a la izquierda.
- Nombre y texto en su disposición original.
- Efecto de escritura progresiva actual.

### Erick

Quiero invertir la distribución interna:

- **Imagen de Erick a la derecha.**
- **Nombre y texto a la izquierda de la imagen.**
- El texto debe comenzar desde la izquierda.
- Mantener el mismo diseño de recuadro que Hollow Knight.

Visualmente, la distribución interna debe ser:

`[ Nombre + texto de Erick                         ] [Imagen]`

No muevas el recuadro completo de Erick. Solamente cambia la disposición de sus elementos internos.

### Efecto de escritura progresiva

Actualmente quiero que Erick tenga exactamente el mismo comportamiento de escritura progresiva que Hollow Knight.

- Las letras deben aparecer progresivamente.
- No mostrar todo el texto instantáneamente.
- Respetar la velocidad de escritura actual del caballero.
- Conservar el avance mediante clic o ENTER.
- Si el texto todavía se está escribiendo, la primera interacción lo completa.
- La siguiente interacción avanza al mensaje posterior.

Comic Sans MS debe conservarse exclusivamente para el texto de Erick.

El mensaje `...` del personaje que no está hablando debe seguir funcionando como hasta ahora, sin interferir con la animación del texto activo.

---

## 3. Reubicar la barra de vida del jefe

Actualmente, la barra de vida del jefe tapa el indicador de dash del jugador.

Necesitamos reorganizar el HUD para evitar esta superposición.

Requisitos:
- Mueve la barra de vida del jefe a otra posición donde no interfiera con el indicador de dash.
- Mantén su visibilidad y legibilidad.
- No tapes otros elementos del HUD.
- Conserva su diseño, colores, animación y actualización de vida.
- Debe seguir apareciendo únicamente para el jefe final, como se configuró anteriormente.
- La posición debe adaptarse correctamente a distintas resoluciones y relaciones de aspecto.

Antes de cambiar su ubicación, inspecciona la disposición actual del HUD y el espacio disponible. Elige una posición fija y coherente con el resto de la interfaz.

No cambies el indicador de dash ni sus mecánicas para solucionar este problema.

---

## 4. Añadir opción "Saltar desafío" al menú de pausa

Actualmente, el menú de pausa cuenta con la opción de resumen.

Quiero añadir una segunda opción:

**Saltar desafío (lo suponía...)**

Debe aparecer como una opción independiente dentro del menú de pausa, junto a las opciones existentes.

### Funcionamiento

Al seleccionarla:
- Finalizar el desafío actual.
- Saltar directamente al flujo de victoria y su menú correspondiente.
- No mostrar una pantalla de derrota.
- No reiniciar la partida.
- No dejar enemigos, proyectiles o procesos del gameplay activos en segundo plano.
- Detener la música de gameplay y permitir que se inicie correctamente el audio de victoria.

El texto debe aparecer exactamente así:

`Saltar desafío (lo suponía...)`

Conserva el estilo visual del menú de pausa y haz que la nueva opción sea seleccionable mediante los mismos controles que las opciones existentes.

No debe confundirse con la opción de resumen ni reemplazarla.

Asegúrate de que seleccionar esta opción ejecute la transición una sola vez, aunque el jugador presione varias veces el botón.

---

## 5. Validación final obligatoria

### Audio
- Iniciar la aplicación y comprobar que solamente suene `start-music.mp3`.
- Entrar al menú y comprobar que la música anterior se detenga antes de iniciar `menu-music.mp3`.
- Seleccionar una nave y comprobar que comience `bg-music.mp3` sin superposición.
- Llegar a la victoria y comprobar que `bg-music.mp3` se detenga antes de iniciar `win-sound.mp3`.
- Entrar al epílogo y comprobar que no suene nada mientras habla Hollow Knight.
- Esperar la primera intervención de Erick y comprobar que comience `jeje.mp3`.
- Comprobar que `jeje.mp3` no se reinicie en intervenciones posteriores.
- Comprobar que ninguna música se reproduzca duplicada.
- Verificar el volumen global del 80%.

### Diálogos
- Confirmar que el retrato de Erick aparezca a la derecha.
- Confirmar que su nombre y texto aparezcan a la izquierda.
- Verificar que su texto tenga escritura progresiva.
- Confirmar que Hollow Knight conserve su distribución original.
- Comprobar que los dos recuadros sigan funcionando y permaneciendo visibles.

### HUD
- Verificar que la barra de vida del jefe ya no tape el indicador de dash.
- Confirmar que solamente el jefe final tenga barra de vida.

### Pausa
- Abrir el menú de pausa.
- Verificar que aparezca `Saltar desafío (lo suponía...)`.
- Seleccionarlo y comprobar que se acceda correctamente a la victoria.
- Confirmar que no queden procesos de gameplay activos.

No reincorpores librerías de audio anteriores, no agregues dependencias innecesarias y no modifiques sistemas que no estén relacionados con estas correcciones.

Finalmente, ejecuta la compilación del proyecto y corrige los errores introducidos.