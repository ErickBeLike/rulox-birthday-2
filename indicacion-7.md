# Sexta fase: ajustes de jefes, escala, balance de naves y conversación final

Trabaja sobre la implementación actual. No reconstruyas el juego ni elimines funcionalidades existentes. Revisa primero los sistemas involucrados y realiza los cambios sobre la arquitectura existente.

## 1. Corregir el comportamiento de todos los jefes

Actualmente, algunos jefes descienden hasta salir completamente del área visible del juego. Esto no debe ocurrir.

Quiero que **todos los enemigos clasificados como bosses permanezcan en la zona superior de la pantalla**, siguiendo el comportamiento que ya tiene implementado el último jefe.

Requisitos:
- Los jefes deben entrar al escenario y posicionarse en la parte superior.
- Una vez que llegan a su posición de combate, deben permanecer dentro del área visible.
- Pueden desplazarse horizontalmente, realizar movimientos laterales o pequeñas variaciones de posición, pero nunca deben descender hasta desaparecer.
- Sus movimientos deben respetar los límites del área de juego.
- Deben continuar atacando y ejecutando sus patrones normalmente.

**Barras de vida:**
- Únicamente el último jefe de toda la partida debe mostrar una barra de vida.
- Los demás jefes y minibosses NO deben mostrar barras de vida.
- Esto aplica incluso si internamente tienen HP y reciben daño normalmente.
- No elimines sus estadísticas de vida ni modifiques su sistema de daño: solamente oculta sus barras.
- La barra del último jefe debe seguir actualizándose correctamente y desaparecer al derrotarlo.

No utilices una condición genérica que muestre barras para todos los enemigos de tipo boss. Identifica explícitamente al jefe final.

## 2. Ajustar drásticamente las proporciones de tamaño

Actualmente, el jugador ocupa demasiado espacio visual en comparación con el resto de elementos.

Quiero cambiar las proporciones generales:

**Jugador:**
- Reducir el tamaño visual actual de las naves del jugador a 1/2.5 de su tamaño actual.
- Es decir, utilizar aproximadamente el 40% de su escala actual.
- Aplicar el cambio tanto a Decker como a Rybb.

**Todos los demás elementos del juego:**
- Aumentar al doble el tamaño visual actual de todos los enemigos.
- Esto incluye enemigos pequeños, pequeños-medianos, medianos, grandes, minibosses y bosses.
- Los jefes también deben aumentar 2 veces su tamaño actual.

Importante:
- La reducción del jugador y el aumento de los enemigos deben aplicarse sobre las escalas actuales, no sobre las escalas originales de los archivos.
- No alteres físicamente los archivos de imagen.
- Revisa las hitboxes después de modificar los tamaños. Deben conservar proporciones razonables y permitir que el jugador pueda esquivar proyectiles.
- No aumentes automáticamente el tamaño de los proyectiles enemigos al doble. Este cambio es para los sprites de los enemigos y los jefes.
- Revisa que los sprites no queden cortados por los límites del Canvas.
- Mantén las proporciones de aspecto originales de cada imagen.

Si hay escalas centralizadas, modifica esos valores en lugar de añadir transformaciones adicionales que puedan acumularse accidentalmente.

## 3. Dar un buff importante a Decker (nave de disparo concentrado)

RYBB sigue estando demasiado fuerte y continúa siendo la opción más conveniente prácticamente en cualquier situación.

Necesitamos mejorar considerablemente a Decker para que sea una alternativa competitiva.

**DECKER — Disparo concentrado**
- Aumenta considerablemente su daño por proyectil.
- Mejora su cadencia de disparo.
- Sus proyectiles deben ser especialmente efectivos contra enemigos grandes y jefes.
- Su disparo debe sentirse contundente, con una ventaja clara al atacar objetivos individuales.
- Si es necesario, permite que sus proyectiles atraviesen enemigos pequeños o tengan una ligera capacidad de penetración, siempre que no rompa el balance.
- Evita que su daño dependa exclusivamente de acertar todos los proyectiles de una ráfaga.

**RYBB — Disparo múltiple**
- Conserva su cobertura amplia y su utilidad contra grupos.
- No aumentes sus estadísticas.
- Si sigue teniendo una ventaja excesiva en daño contra objetivos individuales, reduce ligeramente el daño individual de sus proyectiles.
- No elimines su identidad ni lo conviertas en una nave débil.

**Objetivo del balance:**
- Decker debe ser la opción más efectiva contra un objetivo individual y especialmente contra jefes.
- Rybb debe ser la opción más cómoda para atacar grupos y cubrir diferentes posiciones.
- Ambas deben ser viables durante toda la partida.
- No quiero que una nave sea claramente superior en todos los escenarios.

Realiza pruebas comparando el daño por segundo contra un único objetivo y contra varios enemigos. Ajusta los valores hasta conseguir diferencias claras entre ambas especialidades.

Centraliza las estadísticas para que puedan modificarse fácilmente después.

