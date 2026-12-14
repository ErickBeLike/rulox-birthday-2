# Mejoras visuales y de audio --- pantalla de victoria, inicio de misión y pausa

Aplica estos cambios sobre la implementación existente. **No
reconstruyas pantallas ni refactorices sistemas que no sean necesarios
para estos ajustes.** Reutiliza los componentes, estilos, gestores de
escena y recursos actuales.

## 1. Pantalla de victoria: fondo y pastel flotante

### Recursos

-   `bg-win.jpeg`: nuevo fondo de la pantalla de victoria.
-   `cake.png`: imagen del pastel que debe aparecer flotando.

### Requisitos visuales

-   Sustituye el fondo actual de la pantalla de victoria por
    `bg-win.jpeg`.
-   Mantén la imagen en proporción, cubriendo el área visible sin
    deformarla.
-   Incorpora `cake.png` como elemento visual independiente sobre el
    fondo.
-   El pastel debe flotar/levitar suavemente mediante una animación
    continua: movimiento vertical sutil, fluido y relajado.
-   Puedes añadir una oscilación de rotación muy ligera, sin exagerarla.
-   La animación debe ser infinita y no debe dar saltos al reiniciarse.
-   Mantén el pastel dentro de los límites de la pantalla en distintas
    resoluciones.
-   El pastel no debe bloquear clics ni interacciones de los botones;
    usa `pointer-events: none` si corresponde.
-   Conserva el texto, botones, animaciones y lógica actuales de la
    pantalla de victoria. Esto es una mejora visual, no un cambio de
    flujo.

## 2. Pantalla de inicio de misión: reemplazar "OPERATION: ..." por el logo

### Recurso

-   `hp-logo.png`: logo que debe utilizarse en lugar del texto de
    operación.

### Requisitos

-   Localiza la pantalla/transición donde aparece `OPERATION: ...` al
    iniciar una misión.
-   Elimina ese texto de la presentación y muestra `hp-logo.png` en su
    lugar.
-   Conserva la composición y el momento de aparición de la pantalla
    actual tanto como sea posible; sustituye únicamente el elemento
    textual por el logo.
-   Ajusta el tamaño para que se vea nítido y proporcionado, sin
    estirarlo ni deformarlo.
-   Centra el logo en el espacio que ocupaba el texto, salvo que la
    composición actual indique claramente otra alineación.
-   Respeta los tiempos de entrada, permanencia y salida de la pantalla.
-   No cambies nombres internos de misión, identificadores, lógica de
    niveles ni textos usados internamente. El cambio es únicamente
    visual.

## 3. Menú de pausa: pausar y reanudar la música sin reiniciarla

### Al abrir el menú de pausa

-   La música de gameplay debe pausarse inmediatamente.
-   Debe conservar exactamente su posición de reproducción
    (`currentTime`).
-   No debe reiniciarse, destruirse ni crearse una nueva instancia.

### Al seleccionar "Continuar"

-   Reanuda la misma instancia de música desde el punto exacto donde
    quedó pausada.
-   No restablezcas `currentTime` a cero.
-   No crees una segunda reproducción en paralelo.
-   Conserva el volumen configurado actualmente.

### Reglas técnicas

-   Integra el comportamiento con el gestor de audio existente; no crees
    un segundo sistema de audio.
-   Utiliza `pause()` para detener temporalmente la pista y `play()`
    para reanudar la misma instancia.
-   No utilices `load()`, no reasignes `src` y no reinicies
    `currentTime` al pausar o continuar.
-   La operación debe ser idempotente: eventos duplicados o aperturas
    repetidas del menú no deben generar reproducciones adicionales.
-   Si el juego ya tiene una bandera/estado de pausa, utiliza ese mismo
    estado como fuente de verdad.
-   Si existen otras causas de pausa, evita que "Continuar" reactive la
    música cuando el juego todavía deba permanecer pausado por otra
    razón.
-   Al salir del gameplay hacia victoria o derrota, conserva el
    comportamiento de transición de audio existente. La música de
    gameplay no debe reanudarse accidentalmente en otra pantalla.

## 4. Validaciones antes de terminar

### Pantalla de victoria

-   Se muestra `bg-win.jpeg` como fondo.
-   `cake.png` aparece flotando suavemente.
-   El pastel no se deforma, no sale de pantalla y no bloquea controles.
-   Los botones y el flujo de victoria siguen funcionando.

### Inicio de misión

-   Ya no aparece `OPERATION: ...`.
-   Se muestra `hp-logo.png` en su lugar.
-   La transición mantiene sus tiempos y no altera la lógica de la
    misión.

### Pausa y música

-   La música se detiene al abrir el menú de pausa.
-   Al continuar, vuelve exactamente al punto donde se pausó.
-   No hay reinicio, duplicación ni solapamiento.
-   La música no se reanuda al pasar a victoria o derrota.
-   El volumen y el resto del gestor de audio permanecen intactos.

**Importante:** limita los cambios a estos tres puntos. No alteres
balance, controles, enemigos, HUD, diálogos, transiciones ni otros
elementos del juego.
