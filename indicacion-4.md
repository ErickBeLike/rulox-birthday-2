# RULOX BIRTHDAY — CUARTA FASE
## Integración de sprites originales, sistema de enemigos y optimización del gameplay

Actúa como un desarrollador senior especializado en Angular, TypeScript, HTML5 Canvas y videojuegos shoot'em up 2D.

El proyecto ya cuenta con una implementación previa.

Esta actualización debe enfocarse en tres objetivos:

1. Eliminar completamente las dependencias y funcionalidades de audio.
2. Sustituir los enemigos y naves dibujados mediante formas geométricas por los sprites proporcionados.
3. Implementar un sistema de entidades, fases, estadísticas y comportamientos inspirado en ZeroRanger.

IMPORTANTE:

- Inspecciona el código existente antes de modificarlo.
- No reconstruyas el proyecto desde cero.
- Conserva el flujo de escenas, conversaciones, puntuación, vidas, jefe final y sistema de continuar, reintentar y omitir.
- No elimines funcionalidades que no estén relacionadas con esta actualización.
- No instales nuevas dependencias sin necesidad.
- Prioriza rendimiento y reutilización.
- No dejes implementaciones simuladas o placeholders cuando ya existe el recurso correspondiente.

---

# 1. ELIMINACIÓN COMPLETA DEL AUDIO

Por el momento, no quiero ningún sistema de audio.

Las dependencias instaladas anteriormente parecen estar relacionadas con los tirones del gameplay.

Eliminar completamente:

- Tone.js.
- ZzFX.
- Cualquier otra dependencia añadida exclusivamente para síntesis de audio durante las fases anteriores.

Ejecutar la desinstalación correspondiente, verificando primero package.json y las dependencias realmente utilizadas.

Eliminar:
- Imports de Tone.js.
- Imports de ZzFX.
- Inicialización de AudioContext.
- Osciladores.
- Sintetizadores.
- Secuenciadores.
- Reproducción procedural.
- AudioService, si ya no tiene ninguna otra responsabilidad.
- Suscripciones y callbacks de audio.
- Referencias de audio en los componentes.
- Cualquier temporizador o proceso asociado exclusivamente al audio.

No sustituir los sonidos por otra librería.

No reproducir pitidos, sonidos simulados ni música.

La aplicación debe funcionar completamente en silencio.

Mantener intactas las animaciones y transiciones visuales.

La intención es poder incorporar archivos de audio reales en una futura actualización.

IMPORTANTE: eliminar las dependencias no garantiza por sí mismo que desaparezcan los tirones. Comprobar también el rendimiento del Canvas.

---

# 2. INTEGRACIÓN DE ASSETS

Todos los recursos visuales del juego estarán disponibles localmente.

La estructura de archivos será:

public/assets/pjs/
public/assets/bosses/
public/assets/characters/
public/assets/enemies/

No cambiar los nombres de los archivos.

No descargar recursos adicionales.

No dibujar enemigos genéricos mediante círculos o polígonos cuando existe un sprite específico.

Los sprites proporcionados deben ser los elementos visuales principales del gameplay.

## 2.1. Precarga de recursos

Implementar un sistema centralizado de carga de sprites.

Características:

- Precargar todas las imágenes necesarias antes de comenzar el gameplay.
- Mantener referencias reutilizables a los objetos Image.
- No crear nuevas instancias de Image durante cada frame.
- Gestionar correctamente errores de carga.
- Mostrar una pantalla o indicador de carga.
- No comenzar el juego hasta que los recursos obligatorios estén disponibles.
- Evitar solicitudes repetidas de un mismo archivo.

Crear un registro centralizado de recursos para poder localizar y modificar las rutas fácilmente.

## 2.2. Animaciones GIF

Es fundamental conservar la animación original de los GIF.

No convertir los GIF a PNG.

No dibujar únicamente su primer fotograma.

Utilizar los GIF animados como recursos visuales del Canvas, manteniendo sus animaciones durante el gameplay.

Verificar el comportamiento real del navegador al utilizar HTMLImageElement animados mediante drawImage.

Si el método utilizado no conserva correctamente la animación, implementar un sistema alternativo de reproducción de fotogramas.

No decodificar repetidamente los GIF en cada frame.

Respetar la proporción original de los sprites.

Utilizar escalado pixel-perfect y evitar el suavizado de imagen.

## 2.3. Colisiones independientes de los sprites

