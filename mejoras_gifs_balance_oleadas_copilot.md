# Instrucciones para Copilot: ajustes de GIFs, balance y oleadas

Realiza únicamente los cambios descritos en este documento sobre la
implementación actual del minijuego. **Antes de modificar código,
inspecciona la estructura del proyecto y localiza cómo están
implementados los sprites, las animaciones, el sistema de daño, la
cadencia de disparo, las oleadas, los enemigos y los jefes.** Reutiliza
la arquitectura existente siempre que sea posible.

## 1. Uso obligatorio de GIFs animados

-   Se requiere utilizar los archivos GIF animados correspondientes en
    lugar de imágenes estáticas.
-   Investiga e implementa la solución técnica compatible con el
    proyecto para reproducir los GIFs correctamente.
-   **No sustituyas los GIFs por capturas, fotogramas individuales ni
    imágenes estáticas como solución definitiva.**
-   Si el sistema actual de renderizado no admite GIF directamente (por
    ejemplo, por el uso de Canvas), implementa una alternativa que
    conserve la animación real, como decodificar y reproducir sus
    fotogramas o utilizar una biblioteca compatible, siempre que encaje
    con las dependencias y arquitectura actuales.
-   Conserva transparencia, proporciones, escalado, posición y
    apariencia de los sprites.
-   Evita crear procesos de reproducción duplicados, fugas de memoria o
    trabajo innecesario por fotograma.
-   Verifica que las animaciones continúen funcionando correctamente
    durante el juego y en las distintas transiciones de escena.

## 2. Balance del personaje que utiliza escopeta

-   Multiplica por **2.5** el daño actual de cada disparo/proyectil de
    la escopeta.
-   Reduce ligeramente su cadencia en **0.2**, utilizando la misma
    unidad y convención que ya emplea el proyecto.
-   Primero identifica cómo está representada la cadencia:
    -   Si se expresa como tiempo de espera entre disparos, aumenta ese
        intervalo en 0.2.
    -   Si se expresa como disparos por segundo u otra magnitud inversa,
        ajusta el valor para reducir la frecuencia en 0.2, sin invertir
        accidentalmente el comportamiento.
-   No cambies la cadencia ni el daño de los demás personajes o armas.
-   Comprueba que el daño total de la escopeta se calcule correctamente
    considerando todos sus perdigones/proyectiles, sin aplicar el
    multiplicador varias veces por accidente.

## 3. Jefes y oleadas

Todos los jefes deben mostrar una barra de vida durante el combate, no
únicamente el jefe final.

Programa las apariciones de los jefes en este orden y en estas oleadas:

    Oleada Identificador del jefe
  -------- ------------------------
        14 `Spr_miniboss_e`
        28 `Spr_miniboss_e_clone`
        32 `Spr_boss_a`

Requisitos:

-   La barra de vida debe estar vinculada a la vida real del jefe
    correspondiente.
-   Debe actualizarse visualmente al recibir daño y desaparecer cuando
    el jefe sea derrotado o se limpie la escena.
-   Asegúrate de que cada jefe tenga su propia vida y que la barra no
    muestre datos residuales de un jefe anterior.
-   Las oleadas 14, 28 y 32 deben invocar al jefe indicado.
-   Las oleadas que quedan entre esas apariciones deben continuar
    utilizando el sistema habitual de generación de enemigos. No deben
    invocar jefes adicionales.
-   Respeta el flujo actual de inicio y finalización de oleadas. No
    avances a la siguiente oleada hasta que se cumplan las condiciones
    de victoria existentes, incluido derrotar al jefe cuando
    corresponda.
-   Conserva los patrones, ataques, movimiento y comportamiento actuales
    de los jefes, salvo lo estrictamente necesario para mostrar sus
    barras de vida y gestionar su aparición.

## 4. Mayor aparición de enemigos pequeños: Diver

Aumenta al triple la cantidad de apariciones de estos enemigos:

-   `Spr_enemy_diver`
-   La variante dorada de `Spr_enemy_diver` (identifica y utiliza el
    nombre real del recurso en el proyecto).

### Comportamiento

