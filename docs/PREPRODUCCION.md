# Taller: El Alma, el Escaparate y la Fábrica Automática

**Proyecto:** Lumen: Operación Faro · Evolución de Neón Breaker  
**Autor:** Axel Manotoa · ISWD823  
**Versión:** rediseño del 28 de noviembre de 2026

## Misión 1. El alma del juego

### Hook / Logline

Cuando una tormenta deja a Puerto Alba sin energía, un pequeño robot reparador y su chispa
compañera deben reconstruir las rutas de luz para encender el faro y guiar a casa a los barcos perdidos.

### Personajes, conflicto y objetivo

- **Lumen:** protagonista controlable. Robot reparador con reflector, rostro y antena, visible
  bajo la paleta durante la partida. Quiere demostrar que su tamaño no limita lo que puede reparar.
- **Chispa:** compañera y esfera de energía. Tiene rostro, voz escrita y humor. Su movimiento
  conecta la acción del jugador con la reparación de la ciudad.
- **Mara:** operadora humana con retrato de radio. Presenta necesidades concretas, orienta y
  comunica las consecuencias de cada logro.
- **Fuerza opositora:** una tormenta que rompió la red y dejó cristales aislantes. No hay villano
  abstracto que cambie de identidad al final; el conflicto es restaurar servicios en una emergencia.
- **Objetivo final:** encender el faro para dar una referencia a los barcos que regresan.

### Lore / Reglas del universo

1. Chispa transporta energía y deshace los cristales que dejó la tormenta.
2. Los receptores están bloqueados hasta despejar una cuota explícita de cristales.
3. El reflector de Lumen dirige la esfera: centro recto y bordes en diagonal, según una regla arcade.
4. El receptor aislado del puerto solo acepta energía tras un contacto con una pared lateral.
5. Las reparaciones encienden edificios y se conservan entre reintentos de la sesión.

La electricidad transportada por una esfera y los receptores son convenciones de ficción.
No se afirman como un modelo físico del transporte eléctrico.

### Resonancia ludonarrativa / Mecánica que justifica el aprendizaje

**Público educativo previsto:** escolares que empiezan a explorar ángulos y componentes de
movimiento, aproximadamente 9–13 años. La adecuación y dificultad deben contrastarse con
pruebas de usuarios; esta versión no incluye un estudio de eficacia educativa.

**Resultado esperado:** anticipar la dirección de un lanzamiento, ajustar posición y ángulo
para alcanzar un objetivo, y explicar cómo una pared lateral cambia la dirección horizontal.

| Situación de la historia | Acción | Concepto practicado | Evidencia en el juego |
|---|---|---|---|
| Hospital sin energía | Abrir ruta y alcanzar receptor central | Dirección y posición | Receptor cargado; hospital iluminado |
| Invernadero sin riego | Ajustar trayectoria hacia un lado | Ángulo desde la vertical | Receptor lateral cargado |
| Puerto aislado | Rebotar antes del receptor | Cambio de signo de vx | El acceso directo se rechaza; el de pared funciona |
| Barcos sin señal | Resolver tres rutas consecutivas | Transferencia de las tres estrategias | Faro encendido y bitácora final |

La guía de puntos y el lanzamiento comparten `vectorDeLanzamiento()`; se dibuja hasta el primer
cristal o receptor. El jugador puede observar una hipótesis y comprobarla en movimiento.
R recupera a Chispa sin gasto; fallar no borra las reparaciones anteriores. No hay cuestionarios
separados de la aventura. El final se consigue resolviendo rutas, no pulsando una tecla secreta.

**Precisión conceptual:** el reflector usa una regla arcade de ángulo por posición de impacto.
No se llama ley de incidencia/reflexión. Las paredes laterales ideales invierten vx y conservan vy.
La velocidad se mantiene constante dentro de cada misión; el ángulo cambia dirección, no rapidez.

### Identidad

El robot, su reflector, su compañera energética y los receptores comparten un mismo verbo:
**reparar mediante rutas**. El progreso produce consecuencias visibles y mensajes de personas
que reciben un beneficio. La ciudad nocturna, el turquesa del robot, el dorado de Chispa y la radio
unen menú, partida, interludios, final y landing. Las cuatro misiones sustituyen la antigua
historia de recuerdos destruidos y su desenlace secreto.