Los archivos de las naves contienen referencias a hitboxes en sus nombres.

No asumir que el tamaño completo de la imagen representa la hitbox real.

Implementar las colisiones como datos independientes del renderizado.

Permitir configurar:
- Radio o dimensiones de colisión.
- Posición relativa.
- Área vulnerable.
- Margen de tolerancia.

La nave puede tener una representación visual mayor que su área de colisión.

---

# 3. NAVES JUGABLES

Los dos modelos disponibles serán:

### DECKER

Archivo:

pjs/Decker_ship_hitbox.gif

Representa una nave enfocada en velocidad y precisión.

Características de gameplay propuestas:

- Disparo más rápido.
- Proyectiles más concentrados.
- Menor cobertura horizontal.
- Buena movilidad.

### RYBB

Archivo:

pjs/Rybb_ship_hitbox.gif

Representa una nave enfocada en potencia y cobertura.

Características:

- Disparo más potente.
- Mayor cobertura.
- Menor frecuencia de disparo.
- Ataques ligeramente más amplios.

Estas diferencias deben estar implementadas mediante parámetros configurables.

No inventar armas excesivamente complejas ni modificar los sprites originales.

## 3.1. Selección de nave

Antes de iniciar el gameplay, implementar una pequeña pantalla de selección:

SELECT YOUR FIGHTER

- DECKER
- RYBB

Mostrar sus sprites animados.

Mostrar una breve descripción de sus diferencias.

Permitir seleccionar mediante teclado o clic.

La selección debe conservarse durante toda la partida y reflejarse en el HUD.

Si la arquitectura actual no permite añadir una pantalla independiente fácilmente, integrar la selección en la presentación inicial del gameplay.

---

# 4. SISTEMA CENTRALIZADO DE ENEMIGOS

Crear un registro de enemigos basado en identificadores.

Cada enemigo debe tener:

- Identificador.
- Nombre.
- Ruta del sprite.
- HP máximo.
- HP actual.
- Puntuación otorgada.
- Velocidad.
- Tipo de movimiento.
- Patrón de disparo.
- Tamaño visual.
- Hitbox.
- Variante.
- Posibilidad de transformación.
- Configuración de fase.

No distribuir los datos de los enemigos por múltiples componentes.

Crear una configuración centralizada, por ejemplo:

EnemyRegistry.

Los comportamientos deben estar separados de la información visual.

No crear una clase independiente innecesaria para cada enemigo si pueden compartir comportamientos.

Utilizar una arquitectura extensible.

---

# 5. ENEMIGOS Y SUS ESTADÍSTICAS

Utilizar exactamente los siguientes sprites y valores de vida iniciales.

Los valores proporcionados son la referencia principal.

| Enemigo | Sprite | HP |
|---|---|---:|
| Crocotank | Spr_crocotank.png | 400 |
| Carrier Big | Spr_enemy_carrier_big.gif | 30 |
| Carrier Big Gold | Spr_enemy_carrier_big_gold.gif | 30 + bonus |
| Carrier | Spr_enemy_carrier.png | 15 |
| Carrier Gold | Spr_enemy_carrier_gold.png | 15 + bonus |
| Crablander | Spr_enemy_crablander.png | 30 |
| Crablander Gold | Spr_enemy_crablander_gold.png | 30 + bonus |
| Crossbox | Spr_enemy_crossbox.png | 40 |
| Crossbox Open | Spr_enemy_crossbox_open.png | 40 |
| Diver | Spr_enemy_diver.gif | 1 |
| Diver Gold | Spr_enemy_diver_gold.gif | 1 + bonus |
| Fireballs | Spr_enemy_fireballs.png | 30 |
| Fireballs Gold | Spr_enemy_fireballs_gold.png | 30 + bonus |
| Guardian | Spr_enemy_guardian.png | 28 |
| Knightship | Spr_enemy_knightship.png | 50 |
| Ring | Spr_enemy_ring.gif | 2.5 |
| Ring Gold | Spr_enemy_ring_gold.gif | 2.5 + bonus |

## 5.1. Variantes GOLD

Los enemigos GOLD son variaciones del enemigo normal.

No deben considerarse una fase evolutiva.

Características:

- Mantener su comportamiento base.
- Mantener su identidad y silueta original.
- Utilizar el sprite GOLD correspondiente.
- Tener ligeramente más vida.

