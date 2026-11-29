# LUMEN: Operación Faro

Una aventura de Neón Breaker, creada por **Axel Manotoa · ISWD823** con Phaser 3.90.

**Examen — Game Design Document oficial:** [leer en Markdown](docs/GDD-LUMEN.md) · [descargar PDF](docs/GDD-LUMEN.pdf).

Una tormenta apagó Puerto Alba. Controlas a **Lumen**, un robot reparador que dirige a
**Chispa**, una esfera de energía. **Mara**, operadora del faro, te acompaña por radio.
Repara el hospital, el invernadero y el puerto; después enciende el faro para guiar a los barcos.

## Jugar en local

```sh
python -m http.server 8000
```

Abre http://localhost:8000 para la landing o http://localhost:8000/juego/ para el juego.
La web usa Phaser por CDN; requiere conexión para descargar el motor. El paquete de Itch.io lo incluye.
No hay build ni npm necesarios para jugar.

## Controles

- Flechas izquierda/derecha o A/D: mover el reflector de Lumen.
- Flechas arriba/abajo: cambiar el ángulo de lanzamiento, entre −65° y +65° desde la vertical.
- Espacio, clic en el tablero o botón LANZAR: enviar a Chispa.
- R o botón RECUPERAR: volver a planificar sin gastar batería.
- P / Esc / botón II: pausa. M / botón M: sonido.
- Mouse o arrastre táctil en el tablero: mover a Lumen. Botones −/+ para el ángulo.

## Cuatro misiones con un propósito

| Misión | Problema | Solución jugable |
|---|---|---|
| Hospital | Batería de emergencia | Despejar cuatro cristales y dirigir energía al centro |
| Invernadero | Bombas de riego apagadas | Despejar cinco cristales y apuntar al receptor lateral |
| Puerto | Entrada directa aislada | Despejar cinco cristales y usar una pared antes del receptor |
| Faro | Barcos sin señal | Alimentar tres relés: centro, derecha y rebote lateral |

No hay que romper todos los cristales: el contador indica cuántos bloquean el circuito.
Al llegar a la cuota se activa el receptor; el resto es opcional. Cada misión comienza con cuatro
unidades de batería. Caer gasta una; recuperar a Chispa no gasta ninguna. Si se agota la batería,
puedes repetir la misión conservando los informes de servicios reparados.

**Objetivo educativo:** practicar predicción de trayectorias, ángulos y cambios de dirección.
La guía usa el mismo vector que el disparo y se detiene en el primer obstáculo.
El control del reflector es arcade: el ángulo depende del punto de impacto, no del ángulo de entrada.
Las paredes laterales sí invierten la componente horizontal de velocidad. No se presenta como
simulador de óptica, electricidad o meteorología.

## Código

- `game.js`: configuración Phaser y registro de escenas.
- `js/niveles.js`: misiones, cuotas, velocidad y funciones de trayectoria.
- `js/historia.js`: premisa, personajes, reglas y sello local.
- `js/mundo.js`: personajes y ciudad dibujados con Graphics; componentes de interfaz.
- `js/texturas.js`: texturas procedurales de Chispa, reflector, cristales y receptores.
- `js/escenas/`: Boot → Preloader → Menu → Interludio → Juego → Fin.
- `index.html`, `styles.css`, `assets/`: landing e ilustraciones SVG originales.
- `scripts/package_game.py`: paquete HTML5 de Itch.io.
- `.github/workflows/deploy-itchio.yml`: validar, empaquetar y publicar.

## Comprobaciones

```sh
node scripts/check-trajectory.cjs
python scripts/package_game.py --zip lumen-itchio.zip
```

La comprobación de trayectorias valida dirección, rapidez constante y alcance de la ruta final.
El empaquetador comprueba que todos los scripts estén incluidos y añade ambas licencias MIT.
La revisión automatizada en Chrome comprobó colisiones, pausa, recuperación, reintento y victoria.
Ver `docs/VALIDACION.md` para el alcance y sus límites.

## Publicación y entrega

Versión publicada y comprobada:

- Pages: https://2026b-sof-jueg-gr3.github.io/manotoa-axel-jueg-gr3/
- Itch.io: https://axel112004.itch.io/neon-breaker
- Publicación manual del paquete HTML5, portada, capturas y descripción. Menú comprobado en el embed.
- CI/CD activo: validación, empaquetado y publicación con Butler comprobados.
- Evidencia de ejecución exitosa: https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3/actions/runs/46208476670
- El embed usa el canal automático web; la copia manual inicial quedó oculta.

Consulta `docs/PREPRODUCCION.md` para la justificación del taller y `docs/ENTREGA-TALLER2.md`
para la configuración de Itch.io, GitHub Actions y el mensaje de Teams.

## Créditos y datos

Código, textos, personajes, SVG y sonidos originales, con asistencia de IA: **MIT**, ver `LICENSE`.
Phaser 3.90: Richard Davey / Phaser Studio, licencia MIT incluida en el paquete descargable.
No se distribuyen imágenes, audio ni fuentes de terceros. Se usan fuentes del sistema.
El juego guarda el mejor puntaje y la reparación del faro en localStorage. No incorpora analítica,
cuentas ni backend. Pages y el CDN reciben las peticiones de alojamiento.
La clasificación E de la landing es una propuesta académica, no una certificación ESRB/PEGI.