## Misión 2. Legal y ético

**Clasificación creativa propuesta:** E / Everyone. “Apto para exploradores de todas las edades:
los únicos que reciben golpes son cristales inanimados”. Es una propuesta académica; no hay
clasificación oficial ESRB ni PEGI. No se presenta E como una equivalencia certificada de PEGI 3.

**Intensidad visual:** partículas breves, sin shake de cámara ni destellos de pantalla completa.
El sonido se puede silenciar. La clasificación orienta sobre contenido; no demuestra accesibilidad
universal ni sustituye una evaluación formal.

**Muro de honor:** está en la landing. Recursos propios y código bajo MIT, con asistencia de IA.
El motor Phaser mantiene su licencia MIT y autoría original; el paquete lleva `PHASER-LICENSE.txt`.
Las fuentes son del sistema y no se redistribuyen. No se atribuye CC0 automáticamente por usar
Graphics o Web Audio: la licencia del proyecto es MIT, declarada en `LICENSE`.

**Privacidad:** únicamente `lumen:faro:record:v2` y `lumen:faro:v2` en localStorage. Sin backend,
registro, formularios, anuncios o analítica en el código. El alojamiento y CDN reciben peticiones
de red; no se promete que ningún dato técnico salga del equipo. Si el almacenamiento falla,
se puede jugar y la escritura se omite.

Referencias: [ESRB](https://www.esrb.org/ratings-guide/) y
[licencia de Phaser 3.90](https://github.com/phaserjs/phaser/blob/v3.90.0/LICENSE.md).

## Misión 3. Escaparate digital

`index.html` en la raíz: ilustración original de Puerto Alba, premisa, personajes, cuatro misiones,
explicación de aprendizaje, reglas, créditos y privacidad. Botones JUGAR hacia `juego/index.html`.
Diseño adaptable a escritorio y móvil. Sin formulario ni promesa de publicación automática activa.
Pages puede seguir sirviendo `main` / raíz una vez que se suban estos cambios.

## Misión 4. Hogar indie

Plataforma elegida: **Itch.io**. Ajusta al juego HTML5 y permite un canal web actualizado mediante
Butler. Game Jolt y Newgrounds son alternativas de comunidad; para esta entrega se mantiene Itch.io
por la integración ya preparada y la cuenta existente `axel112004`, confirmada por el autor.

Pendiente de verificación externa: página accesible, nombre del estudio, presentación y upload.
El enlace anterior devolvió 404. Tener una cuenta no prueba que el juego esté publicado.

## Misión legendaria. Fábrica automática

`deploy-itchio.yml` separa empaquetado y publicación. Primero valida JavaScript y geometría,
genera un juego con Phaser y licencias incluidos y conserva un artifact. El job de publicación
usa Butler con Secrets por variables de entorno. Si faltan secretos, falla con un mensaje explícito;
no presenta un salto del despliegue como si se hubiera publicado.

El YAML por sí solo no demuestra la misión legendaria. Se necesita una ejecución remota correcta,
con el paso de Butler completado y el juego accesible en Itch.io. La duración depende de la cola,
la red y la plataforma; no se garantiza una publicación exacta en dos minutos.

## Evidencias de entrega

1. URL de Pages mostrando la nueva landing y el botón al juego.
2. URL de la página indie accesible al profesor sin sesión.
3. YAML y enlace a una ejecución con publicación exitosa, si se entrega el opcional.
4. Capturas de menú, misión y final; no confundir pruebas locales con evidencias remotas.

El mensaje de Teams es un borrador en `ENTREGA-TALLER2.md`; no se ha enviado.


## Cierre de publicación y automatización

Cuenta y página públicas verificadas. Se configuraron los tres Secrets en GitHub y Butler publicó el canal web.
Ejecución exitosa: https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3/actions/runs/46208476670
El canal web quedó como HTML5 jugable y su menú se comprobó en el iframe público. Las referencias a pendientes
en el análisis anterior corresponden al estado previo a esta verificación. No se guardaron claves en el código.
