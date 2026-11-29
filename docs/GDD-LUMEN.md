# Examen: Game Design Document (GDD)

## LUMEN: Operación Faro

**Subtítulo:** Del concepto a la biblia de producción de nuestro videojuego  
**Versión del documento:** 1.0 · 28 de noviembre de 2026  
**Responsable individual:** Axel Manotoa · diseño, programación, arte procedural, audio sintetizado, pruebas y publicación  
**Estado del producto:** prototipo HTML5 jugable y publicado  
**Enlaces:** [Jugar en GitHub Pages](https://2026b-sof-jueg-gr3.github.io/manotoa-axel-jueg-gr3/juego/) · [Itch.io](https://axel112004.itch.io/neon-breaker) · [Repositorio](https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3)

![Puerto Alba de noche, con el faro y la ciudad como motivos visuales del juego](../assets/puerto-alba.svg)

> **Propósito de esta versión.** Especificar el prototipo que existe hoy, con sus límites. Una persona externa debe poder reproducir sus reglas sin inventar sistemas adicionales. Los números de producción se contrastaron con `js/niveles.js` y `js/escenas/JuegoScene.js`.

---

## 1. High Concept: la identidad en menos de un minuto

| Aspecto | Definición |
|---|---|
| Género | Arcade 2D de trayectorias y reparación, inspirado en *breakout*; una campaña corta de cuatro misiones. |
| Plataforma | Navegador de escritorio o móvil con HTML5; teclado, mouse y controles táctiles. Lienzo lógico de 800 × 600, escalado sin deformación. |
| Público | Estudiantes de aproximadamente 9 a 13 años que inician el trabajo con dirección, ángulos y cambios de trayectoria; también jugadores casuales. La edad es una hipótesis de diseño, pendiente de pruebas con usuarios. |
| Estilo | Ilustración 2D vectorial y figuras procedurales, ciudad costera nocturna, colores luminosos sobre azul oscuro. |
| Duración objetivo | Una sesión breve para completar cuatro misiones; no se promete una duración fija porque depende de los intentos del jugador. |

**Elevator Pitch — 2 líneas.** Una tormenta apaga Puerto Alba. Como Lumen, un pequeño robot reparador, dirige a Chispa mediante lanzamientos y rebotes para devolver energía al hospital, al invernadero y al puerto antes de encender el faro que guiará a los barcos.

**Qué lo distingue:** cada objetivo arcade tiene una consecuencia visible para la ciudad. La misma decisión que resuelve una ruta hace practicar dirección, ángulo o rebote; Mara explica por radio por qué esa reparación importa.

**Promesa al jugador:** sentir que una idea comprobada con Chispa ayuda a alguien. El fallo debe invitar a ajustar una trayectoria y volver a probar, no a memorizar una respuesta.

## 2. Tres pilares de diseño y experiencia MDA

| Pilar innegociable | Mecánica que lo sostiene | Experiencia buscada | Criterio para decidir cambios |
|---|---|---|---|
| **Predecir, probar y ajustar** | Guía de puntos antes del lanzamiento, ángulo controlable, recuperación gratuita con `R`. | Curiosidad y dominio gradual. | Una pista debe ayudar a formular una ruta sin resolverla automáticamente. |
| **Reparar mediante trayectorias** | Cristales bloquean circuitos; receptores transforman una ruta acertada en progreso. | Propósito y alivio al ver regresar un servicio. | Cada misión debe expresar una necesidad de Puerto Alba y una reparación jugable. |
| **Aprender sin castigo excesivo** | Cuatro baterías por misión, reintento del nivel y conservación de los informes previos. | Perseverancia; satisfacción por la mejora. | Un error puede costar una batería, pero no debe borrar misiones terminadas. |

**Lectura MDA:** las *mecánicas* son movimiento de paleta, lanzamiento, colisiones, cuota de cristales y receptor; las *dinámicas* son planificar una ruta, observar el choque y corregir posición o ángulo; las *estéticas/emociones* buscadas son curiosidad, tensión ligera por la batería y recompensa al iluminar la ciudad. No hay combate contra seres vivos, cronómetro límite ni clasificación competitiva en línea.

## 3. Core Loop y reglas de juego

```mermaid
flowchart LR
  A[Leer necesidad de Mara y objetivo] --> B[Situar a Lumen y orientar a Chispa]
  B --> C[Lanzar y observar la trayectoria]
  C --> D{¿Circuito y receptor resueltos?}
  D -- No --> E[Recuperar o perder batería; ajustar]
  E --> B
  D -- Sí --> F[Ver servicio reparado y siguiente misión]
  F --> A
```

**Segundo a segundo:** el jugador mueve el reflector horizontalmente, cambia el ángulo inicial entre −65° y +65° medidos desde la vertical, observa la guía y lanza a Chispa. En vuelo puede mover la paleta para devolverla; el punto de impacto sobre la paleta determina un nuevo ángulo arcade de hasta ±60°. Chispa rebota en paredes, techo y cristales. La guía visual muestra una predicción hasta el primer obstáculo y utiliza el mismo vector de partida que el lanzamiento.

**Minuto a minuto:** se destruye la cuota indicada de cristales; entonces se activa el receptor. Alcanzarlo completa la misión, salvo que el puerto y el tercer relé del faro exigen haber tocado una pared lateral desde el último lanzamiento o rebote de paleta. Mara confirma el servicio recuperado y se abre la misión siguiente. Una partida ganada muestra la bitácora completa.

### Tabla de mecánicas principales

| Acción | Input | Regla exacta | Feedback y resultado |
|---|---|---|---|
| Mover a Lumen | `←/→`, `A/D`, mouse o arrastre en tablero | Paleta a 540 unidades/s con teclado; centro limitado a x = 66…734. Con puntero se coloca en ese rango. | Lumen sigue la paleta; cambia el punto de salida o de devolución. |
| Apuntar | `↑/↓` o botones `−/+` | Con Chispa lista, teclado ajusta 45°/s; botones ajustan 10°. Rango −65°…+65° desde la vertical. | HUD muestra ángulo y guía punteada. |
| Lanzar | Espacio, clic en tablero o botón `LANZAR` | Solo si Chispa está junto a Lumen, sin pausa ni transición. Vector: `vx = sin(θ) × rapidez`, `vy = −cos(θ) × rapidez`. Cuenta un lanzamiento. | Chispa sale; sonido breve y guía desaparece. |
| Devolver con paleta | Colisión descendente con paleta | Ángulo de salida = posición horizontal relativa al centro, limitada a ±60°. La rapidez vuelve al valor fijo de la misión. Se reinicia la marca de pared lateral. | Mara/Lumen describe salida recta o diagonal. |
| Despejar cristal | Colisión de Chispa | Cada cristal normal necesita un golpe; la primera fila del puerto necesita dos. Al destruirse suma 25 puntos. La cuota cuenta cristales destruidos, no impactos. | Partículas, sonido, contador y receptor activo al alcanzar cuota. |
| Rebote lateral | Colisión con pared izquierda/derecha | La pared invierte el componente horizontal `vx` del cuerpo Arcade; se registra la marca de pared. | Trayectoria cambia y el acceso por pared se vuelve válido. |
| Cargar receptor | Contacto de Chispa con el anillo | Solo si se cumple la cuota; en puerto y tercer relé también se exige marca de pared. Cada carga da 200 puntos. | Radio, progreso de relés o cambio de escena. |
| Recuperar a Chispa | `R` o botón que cambia a `RECUPERAR` | Vuelve a la paleta sin gastar batería. Solo durante vuelo activo. | Permite corregir posición/ángulo y planear otro lanzamiento. |
| Pausar / sonido | `P` o `Esc` / `M`; botones `II` y `M` | La pausa detiene física y entrada de juego; el sonido es opcional. | Superposición con continuar o volver al menú. |

**Rapidez por misión:** hospital 285, invernadero 315, puerto 335 y faro 320 unidades del lienzo por segundo. Dentro de una misión el ángulo modifica la dirección, no la rapidez programada. La paleta es una regla arcade según punto de impacto: **no representa la ley física de reflexión óptica**. Las paredes sí ilustran el cambio de signo de `vx` en el modelo ideal del juego.

### Victoria, derrota y puntuación

- **Victoria de una misión:** cuota de cristales despejada y receptor alimentado; en el faro hay que alimentar tres relés consecutivos (centro, derecha y ruta por pared). La victoria total enciende el faro y muestra cuatro informes de reparación.
- **Fallo de un intento:** Chispa cae por debajo del tablero; se descuenta una de las cuatro baterías de esa misión. Queda lista para un nuevo lanzamiento. `R` permite recuperarla antes de caer sin descuento.
- **Derrota de la misión:** batería en 0. Se muestra “Reparación en pausa”; `REINTENTAR MISIÓN` reinicia la misión con cuatro baterías y sus cristales, sin borrar informes de misiones ya completadas. No existe un *respawn* dentro del mismo nivel agotado.
- **Puntos:** +25 por cristal destruido y +200 por receptor cargado. El tiempo, lanzamientos e informes se muestran en la bitácora. Tras ganar se guarda localmente el récord y el sello del faro; no hay tabla de líderes en línea.

## 4. Mundo, narrativa y personajes

**Premisa.** Puerto Alba es una ciudad costera nocturna. Una tormenta dejó cristales aislantes en su red y apagó servicios esenciales. El hospital funciona con batería de emergencia, el invernadero perdió el riego y el puerto no puede responder. Barcos navegan sin la referencia del faro.

**Desarrollo.** Lumen conduce a Chispa hacia los receptores de energía siguiendo indicaciones de Mara por radio. Cada servicio recuperado ilumina una parte de la ciudad y da un motivo para resolver la siguiente ruta. Al cargar tres relés finales, el faro permite a los barcos volver. La ficción de transportar electricidad con una esfera es una convención del juego, no un modelo eléctrico real.

| Entidad | Rol y motivación | Comportamiento / capacidad observable |
|---|---|---|
| **Lumen** | Protagonista, robot reparador; quiere proteger Puerto Alba pese a su tamaño. | Su figura sigue la paleta horizontal. Su reflector dirige a Chispa según posición y ángulo. No camina por el escenario ni recibe daño directo. |
| **Chispa** | Compañera energética, expresiva y dispuesta a insistir. | Es la esfera controlada indirectamente; rebota, destruye cristales, activa receptores y vuelve a Lumen con `R`. Sus mensajes comentan el fallo y la nueva prueba. |
| **Mara** | Operadora del faro; conoce a quienes esperan energía. | NPC de radio: presenta objetivo, explica bloqueo, confirma reparaciones y narra consecuencias. No se desplaza ni puede recibir daño. |
| **Cristales aislantes** | Obstáculos creados por la tormenta. | Filas fijas, sin IA ni patrulla. Desaparecen tras uno o dos impactos, según misión/fila. Bloquean el circuito hasta cumplir la cuota. |
| **Receptor y relés** | Metas de reparación. | Inactivos antes de la cuota; rechazan acceso directo cuando se exige pared. En el faro cambian de posición tras cada carga. |

**Antagonismo:** la tormenta y la red dañada son una fuerza ambiental, no un enemigo con IA. El reto nace de la geometría de obstáculos, batería y condiciones del receptor. No se especifican enemigos móviles porque el prototipo no los contiene.

## 5. Niveles, progresión y greybox

| Misión | Necesidad narrativa | Configuración real | Habilidad nueva / condición de salida |
|---|---|---|---|
| **1. Hospital** | Sostener energía de emergencia. | 2 filas × 6 columnas = 12 cristales; cuota 4; receptor (400,165); rapidez 285. | Elegir posición y dirección hacia el centro. Cargar receptor. |
| **2. Invernadero** | Reactivar bombas de riego. | 3 × 5 = 15 cristales; cuota 5; receptor (655,180); rapidez 315. | Ajustar ángulo y posición para una meta lateral. |
| **3. Puerto** | Superar una entrada aislada. | 3 × 5 = 15 cristales; cuota 5; primera fila resiste dos impactos; receptor (125,170); rapidez 335. | Usar pared lateral desde el último lanzamiento/rebote de paleta antes de cargar. |
| **4. Faro** | Dar una señal a los barcos. | Sin cristales; rapidez 320; relés sucesivos en (400,170), (650,170) y (125,170). | Integrar dirección, ángulo y pared lateral obligatoria en el tercer relé. |

**Curva:** crecen la lateralidad, la rapidez y las restricciones de ruta, pero el último nivel elimina cristales para concentrarse en la combinación de tres soluciones. La dificultad no aumenta simplemente por añadir objetos. Las misiones 1–3 dejan cristales opcionales después de la cuota; la condición real de avance es el receptor.

### Greybox de la misión 1: Hospital

Esquema conceptual del lienzo de 800 × 600. Las coordenadas precisas y las colisiones se definen en el código; el dibujo marca elementos y flujo, no escala física exacta.

```text
 x=10                                                       x=790
 ┌──────────────────────────────────────────────────────────────┐ y=137, techo
 │                         ◎ META                               │
 │                  receptor (400,165)                           │
 │                                                              │
 │       ◇  ◇  ◇  ◇  ◇  ◇      fila de cristales 1              │
 │       ◇  ◇  ◇  ◇  ◇  ◇      fila de cristales 2              │
 │       OBSTÁCULOS FIJOS / despejar 4 de 12 para abrir meta   │
 │                                                              │
 │                         · · · ↑ guía                          │
 │                        ● Chispa                              │
 │                     [ LUMEN / PALETA ] ← INICIO              │ y≈502
 └──────────────────────────────────────────────────────────────┘ y=552, caída
  paredes laterales = rebote                 ↓ caída = −1 batería
```

**Leyenda del greybox:** inicio = Lumen y Chispa junto a la paleta; obstáculos = 12 cristales estáticos; “coleccionables” = ninguno, porque el juego no tiene objetos recogibles; progreso = cuatro cristales destruidos; meta = receptor central; amenaza = perder Chispa por abajo. La guía termina en el primer obstáculo. El receptor no se activa hasta cumplir 4/4, aunque quedan ocho cristales posibles.

## 6. Dirección artística, audio y navegación

### Arte y moodboard interno

Estilo 2D vectorial con geometría legible, contornos simples y brillo moderado. Los personajes del sitio son SVG originales; en partida se dibujan con Phaser Graphics y texturas generadas en código. La ciudad tiene siluetas oscuras y ventanas que se encienden conforme avanza la campaña.

| Color principal | Hex | Uso |
|---|---|---|
| Azul noche | `#081C2B` | Fondo de HUD y atmósfera nocturna. |
| Turquesa Lumen | `#52E0D0` | Protagonista, interacción y reparación. |
| Dorado Chispa | `#FFDD83` | Energía, guía de trayectoria, recompensa. |
| Verde invernadero | `#B9EC7B` | Identidad de la segunda misión. |
| Coral puerto | `#FFBD78` | Identidad de la tercera misión. |

**Tres referencias visuales de producción, todas propias y verificables en el repositorio:**

| Referencia | Qué fija para el equipo |
|---|---|
| ![Ciudad de Puerto Alba y faro](../assets/puerto-alba.svg) | Silueta costera, noche y faro como objetivo final. |
| ![Robot Lumen](../assets/lumen.svg) | Escala pequeña, turquesa y expresión amistosa del protagonista. |
| ![Chispa, esfera de energía](../assets/chispa.svg) | Dorado, rostro y lectura inmediata de la esfera jugable. |

No se incluyen imágenes externas sin permiso. La pantalla de [partida real](capturas/03-jugando.png) y la de [victoria](capturas/08-final-verdadero.png) sirven para revisar que el producto respeta estas referencias.

### Audio

La versión actual usa **efectos sintetizados con Web Audio**; no distribuye pistas de terceros. Lanzamiento: tono corto ascendente; impacto de paleta: tono breve; cristal: tono distinto al destruir; receptor/victoria: arpegio; pérdida de batería: tono grave. El audio se inicia tras interacción del usuario y puede silenciarse con `M`. **BGM:** no hay música de fondo continua implementada; la intención futura, si se añade, es una capa ambiental electrónica tranquila que deje escuchar las señales de reparación. No debe describirse como una función ya entregada.

### HUD y flujo UI/UX

```text
┌─────────────────────────────────────────────────────────────┐
│ LUMEN / MISIÓN        BATERÍA 4/4 · PTS     CRISTALES 0/4   │
│ [Mara por radio: necesidad, bloqueo o avance]              │
├─────────────────────────────────────────────────────────────┤
│                 RECEPTOR / estado                           │
│                 objetivo y cristales                         │
│                 guía · · ·  Chispa                           │
│                       Lumen                                 │
├─────────────────────────────────────────────────────────────┤
│ PLANIFICA / ángulo     LANZAR/RECUPERAR   −/+   II   M       │
└─────────────────────────────────────────────────────────────┘
```

```mermaid
flowchart LR
  M[Menú] --> P[Prólogo]
  P --> J[Juego: misión actual]
  J -->|P o Esc| A[Pausa]
  A -->|Continuar| J
  A -->|Volver| M
  J -->|Receptor completo, misiones 1–3| I[Interludio]
  I --> J
  J -->|Batería 0| D[Reparación en pausa]
  D -->|Reintentar misión| J
  D -->|Menú| M
  J -->|Tres relés del faro| F[Final y bitácora]
  F --> M
```

**Accesibilidad prevista en esta versión:** el sonido puede apagarse; las metas se expresan por texto además del color; pausa disponible en teclado y pantalla. El juego escala a móvil, aunque no hay evidencia de una auditoría formal de accesibilidad ni de una prueba con estudiantes. El contraste y la facilidad de los controles táctiles requieren validación con usuarios.

## 7. Alcance técnico, MVP y MoSCoW

| Componente | Decisión de producción |
|---|---|
| Motor | Phaser 3.90, Arcade Physics, JavaScript y HTML/CSS. Sin gravedad global; movimiento por velocidad. |
| Render | WebGL cuando está disponible, Canvas como alternativa; resolución lógica 800 × 600 con escala `FIT`. |
| Arte | SVG originales para landing; `Phaser.Graphics` y texturas procedurales para juego. Edición de código y vectores, sin paquete de arte externo. |
| Audio | Web Audio generado en `js/util.js`; efectos propios. |
| Datos | `localStorage` para mejor puntuación y sello de victoria. Sin cuentas, servidor, analítica o multijugador. |
| Repositorio y despliegue | GitHub; landing y juego en GitHub Pages; paquete HTML5 para Itch.io; GitHub Actions valida y publica el canal web con Butler. |
| Prueba del MVP | Abrir juego, completar las cuatro condiciones de receptor, ver final, pausar/recuperar, y reintentar tras gastar batería sin perder informes previos. |

| Prioridad MoSCoW | Alcance concreto | Estado de esta versión |
|---|---|---|
| **Must have** | Lumen, Chispa y Mara; cuatro misiones; paleta, ángulo, guía, cristales, receptor, pared obligatoria, batería, derrota/reintento, final, controles de teclado y puntero. | Implementado. Define el prototipo evaluable. |
| **Should have** | Mejor legibilidad táctil tras prueba con usuarios; guía más explícita de `vx`/`vy`; configuración persistente de sonido; BGM ambiental discreta. | Pendiente; no se requiere para explicar ni completar el prototipo. |
| **Could have** | Repetición de una trayectoria, breve explicación opcional tras cada misión, más señales visuales de accesibilidad. | Ideas de iteración sujetas a pruebas y tiempo. |
| **Won't have en este prototipo** | Mundo abierto, enemigos con IA, combate, cuentas, rankings en línea, compras, multijugador, niveles generados al azar, simulación física de electricidad. | Excluido del alcance del examen. |

**Riesgo principal de diseño:** una ruta demasiado difícil puede ocultar el aprendizaje detrás de reflejos arcade. Para medirlo haría falta observar jugadores del público previsto: si comprenden la guía, si explican por qué cambian un ángulo y cuántos intentos exige cada misión. El prototipo funcional y las pruebas técnicas actuales no demuestran por sí solos eficacia educativa.

## 8. Criterios de aceptación y trazabilidad

| Requisito del GDD | Evidencia concreta en el proyecto |
|---|---|
| Historia y personajes | `js/historia.js`, radio en `js/niveles.js`, menú, interludios y final. |
| Mecánicas y números | `js/niveles.js`, `js/escenas/JuegoScene.js`, `game.js`. |
| Arte y HUD | `assets/`, `js/mundo.js`, `js/texturas.js`, capturas en `docs/capturas/`. |
| Audio | `js/util.js`; efectos, sin BGM continua. |
| Resultado educativo | En cada misión, la condición de receptor exige una ruta diferente; el informe final nombra la estrategia empleada. Es evidencia de diseño, no de aprendizaje medido. |
| Publicación | [Landing](https://2026b-sof-jueg-gr3.github.io/manotoa-axel-jueg-gr3/), [Itch.io](https://axel112004.itch.io/neon-breaker), [CI/CD verificado](https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3/actions/runs/46208476670). |

**Definición de terminado para el examen:** el enlace a este Markdown está en el repositorio; sus cifras coinciden con el código; hay un ciclo visual, una tabla de acciones, condiciones de victoria/derrota, cuatro misiones, greybox, tres referencias propias, HUD, audio real y matriz MoSCoW. No se atribuyen al juego funciones futuras como si ya estuvieran implementadas.

---

**Créditos y licencia.** Proyecto de Axel Manotoa con asistencia de IA; código, textos, SVG y sonidos propios bajo [MIT](../LICENSE). Phaser 3.90 conserva su licencia MIT y sus créditos. La clasificación E mencionada en la web es una propuesta académica, no una clasificación oficial ESRB/PEGI.
