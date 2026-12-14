## Ajuste de tamaños, categorías y patrones de enemigos

Modifica el sistema actual de enemigos de ZeroRanger. **No reconstruyas el juego ni reemplaces sistemas que ya funcionan.** Conserva el movimiento, disparos, colisiones, vida, dash, selección de nave y demás mecánicas existentes.

### 1. Jerarquía de tamaños

Ajusta el tamaño de renderizado de cada enemigo mediante una propiedad configurable, por ejemplo `scale` o `renderScale`.

No modifiques las imágenes originales. El tamaño debe controlarse desde el renderizado del Canvas.

**Grandes / medio-grandes**

Estos enemigos deben destacar más que los enemigos comunes, pero sin alcanzar el tamaño de un jefe.

Orden de tamaño, de mayor a menor:

1. `Spr_crocotank.png` — el más grande de este grupo.
2. `Spr_guardian.png` — grande, ligeramente menor que Crocotank.
3. `Spr_enemy_knightship.png` — medio-grande, menor que Guardian.

**Pequeños**

Deben ser claramente los enemigos más pequeños de todo el conjunto:

- `Spr_enemy_ring.gif`
- `Spr_enemy_ring_gold.gif`
- `Spr_enemy_diver.gif`
- `Spr_enemy_diver_gold.gif`

**Pequeños-medianos**

Deben tener un tamaño intermedio entre los pequeños y los medianos:

- `Spr_enemy_carrier.png`
- `Spr_enemy_carrier_gold.png`
- `Spr_enemy_crablander.png`
- `Spr_enemy_crablander_gold.png`
- `Spr_enemy_crossbox.png`
- `Spr_enemy_crossbox_open.png`
- `Spr_enemy_fireballs.png`
- `Spr_enemy_fireballs_gold.png`

**Medianos**

- `Spr_enemy_carrier_big.gif`
- `Spr_enemy_carrier_big_gold.gif`

Los jefes deben conservar su jerarquía visual superior. Ningún enemigo normal debe competir visualmente con ellos.

Como punto de partida, utiliza escalas relativas configurables:

| Categoría | Escala inicial |
|---|---:|
| Pequeños | 0.65 |
| Pequeños-medianos | 0.85 |
| Medianos | 1.10 |
| Medio-grandes | 1.35–1.50 |
| Grandes | 1.60–1.75 |
| Jefes | Mantener tamaño actual |

Estas escalas son referencias iniciales, no valores rígidos. Ajusta visualmente cada sprite considerando sus dimensiones originales y su hitbox. Evita que un sprite con mucho espacio transparente termine viéndose más pequeño que otro de su misma categoría.

### 2. Patrones de movimiento para enemigos pequeños y pequeños-medianos

Quiero que estos enemigos tengan comportamientos reconocibles y repetibles. **No deben moverse ni aparecer de forma completamente aleatoria.**

Implementa patrones configurables y reutilizables:

- **Ring:** movimiento sencillo y predecible, con trayectorias rectas o diagonales. Puede aparecer en pequeños grupos o formaciones.
- **Diver:** entrada desde la parte superior y desplazamiento de ataque hacia la zona del jugador. Puede utilizar una trayectoria de descenso o picada, pero sin perseguir al jugador de forma excesivamente impredecible.
- **Carrier:** desplazamiento horizontal o diagonal, siguiendo rutas definidas. Puede disparar en intervalos regulares.
- **Crablander:** movimiento lateral o diagonal con cambios de dirección previamente definidos.
- **Crossbox:** trayectorias definidas y comportamiento de disparo reconocible. Respeta su variante de segunda fase `Spr_enemy_crossbox_open.png`.
- **Fireballs:** desplazamiento en líneas, abanicos o pequeñas formaciones. Sus trayectorias deben ser legibles y evitar saturar la pantalla.

Los patrones deben tener variaciones controladas: por ejemplo, cambiar el lado de entrada, la posición inicial, la separación entre enemigos o el momento de aparición. No generar trayectorias completamente nuevas al azar en cada actualización del juego.

### 3. Enemigos medianos, grandes y jefes

Para los siguientes enemigos no es necesario implementar patrones de movimiento estrictos:

- Carrier Big.
- Crocotank.
- Guardian.
- Knightship.
- Todos los jefes y minibosses.

Pueden tener movimientos más libres, desplazamientos variados y comportamientos propios. Sin embargo, deben seguir siendo jugables: evita movimientos erráticos, velocidades excesivas o ataques imposibles de esquivar.

Para los jefes, conserva la lógica actual y permite combinar oleadas de enemigos con disparos más frecuentes y patrones de proyectiles.

### 4. Organización técnica

Centraliza la configuración de cada enemigo en un registro o configuración única. Cada entrada debe permitir definir:

- Sprite normal y variante GOLD, cuando exista.
- Sprite de segunda fase, cuando corresponda.
- HP.
- Categoría de tamaño y escala.
- Velocidad de movimiento.
- Patrón de movimiento.
- Frecuencia de disparo.
- Patrón de disparo.

No dupliques lógica para cada variante GOLD si ambas pueden compartir comportamiento.

Conserva los HP que ya fueron definidos anteriormente. No cambies las estadísticas de vida como parte de este ajuste visual y de comportamiento.

### 5. Requisitos de validación

- Verifica visualmente que las diferencias de tamaño sean evidentes.
- Los enemigos pequeños deben seguir siendo pequeños incluso cuando aparecen varios juntos.
- Los pequeños-medianos deben distinguirse claramente de los pequeños.
- Crocotank debe ser el más grande de los enemigos normales de esta clasificación.
- Los jefes deben seguir siendo considerablemente más grandes.
- Los enemigos pequeños y pequeños-medianos deben mostrar patrones reconocibles y consistentes.
- Los enemigos medianos y grandes pueden conservar mayor libertad de movimiento.
- Comprueba que el tamaño visual no provoque desajustes entre sprites, colisiones e hitboxes. Si es necesario, ajusta las hitboxes proporcionalmente, sin hacerlas excesivamente grandes.
- No introduzcas dependencias nuevas.
- No reincorpores audio.
- No rompas el sistema de dash, sus tiempos de recarga ni la invulnerabilidad limitada al desplazamiento.

Al terminar, ejecuta la compilación del proyecto y corrige los errores que se hayan introducido.