## 4. Reconstruir la presentación de la conversación final

Esta sección necesita una corrección de comportamiento y de diseño visual.

Actualmente, cuando ambos personajes tienen una ventana de diálogo, cada ventana parece tener su propio mecanismo de avance. Al hacer clic en una, la conversación de la otra se reinicia o vuelve a mostrarse.

Esto debe cambiar completamente.

### 4.1. Un único flujo de conversación

La conversación entre Erick y Hollow Knight debe funcionar como una sola secuencia compartida.

Implementa un único controlador de diálogo que administre:
- El índice global de la conversación.
- El personaje que habla en cada línea.
- El texto correspondiente.
- La posición de cada personaje.
- El estado de escritura del texto.

**Regla fundamental: un solo clic debe avanzar una sola vez la conversación completa.**

No debe existir un controlador independiente para cada ventana.

Ejemplo de funcionamiento:

1. Hollow Knight dice: «¿Siempre hablas tanto?».
2. Erick responde: «Solamente cuando tengo público».
3. Hollow Knight dice: «¿Y por qué me elegiste para esto?».
4. Erick responde: «Porque eres pequeño».

Cada interacción avanza al siguiente mensaje, sin reiniciar, duplicar ni modificar el mensaje anterior.

Tanto el clic izquierdo como ENTER deben controlar el mismo flujo.

Si el texto se está escribiendo:
- Primera interacción: completar inmediatamente el texto actual.
- Segunda interacción: avanzar al siguiente mensaje.

Evita que un solo clic o ENTER provoque dos avances.

### 4.2. Diseño visual estilo chat

Quiero que la conversación tenga una presentación parecida a un chat entre dos personajes, no dos ventanas independientes que compiten entre sí.

Cuando Hollow Knight y Erick participen en la misma conversación, utiliza esta disposición:

**Hollow Knight:**
- Su retrato debe estar pegado al lado izquierdo.
- Su cuadro de diálogo debe aparecer alineado a la izquierda.
- Su intervención debe aparecer en la parte superior.

**Erick (YO):**
- Mi retrato debe estar pegado al lado derecho.
- Mi cuadro de diálogo debe aparecer alineado a la derecha.
- Mi intervención debe aparecer debajo de la de Hollow Knight.

La disposición debe verse aproximadamente así:

[ Hollow Knight + su mensaje                         ]

                         [ Mi mensaje + Erick ]

No es necesario mostrar ambos mensajes permanentemente. Cuando cambie el turno, el nuevo mensaje debe aparecer en su posición correspondiente, manteniendo la disposición visual de chat.

Cuando hable un solo personaje:
- Utiliza únicamente su propio retrato y cuadro de diálogo.
- Mantén su alineación correspondiente.
- No dejes espacios vacíos innecesarios ni muestres el retrato del personaje que no está hablando.

La conversación debe mantener una jerarquía visual clara, con separación suficiente entre mensajes, márgenes consistentes y sin superposición de retratos o cajas.

### 4.3. Tipografía de Erick

Aquí quiero algo especial xDDD.

- Todo el texto correspondiente a Erick debe utilizar **Comic Sans MS**.
- Aplica la tipografía únicamente a los mensajes de Erick.
- Hollow Knight debe conservar su tipografía actual.
- Si Comic Sans MS no está disponible, utiliza una alternativa cursiva o manuscrita de aspecto similar.
- No cambies la tipografía de los textos de otras escenas ni de la interfaz general del juego.

### 4.4. Conservación del contenido

No elimines ni reduzcas las líneas de diálogo que ya existen.

Conserva:
- Los monólogos de Erick.
- Los monólogos de Hollow Knight.
- Las conversaciones entre ambos.
- Los remates humorísticos.
- Los falsos finales y las transiciones que ya estén implementadas.

El objetivo es corregir la presentación y el flujo, no reescribir la personalidad de los personajes.

## 5. Validación obligatoria

Antes de terminar:

1. Comprueba que todos los jefes permanezcan en la zona superior y nunca desaparezcan por la parte inferior.
2. Comprueba que solamente el último jefe tenga barra de vida.
3. Verifica que el jugador tenga aproximadamente el 40% de su tamaño visual anterior.
4. Verifica que todos los enemigos y jefes tengan el doble de su tamaño visual anterior.
5. Comprueba que las hitboxes sigan siendo coherentes con los sprites.
6. Compara el daño de Decker y Rybb contra objetivos individuales y grupos.
7. Recorre la conversación completa y verifica que un clic avance exactamente una línea.
8. Repite la prueba utilizando ENTER.
9. Comprueba que los mensajes de Hollow Knight aparezcan arriba a la izquierda y los de Erick abajo a la derecha cuando ambos participan.
10. Comprueba que Comic Sans MS solamente se aplique a los diálogos de Erick.

No reincorpores audio ni agregues dependencias externas.

Finalmente, ejecuta la compilación del proyecto y corrige cualquier error introducido.