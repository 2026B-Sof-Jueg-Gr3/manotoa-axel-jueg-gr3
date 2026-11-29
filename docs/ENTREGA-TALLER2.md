# Entrega del taller: Lumen / Operación Faro

## Estado

Landing y juego publicados. Itch.io público, HTTP 200 sin sesión y menú comprobado en el embed.
URL: https://axel112004.itch.io/neon-breaker
Publicación manual del paquete HTML5 con portada, dos capturas y descripción.
CI/CD completo: los tres Secrets están configurados y Butler publicó el canal web.
Ejecución exitosa: https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3/actions/runs/46208476670
Menú del canal automático comprobado en el embed público.

## Itch.io

Usar el proyecto existente si está en borrador o crear su página si aún no existe.
Mantener el slug `neon-breaker` si se desea conservar el enlace original; el título puede ser
**Lumen: Operación Faro**. Si cambia el slug, actualizar `ITCHIO_GAME` y los enlaces.

- Tipo: HTML / jugable en navegador; gratuito, sin pagos.
- Archivo: `lumen-itchio.zip`, con el juego como `index.html` de la raíz, Phaser y licencias incluidos.
- Embed: 800 × 600; permitir pantalla completa.
- Idioma: español. Género: puzzle / arcade educativo.
- Descripción preparada en `DESCRIPCION-ITCHIO.html`.
- Capturas: usar las de esta revisión, sin las pantallas antiguas del Último Fotón.
- Declaración de asistencia de IA: indicarla conforme a las opciones de la plataforma.
- Marcar el archivo o canal `web` como HTML5 / Playable in browser y verificar su funcionamiento.
- Comprobar que la página sea accesible sin iniciar sesión antes de enviar el enlace al profesor.

No cambiar el nombre público del estudio sin que el autor indique el nombre que desea usar.

## GitHub Actions

Secrets necesarios en Settings → Secrets and variables → Actions:

| Nombre | Valor |
|---|---|
| ITCHIO_API_KEY | API key de Itch.io; introducirla directamente en GitHub, no en el código ni en el chat |
| ITCHIO_USERNAME | axel112004 |
| ITCHIO_GAME | slug real del proyecto, por ejemplo neon-breaker |

La creación de una nueva credencial debe realizarla el titular de la cuenta.
El workflow valida y empaqueta en push/PR; publica en push a main o ejecución manual.
El artifact `lumen-html5` conserva una copia aunque el despliegue falle por falta de configuración.

Comprobar en Actions que **Publicar canal web** se ejecutó correctamente. Un paquete generado
no es una publicación. Después abrir la página de Itch.io sin sesión y comprobar la nueva versión.
Referencia: https://itch.io/docs/butler/

## Pages

Conservar main / raíz como origen, si esa sigue siendo la configuración del repositorio.
Tras subir la revisión, comprobar estos dos destinos:

- Landing: https://2026b-sof-jueg-gr3.github.io/manotoa-axel-jueg-gr3/
- Juego: https://2026b-sof-jueg-gr3.github.io/manotoa-axel-jueg-gr3/juego/index.html

## Mensaje para Teams (borrador; enviar después de verificar los enlaces)

Taller: El Alma, el Escaparate y la Fábrica Automática — Axel Manotoa

LUMEN: Operación Faro
Una tormenta dejó a Puerto Alba sin energía. Lumen, Chispa y Mara deben reconstruir sus rutas de luz
para recuperar servicios y encender el faro que guía a los barcos a casa.

Landing: https://2026b-sof-jueg-gr3.github.io/manotoa-axel-jueg-gr3/
Plataforma indie: https://axel112004.itch.io/neon-breaker

El aprendizaje se integra en las misiones: dirección, ángulos y rebotes. La última misión requiere
combinar las tres estrategias. Incluye personajes visibles, consecuencias de cada reparación,
créditos, privacidad y clasificación creativa académica.

Mención de honor: CI/CD con GitHub Actions y Butler comprobado; cada push a main valida, empaqueta y publica el juego.
YAML: https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3/blob/main/.github/workflows/deploy-itchio.yml
Ejecución exitosa: https://github.com/2026B-Sof-Jueg-Gr3/manotoa-axel-jueg-gr3/actions/runs/46208476670
