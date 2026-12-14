# Séptima fase: ajustes de balance, chat y tamaño de enemigos

Realiza estos cambios sobre el proyecto actual. No reconstruyas sistemas ni alteres funcionalidades que no estén relacionadas con los siguientes puntos.

## 1. Rebalancear el disparo único de Decker

En el ajuste anterior, el buff de Decker fue demasiado exagerado. Ahora hace demasiado daño.

Quiero que **Decker y Rybb tengan exactamente el mismo daño por proyectil**.

Cambios:
- Reduce el daño de Decker hasta igualarlo al daño actual de los proyectiles de Rybb.
- Conserva la cadencia de disparo mejorada que recibió Decker.
- No reduzcas su velocidad de disparo.
- No alteres innecesariamente la velocidad, alcance o comportamiento de sus proyectiles.
- No modifiques el daño de Rybb.

La diferencia entre ambas naves debe estar en su distribución de proyectiles y cadencia, no en que una tenga más daño por impacto.

Comprueba que:
- Un proyectil de ambas naves quite exactamente la misma cantidad de HP al mismo enemigo.
- Decker conserve su ventaja de cadencia.
- Rybb conserve su ventaja de cobertura mediante disparos múltiples.

No agregues multiplicadores ocultos de daño que provoquen que ambas naves terminen teniendo daños diferentes.

## 2. Corregir el diseño de la conversación final tomando como referencia la imagen adjunta

La implementación actual interpretó demasiado literalmente las posiciones de los personajes. No quiero que Hollow Knight quede pegado a la esquina superior izquierda de toda la pantalla y Erick pegado a la esquina inferior derecha.

Quiero que la conversación se vea como una interfaz de chat, siguiendo la distribución de la imagen adjunta.

**IMPORTANTE: la imagen representa la distribución de las BURBUJAS DE MENSAJE, no la posición de los personajes o sus retratos.**

### Distribución de los mensajes

**Mensaje de Hollow Knight:**
- Burbuja alineada hacia la izquierda.
- Ubicada en la zona superior de la conversación.
- Texto alineado a la izquierda.
- Margen respecto al borde de la pantalla.

**Mensaje de Erick:**
- Burbuja alineada hacia la derecha.
- Ubicada debajo del mensaje de Hollow Knight.
- Texto alineado a la derecha.
- Margen respecto al borde de la pantalla.

La composición debe verse aproximadamente así:

<escape>
┌──────────────────────────────┐
│ hollow                       │
└──────────────────────────────┘

                  ┌──────────────────────────────┐
                  │                       Erick  │
                  └──────────────────────────────┘
</escape>

### Estilo visual

- Fondo negro.
- Burbujas rectangulares con bordes blancos.
- Contorno blanco claramente visible.
- Interior negro.
- Texto blanco.
- Tamaños de letra grandes y legibles.
- Las burbujas deben tener dimensiones proporcionales al texto y un ancho máximo razonable.
- Utiliza separación vertical entre los mensajes.
- Evita que las burbujas se superpongan.
- Mantén una composición centrada dentro del área de conversación, sin pegar los elementos a los extremos absolutos de la pantalla.

### Retratos y personajes

No coloques los retratos de Hollow Knight y Erick en las esquinas de la pantalla como si fueran personajes posicionados dentro de una escena.

La referencia visual es una conversación de chat. Los elementos protagonistas son las burbujas y sus mensajes.

Si se utilizan retratos o identificadores de personaje, deben estar integrados discretamente en la interfaz de cada mensaje, sin alterar la distribución de las burbujas.

### Tipografía

- Hollow Knight conserva su tipografía actual.
- Erick conserva Comic Sans MS.
- No cambies la tipografía de otras escenas.

### Funcionamiento

Conserva el controlador único de conversación que se implementó anteriormente:
- Un clic avanza una sola línea.
- ENTER avanza una sola línea.
- Si el texto está escribiéndose, la primera interacción completa el texto.
- La siguiente interacción avanza al mensaje posterior.
- Ninguna burbuja debe reiniciar o duplicar el contenido de la otra.

Los mensajes deben conservar el orden original de la conversación.

## 3. Reducir todavía más el tamaño de Ring y Diver

Los siguientes enemigos siguen siendo demasiado grandes en pantalla:

- `Spr_enemy_ring.gif`
- `Spr_enemy_ring_gold.gif`
- `Spr_enemy_diver.gif`
- `Spr_enemy_diver_gold.gif`

Reduce su tamaño visual respecto a la escala que tienen actualmente.

Quiero que sean claramente los enemigos más pequeños del juego.

Consideraciones:
- Aplica el mismo ajuste a las variantes normales y GOLD.
- Conserva la diferencia visual entre las variantes.
- No modifiques sus HP, patrones de movimiento ni comportamiento de disparo.
- Ajusta sus hitboxes proporcionalmente para que coincidan con su tamaño visual.
- No reduzcas el tamaño de los demás enemigos.

Haz el ajuste desde la configuración centralizada de escalas, evitando acumular multiplicadores sobre los valores anteriores.

## 4. Validación

Antes de terminar:
1. Compara el daño por proyectil de Decker y Rybb contra el mismo enemigo.
2. Comprueba que Decker conserve su cadencia mejorada.
3. Verifica que la conversación tenga la distribución de burbujas de la imagen adjunta.
4. Asegúrate de que los retratos no estén posicionados en las esquinas como elementos independientes.
5. Comprueba que el chat siga avanzando correctamente con clic y ENTER.
6. Verifica que Ring y Diver sean visiblemente más pequeños, incluyendo sus variantes GOLD.
7. Comprueba que sus hitboxes sigan siendo coherentes.

No reincorpores audio ni agregues dependencias externas. Ejecuta la compilación y corrige cualquier error introducido.