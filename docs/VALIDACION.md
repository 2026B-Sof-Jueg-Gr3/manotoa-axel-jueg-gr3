# Validación del rediseño

Revisión local en Chrome con Playwright: sin excepciones JavaScript en el recorrido probado.
Se verificaron menú, prólogo, lanzamiento, rebote de paleta, colisiones con cristales, receptor bloqueado,
pausa, recuperación gratuita, reintento conservando informes y activación de los tres relés del faro.
La prueba reposiciona la esfera para provocar colisiones deterministas; no es una partida humana completa
ni demuestra eficacia pedagógica. La landing se comprobó en escritorio y a 390 px sin desbordamiento horizontal.
Se revisaron visualmente menú, tablero, final y landing. Se corrigió la superposición de la etiqueta
del receptor con la lección y se atenuó el faro del final para mantener legibilidad.

Comprobación reproducible de geometría: `node scripts/check-trajectory.cjs`.
Paquete: `python scripts/package_game.py --zip lumen-itchio.zip`.
La publicación y la ejecución remota deben comprobarse por separado.
