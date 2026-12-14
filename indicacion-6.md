# Quinta fase: correcciones de selección, balance, potenciadores, dificultad y diálogos

Trabaja sobre el proyecto actual. **No reconstruyas el juego desde cero ni elimines funcionalidades existentes.** Revisa primero cómo están implementados los sistemas afectados y modifica únicamente lo necesario.

## 1. Corregir el reflejo de las naves en la selección de personajes

Actualmente, en la pantalla de selección de personajes, aparecen correctamente los cuadros de selección, pero también aparece una copia reflejada de todo el recuadro detrás.

Eso no es lo que busco.

Quiero conservar los cuadros de selección originales y modificar el efecto reflejado para que:

- Únicamente se refleje la imagen de la nave seleccionada.
- No se reflejen el marco, el fondo, el texto, las estadísticas ni ningún otro elemento de la tarjeta.
- La nave reflejada debe funcionar como un efecto visual decorativo, similar al reflejo de un personaje en una pantalla de selección de videojuegos.
- El reflejo debe estar alineado con la nave original, tener opacidad reducida y un degradado que lo desvanezca progresivamente.
- No debe interferir con la selección ni con los eventos del mouse.

Revisa la estructura HTML y CSS de las tarjetas. Evita aplicar `transform: scaleY(-1)` al contenedor completo de selección. El reflejo debe aplicarse exclusivamente al elemento visual de la nave.

## 2. Balancear las naves

Actualmente, la nave especializada en disparo está demasiado débil y no resulta conveniente elegirla. La nave de disparo múltiple termina siendo claramente superior.

Quiero que ambas opciones tengan ventajas reales y situaciones donde resulte conveniente elegirlas.

Revisa primero las estadísticas y el funcionamiento actual de ambas naves. No asumas que basta con aumentar el daño.

**Nave especializada en disparo:**
- Debe destacar por su daño concentrado.
- Aumenta considerablemente el daño de sus proyectiles o su cadencia de disparo.
- Debe ser especialmente efectiva contra enemigos medianos, grandes y jefes.
- Su disparo debe sentirse potente y preciso.
- No debe quedarse atrás frente a la otra nave en daño total por segundo contra objetivos individuales.

**Nave de disparo múltiple:**
- Debe conservar su ventaja de cobertura.
- Debe resultar especialmente útil contra grupos de enemigos y formaciones.
- Su daño individual no debe superar al de la nave especializada en disparo.
- Su distribución de proyectiles debe tener una ventaja real sin convertirla en la mejor opción para absolutamente todo.

Busca un equilibrio en el que:
- La nave de disparo concentrado sea mejor contra objetivos individuales.
- La nave de disparo múltiple sea mejor contra varios objetivos.
- Ninguna de las dos sea claramente superior en todos los escenarios.

Mantén las diferencias visuales y de identidad de cada nave. Si necesitas modificar valores, centralízalos en la configuración de las naves para facilitar futuros ajustes.

## 3. Añadir cajas de potenciadores (Power-ups)

Quiero incorporar cajas que aparezcan durante las partidas, reboten por la pantalla y puedan ser recogidas por el jugador.

Deben funcionar como objetos físicos dentro del juego:
- Aparecen durante las oleadas de enemigos.
- Se desplazan por la pantalla.
- Rebotan al tocar los límites del área de juego.
- Tienen una velocidad moderada y no deben ser difíciles de alcanzar.
- Al entrar en contacto con la nave del jugador, se recogen y activan su efecto.
- Deben desaparecer después de ser recogidas.
- No deben confundirse visualmente con los proyectiles enemigos.

Implementa inicialmente los siguientes potenciadores:

**Mejoras de disparo**
1. **Cadencia:** aumenta temporalmente la velocidad de disparo.
2. **Disparo múltiple:** añade proyectiles adicionales o amplía la cobertura del disparo.
3. **Daño:** incrementa temporalmente el daño de los proyectiles.

**Recuperación**
4. **Medikit:** restaura una cantidad de vida al jugador, sin superar su vida máxima.
5. **Corazón:** recupera una vida completa o una vida adicional, según el sistema de vidas que ya tenga implementado el juego.