Aplicar inicialmente un multiplicador de HP configurable de 1.15.

Ejemplos:

Carrier:
15 HP.

Carrier Gold:
17.25 HP.

Crablander:
30 HP.

Crablander Gold:
34.5 HP.

Diver:
1 HP.

Diver Gold:
1.15 HP.

Permitir utilizar HP decimales cuando sea necesario.

No redondear automáticamente a valores enteros.

Los GOLD pueden otorgar una puntuación superior, configurable y proporcional a su dificultad.

## 5.2. Enemigos con variante OPEN

Las siguientes parejas representan enemigos con una segunda fase:

- Spr_enemy_crossbox.png → Spr_enemy_crossbox_open.png.
- Spr_miniboss_e_clone.png → Spr_miniboss_e_clone_open.png.
- Spr_miniboss_e.png → Spr_miniboss_e_open.png.
- Spr_boss_a.gif → Spr_boss_a_open.gif.

Cuando corresponda, la variante OPEN representa la segunda fase del mismo enemigo.

No crear dos enemigos diferentes a partir de una misma pareja.

Implementar un sistema de fases:

PHASE 1:
Sprite normal.

PHASE TRANSITION:
Pequeña animación o pausa visual.

PHASE 2:
Sprite OPEN.

La transición debe conservar:
- Identidad del enemigo.
- Posición.
- HP o proporción de vida.
- Estado de combate.
- Referencia de entidad.

La transformación debe ser visible y coherente.

No cambiar a OPEN inmediatamente al aparecer el enemigo.

Configurar un criterio de transformación, preferentemente basado en un umbral de HP o una condición específica.

Para los enemigos que no tengan una pareja OPEN, no inventar una segunda fase.

---

# 6. COMPORTAMIENTO DE LOS ENEMIGOS

No quiero enemigos que simplemente aparezcan y se desplacen verticalmente.

Cada familia debe tener un comportamiento reconocible.

Utilizar el material de referencia:

https://zeroranger.miraheze.org/wiki/Enemies

Investigar sus patrones, características, puntuaciones y comportamientos cuando la página esté disponible.

Si la wiki no puede consultarse, utilizar la información disponible en los recursos locales y mantener los comportamientos configurables.

No inventar que se ha consultado información que no se pudo verificar.

## Comportamientos a implementar

Cada familia debe tener un comportamiento diferenciado y configurable:

- Movimiento vertical.
- Movimiento horizontal.
- Movimiento diagonal.
- Movimiento en formación.
- Movimiento de entrada y salida.
- Ataque dirigido al jugador.
- Ataque radial.
- Ataque en abanico.
- Ataque de proyectiles múltiples.
- Resistencia elevada.
- Movimiento de persecución.
- Ataques por fases.

No todos los enemigos deben disparar.

Algunos deben actuar como unidades de ataque rápido, otros como unidades resistentes y otros como unidades de soporte.

Evitar que todos los comportamientos se sientan idénticos.

## 6.1. Generación de oleadas

Implementar un sistema de oleadas controlado.

No generar enemigos completamente al azar.

Crear formaciones y secuencias definidas.

Cada oleada debe tener:
- Composición.
- Posiciones de entrada.
- Intervalos de aparición.
- Patrones de movimiento.
- Dificultad.
- Puntuación esperada.

Utilizar una configuración de oleadas que permita modificar el nivel sin cambiar la lógica de juego.

---

# 7. SISTEMA DE JEFES

Los recursos disponibles son:

- Spr_boss_a.gif
- Spr_boss_a_open.gif
- Spr_miniboss_e_clone.png
- Spr_miniboss_e_clone_open.png
- Spr_miniboss_e.png
- Spr_miniboss_e_open.png

Utilizar estos recursos como entidades de jefe y miniboss.

No dibujar jefes genéricos cuando existen sprites dedicados.

Los minibosses deben tener una presencia más importante que los enemigos normales.

## 7.1. Comportamiento

Los jefes deben:

- Tener una barra de vida.
- Permanecer visibles durante sus secuencias de combate.
- Utilizar patrones de proyectiles más frecuentes.
- Cambiar sus ataques durante el combate.
- Tener momentos de vulnerabilidad.
- Poder cambiar a su variante OPEN cuando corresponda.

Los ataques deben estar basados en patrones definidos y no en disparos aleatorios sin estructura.

Incrementar la frecuencia y variedad de proyectiles frente a los enemigos normales, pero sin crear patrones imposibles de esquivar.

