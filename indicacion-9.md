# Corrección definitiva de la conversación final

La implementación actual de la conversación final quedó visualmente incorrecta. Necesito corregirla tomando como referencia el sistema de diálogo que ya existe al inicio de la aplicación, cuando Hollow Knight aparece por primera vez.

**NO diseñes una interfaz nueva. NO utilices la imagen de referencia anterior como plantilla literal. Reutiliza el componente, los estilos y la identidad visual del diálogo inicial de Hollow Knight.**

## 1. Reutilizar el recuadro original del inicio

Al comienzo de la aplicación ya existe un recuadro de diálogo de Hollow Knight que tiene:
- Su imagen o retrato.
- Su nombre.
- Su texto.
- Un diseño visual y dimensiones específicas.
- Una apariencia integrada con el fondo de la escena.

Quiero que los diálogos finales de Erick y Hollow Knight utilicen exactamente ese mismo diseño.

Cada recuadro debe incluir:
- Retrato del personaje correspondiente.
- Nombre del personaje.
- Texto de su intervención.
- El mismo borde, fondo, colores, tipografía base, espaciados y distribución que el recuadro inicial.

La diferencia será únicamente quién habla y dónde se coloca cada recuadro.

**No sustituyas el diseño original por burbujas de chat genéricas, rectángulos blancos, bordes nuevos ni una interfaz completamente diferente.**

Si el diálogo inicial ya está implementado mediante un componente reutilizable, utiliza ese componente. Si no lo está, extrae su estructura y estilos para reutilizarlos en la conversación final.

## 2. Distribución de los dos personajes

Cuando participen ambos personajes, quiero que sus recuadros aparezcan en la zona inferior de la pantalla, conservando el diseño original.

La distribución debe ser:

- **Hollow Knight:** recuadro ubicado en la parte inferior izquierda, ligeramente por encima del recuadro de Erick.
- **Erick:** recuadro ubicado en la parte inferior derecha, ligeramente por debajo del recuadro de Hollow Knight.

IMPORTANTE:
- Ambos deben permanecer dentro de la zona inferior de la pantalla.
- No coloques un recuadro arriba de la pantalla y otro abajo.
- No pegues los recuadros a los bordes de la ventana.
- Debe existir una separación horizontal y vertical clara entre ambos.
- Deja un margen inferior considerable: los recuadros no deben quedar pegados al borde inferior.
- La composición debe verse equilibrada y natural, como dos personajes conversando.

Los recuadros deben conservar sus dimensiones originales, aunque estén colocados en distintas posiciones.

Cuando solamente hable uno de los personajes, muestra únicamente su recuadro en su posición correspondiente.

## 3. Dimensiones fijas

Este punto es especialmente importante.

**Los recuadros NO deben aumentar ni disminuir de tamaño dependiendo de la longitud del texto.**

Utiliza exactamente las dimensiones del recuadro de Hollow Knight que aparece al inicio de la aplicación.

- Ancho fijo.
- Alto fijo.
- Mismo padding.
- Misma distribución interna.
- Mismo tamaño de retrato.
- Mismo tamaño de nombre y texto.

Cuando un mensaje sea más largo:
- El texto debe ajustarse automáticamente dentro del espacio disponible.
- Debe utilizar salto de línea.
- No debe hacer crecer el recuadro.
- No debe modificar la posición de los otros elementos.
- Evita que el texto se salga de los límites o quede cortado.

Si una línea es demasiado larga, utiliza el ajuste de texto dentro del recuadro. Mantén el efecto de escritura progresiva existente.

No utilices alturas automáticas basadas en el contenido (`auto`) para estos recuadros.

## 4. Fondo de la conversación

El fondo debe ser idéntico al de la escena inicial de Hollow Knight.

Actualmente se está utilizando un fondo negro plano, pero el inicio de la aplicación tiene un fondo negro con detalles y elementos visuales que forman parte de su ambientación.

Quiero reutilizar exactamente ese fondo:
- Mismos elementos decorativos.
- Misma textura o detalles.
- Misma composición.
- Misma apariencia.
- Mismo comportamiento visual, si tiene animaciones.

No generes un fondo nuevo ni sustituyas el original por un color negro sólido.

La conversación final debe sentirse como una continuación visual de la escena inicial.

## 5. Interacción: avanzar haciendo clic en cualquier parte de la pantalla

Actualmente, la interacción está asociada a cada recuadro. Esto es incorrecto.

Quiero que exista **un único controlador de avance para toda la pantalla de conversación**.

Comportamiento requerido:
- Un clic izquierdo en cualquier parte del área de conversación avanza el diálogo.
- ENTER también avanza el diálogo.
- No es necesario hacer clic directamente sobre Hollow Knight.
- No es necesario hacer clic directamente sobre Erick.
- Los recuadros no deben tener eventos de avance independientes.
- Un solo clic debe provocar como máximo un avance.

Conserva la lógica de escritura progresiva:
1. Si el texto actual todavía se está escribiendo, el primer clic o ENTER completa el texto.
2. La siguiente interacción avanza al siguiente mensaje.
3. El proceso se repite hasta terminar la conversación.

Utiliza un único estado compartido para controlar el índice del diálogo y el personaje que habla.

Evita listeners duplicados, eventos propagados que provoquen dos avances o reinicios de la conversación.

## 6. Tipografía de Erick

Conserva Comic Sans MS exclusivamente para los mensajes de Erick.

Hollow Knight debe mantener su tipografía original.

No modifiques las fuentes de otras escenas ni del resto de la interfaz.

## 7. Validación visual y funcional

Antes de terminar, compara directamente la conversación final con el recuadro inicial de Hollow Knight.

Verifica:

1. Que ambos personajes utilicen el mismo diseño de recuadro del inicio.
2. Que cada recuadro muestre correctamente retrato, nombre y texto.
3. Que Hollow Knight esté en la parte inferior izquierda y Erick en la parte inferior derecha, ligeramente más abajo.
4. Que ambos tengan suficiente margen respecto al borde inferior.
5. Que los recuadros tengan dimensiones fijas e idénticas al original.
6. Que los mensajes largos no cambien las dimensiones.
7. Que el fondo sea exactamente el de la escena inicial, incluidos sus detalles.
8. Que un clic en cualquier parte de la pantalla avance la conversación.
9. Que ENTER funcione de la misma manera.
10. Que no se reinicien ni dupliquen mensajes.

**Prioridad absoluta:** reutilizar el diálogo inicial existente. No improvisar un diseño nuevo ni interpretar las instrucciones como una solicitud para crear una interfaz de chat genérica.

No alteres el resto de las escenas, mecánicas ni animaciones. No reincorpores audio ni agregues dependencias.