Consideraciones importantes:
- Los potenciadores temporales deben tener una duración visible o fácilmente identificable.
- Si se recoge nuevamente un potenciador que todavía está activo, define un comportamiento coherente: renovar su duración o acumular su efecto de forma limitada.
- No permitas acumulaciones descontroladas que rompan el balance.
- El medikit no debe desperdiciarse si el jugador ya tiene la vida al máximo.
- El corazón no debe superar un límite razonable de vidas.
- Añade indicadores visuales para que el jugador pueda reconocer qué potenciador recogió y qué efecto tiene activo.
- Utiliza iconos, colores o diseños diferentes para distinguir cada tipo.

La aparición de cajas debe ser controlada. No quiero que lluevan potenciadores constantemente. Establece probabilidades y tiempos de aparición configurables, y evita que aparezcan demasiados simultáneamente.

## 4. Reducir ligeramente la dificultad de los disparos enemigos

Actualmente, los enemigos generan demasiados proyectiles y la pantalla termina saturándose.

Quiero reducir un poco la dificultad, pero sin eliminar el reto del juego.

Ajusta:
- La frecuencia de disparo de los enemigos.
- La cantidad de proyectiles por patrón.
- La velocidad de los proyectiles cuando sea necesario.
- La cantidad de patrones simultáneos en pantalla.
- La frecuencia de los ataques de los jefes.

Criterios:
- Los patrones deben seguir siendo reconocibles y tener cierta complejidad.
- El jugador debe contar con espacio suficiente para esquivar.
- Evita situaciones donde varios enemigos disparen simultáneamente y creen una pared prácticamente imposible de atravesar.
- Conserva la identidad de los patrones de cada enemigo.
- Los jefes deben seguir sintiéndose más peligrosos que los enemigos normales, pero sus ataques deben ser razonablemente esquivables.
- No reduzcas tanto la dificultad que el juego deje de representar un desafío.

Implementa los ajustes mediante parámetros configurables para poder modificar posteriormente la dificultad sin reescribir la lógica de los enemigos.

## 5. Corregir la conversación final entre Erick y Hollow Knight

Actualmente, la conversación final entre Erick y Hollow Knight presenta un problema: después de mostrar una línea de diálogo, no permite continuar correctamente.

Quiero que toda la conversación pueda avanzar mediante:

- Clic izquierdo.
- Tecla ENTER.

Ambos métodos deben funcionar durante toda la secuencia, sin importar qué personaje esté hablando.

Revisa el sistema de diálogos y asegúrate de que:

- Cada clic avance a la siguiente línea cuando corresponda.
- ENTER haga exactamente lo mismo.
- Los diálogos individuales de Erick funcionen.
- Los diálogos individuales de Hollow Knight funcionen.
- Los diálogos donde aparecen ambos personajes funcionen correctamente.
- Las cajas de diálogo dobles no bloqueen la interacción.
- No se avance dos líneas por un solo clic o pulsación.
- No se pierdan líneas ni se salten diálogos accidentalmente.
- El avance funcione tanto si el texto aparece instantáneamente como si tiene efecto de escritura progresiva.

**Importante:** si el texto todavía se está escribiendo, la primera interacción debe completar la línea actual; una segunda interacción debe avanzar a la siguiente. Esto debe funcionar tanto con clic como con ENTER.

También revisa que los listeners de teclado y mouse no se registren varias veces al cambiar de escena o reiniciar la conversación.

## 6. Validación final

Después de implementar los cambios:

1. Comprueba que la selección de personajes ya no refleje las tarjetas completas.
2. Compara el daño de ambas naves contra enemigos pequeños, medianos y grandes.
3. Verifica que los potenciadores reboten, puedan recogerse y activen sus efectos correctamente.
4. Comprueba que los potenciadores temporales expiren y que los de recuperación respeten los límites de vida.
5. Juega varias oleadas para comprobar que los proyectiles enemigos ya no saturen excesivamente la pantalla.
6. Recorre toda la conversación final usando exclusivamente clic y después exclusivamente ENTER.
7. Comprueba que el resto de las escenas, animaciones, dash, colisiones y transiciones sigan funcionando.

No reincorpores audio ni agregues dependencias externas para implementar estos cambios.

Finalmente, ejecuta la compilación del proyecto y corrige cualquier error introducido.