## 7.2. Fases

Utilizar las parejas normal/OPEN para representar cambios de fase.

La transformación debe acompañarse de:
- Cambio de sprite.
- Cambio de comportamiento.
- Cambio de patrón de disparo.
- Actualización visual de la barra de vida.

No es obligatorio que todos los jefes tengan exactamente dos fases si su configuración no lo requiere.

---

# 8. PROYECTILES Y SISTEMA DE COMBATE

Mantener el sistema de disparo actual, pero integrarlo con las características de las nuevas naves y enemigos.

Los proyectiles deben:

- Tener velocidad definida.
- Tener daño definido.
- Tener hitbox.
- Tener dirección.
- Tener propietario.
- Poder destruirse al salir del escenario.
- Evitar colisiones repetidas con una misma entidad cuando no corresponda.

Los proyectiles enemigos deben utilizar patrones configurables.

Los disparos del jugador deben diferenciarse visualmente de los enemigos.

No utilizar audio.

No utilizar efectos que requieran librerías externas.

---

# 9. SISTEMA DE PUNTUACIÓN

Implementar un registro centralizado de puntuación.

Consultar:

https://zeroranger.miraheze.org/wiki/Enemies

Utilizar los valores de puntuación de la wiki cuando estén disponibles.

No inventar valores oficiales.

Si algún enemigo no tiene un valor verificable, establecer un valor provisional claramente identificado y configurable.

La puntuación debe depender del enemigo destruido.

Los enemigos GOLD pueden proporcionar una bonificación configurable.

Las variantes OPEN no deben otorgar una puntuación independiente simplemente por transformarse: se debe contabilizar correctamente la entidad derrotada para evitar duplicaciones.

Mantener el sistema de estadísticas de la partida.

---

# 10. RENDIMIENTO Y OPTIMIZACIÓN

La incorporación de numerosos GIF y entidades no debe introducir nuevos tirones.

Implementar:

- Precarga de imágenes.
- Reutilización de objetos Image.
- Pooling de proyectiles.
- Pooling de partículas.
- Limpieza de entidades destruidas.
- Control de entidades fuera de pantalla.
- Renderizado eficiente.
- Delta time.
- Simulación desacoplada de Angular.
- Canvas con resolución lógica.
- Escalado nearest-neighbor.

No decodificar imágenes continuamente.

No crear instancias de Image en cada frame.

No reconstruir la escena completa de Angular durante el gameplay.

El Canvas debe ser responsable de la simulación y renderizado.

---

# 11. CONSERVAR EL DASH

Conservar el dash implementado anteriormente.

Debe seguir funcionando con:
- Activación mediante SHIFT.
- Dirección de movimiento.
- Cooldown.
- Indicador visual.
- Invulnerabilidad durante su ejecución.

Comprobar que la incorporación de sprites y cambios de entidad no rompa la mecánica.

---

# 12. PRUEBAS Y VALIDACIÓN

Comprobar todos los recursos.

Verificar:
- Que todos los sprites carguen.
- Que los GIF conserven su animación.
- Que los PNG se visualicen correctamente.
- Que las variantes OPEN puedan activarse.
- Que los enemigos GOLD tengan más vida.
- Que las estadísticas de HP sean correctas.
- Que las colisiones funcionen.
- Que los enemigos otorguen puntuación.
- Que los jefes funcionen correctamente.
- Que el dash siga funcionando.
- Que el gameplay mantenga su fluidez.

No aceptar errores 404 de recursos.

No aceptar imágenes estiradas o deformadas.

No aceptar enemigos invisibles por errores de renderizado.

No aceptar múltiples instancias de la misma entidad por errores de actualización.

---

# 13. ENTREGA

Trabajar directamente sobre el proyecto existente.

Al terminar:

1. Indicar las dependencias de audio eliminadas.
2. Indicar los servicios y archivos de audio retirados.
3. Mostrar el registro centralizado de enemigos.
4. Mostrar cómo se gestionan las variantes GOLD y OPEN.
5. Indicar los comportamientos implementados.
6. Indicar cómo se selecciona DECKER o RYBB.
7. Confirmar que los GIF se animan correctamente.
8. Confirmar que el dash sigue funcionando.
9. Ejecutar ng build.
10. Corregir los errores encontrados.

No finalizar con una simple descripción: implementar todos los cambios solicitados.