-   Estos enemigos **no deben disparar bajo ninguna circunstancia**.
    Desactiva o elimina únicamente su lógica de disparo; no afectes los
    ataques de otros enemigos.
-   Su comportamiento debe consistir en dirigirse hacia la **última
    posición conocida del jugador**.
-   Al iniciar su persecución, captura la posición actual del jugador
    como objetivo. Después, deben desplazarse hacia esas coordenadas
    aunque el jugador vuelva a moverse.
-   No deben actualizar continuamente el objetivo para perseguir la
    posición en tiempo real del jugador.
-   Cuando corresponda una nueva persecución o tanda, pueden obtener una
    nueva última posición del jugador, siguiendo el flujo natural del
    comportamiento.
-   Mantén sus características visuales, colisiones y demás propiedades
    actuales, salvo los cambios solicitados.

### Aparición por tandas

-   Los Diver y su variante dorada deben aparecer en tandas de **10
    enemigos cada una**.
-   Las tandas deben generarse con un intervalo de tiempo configurable y
    razonable, distribuido a lo largo de la oleada.
-   La cantidad total de apariciones de estos enemigos debe ser **tres
    veces la cantidad actual**, no tres veces diez por cada intervalo de
    forma indefinida.
-   Si el sistema actual ya tiene límites de cantidad, temporizadores o
    generadores de oleadas, intégrate con ellos en lugar de crear un
    sistema paralelo.
-   Evita que se acumulen temporizadores o tandas duplicadas al pausar,
    reanudar, cambiar de oleada o reiniciar la partida.
-   Alterna o distribuye las variantes normal y dorada de acuerdo con
    las probabilidades o reglas existentes; no conviertas todas las
    apariciones en la variante dorada.
-   Si una tanda de 10 supera el límite simultáneo de enemigos que
    soporta el juego, respeta ese límite y programa el resto de la tanda
    sin perder apariciones.

## 5. Restricciones para evitar regresiones

-   No rehagas sistemas que ya funcionan correctamente.
-   No modifiques controles, movimiento del jugador, dash,
    invulnerabilidad, selección de personajes, interfaz general, audio,
    fondos, proyectiles de otros personajes ni patrones de enemigos
    ajenos a lo solicitado.
-   No cambies las oleadas distintas de las indicadas, excepto para
    triplicar y distribuir las apariciones Diver conforme a estas
    instrucciones.
-   Reutiliza las funciones, gestores y estructuras de datos existentes.
-   No dupliques listeners, intervalos, temporizadores ni instancias de
    animación.
-   Mantén el código organizado y evita introducir dependencias nuevas
    si existe una solución compatible con las herramientas actuales.

## 6. Validación obligatoria

Al terminar, revisa y prueba al menos lo siguiente:

1.  Los recursos GIF se reproducen como animaciones reales y no como
    imágenes quietas.
2.  La escopeta inflige 2.5 veces su daño anterior y su cadencia se
    reduce únicamente en 0.2 según la unidad que utilice el proyecto.
3.  En la oleada 14 aparece `Spr_miniboss_e` con barra de vida.
4.  En la oleada 28 aparece `Spr_miniboss_e_clone` con barra de vida.
5.  En la oleada 32 aparece `Spr_boss_a` con barra de vida.
6.  Las oleadas intermedias conservan la aparición habitual de enemigos.
7.  Los Diver normales y dorados no disparan.
8.  Los Diver se dirigen hacia la última posición capturada del jugador,
    en lugar de perseguir su posición en tiempo real.
9.  Las apariciones Diver se realizan en tandas de 10, con intervalos, y
    alcanzan el triple de la cantidad actual sin generar tandas
    infinitas.
10. Pausar, reanudar, morir, reiniciar y cambiar de oleada no deja
    temporizadores, enemigos ni animaciones duplicadas.

Al finalizar, entrega un resumen breve de los archivos modificados, los
cambios realizados y las pruebas efectuadas. Si algún requisito no puede
implementarse por una limitación real del proyecto, explica la causa y
presenta una alternativa que conserve el objetivo original; **no lo
reemplaces silenciosamente por una versión estática o simplificada**.
