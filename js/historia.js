// Una aventura de reparación: historia y objetivos comparten el mismo conflicto.
const HISTORIA = {
  titulo: 'LUMEN', subtitulo: 'OPERACIÓN FARO',
  logline: 'Cuando una tormenta deja a Puerto Alba sin energía, un pequeño robot reparador y su chispa compañera deben reconstruir las rutas de luz para encender el faro y guiar a casa a los barcos perdidos.',
  personajes: [
    { nombre: 'Lumen', rol: 'El reparador', texto: 'Un robot de mantenimiento pequeño para las olas, enorme para rendirse. Su reflector dirige a Chispa.' },
    { nombre: 'Chispa', rol: 'La energía con carácter', texto: 'Una esfera inquieta que puede alimentar la ciudad. Rebota, protesta y siempre vuelve a intentarlo.' },
    { nombre: 'Mara', rol: 'La voz de Puerto Alba', texto: 'Operadora del faro. Conoce a quienes esperan la luz y te acompaña por radio en cada reparación.' }
  ],
  reglas: [
    'La tormenta dejó cristales que bloquean la red. Chispa los deshace al tocarlos.',
    'El centro del reflector envía a Chispa recto; los bordes la dirigen en diagonal. Es un control arcade.',
    'Una pared lateral invierte la dirección horizontal. El receptor del puerto necesita esa ruta indirecta.'
  ]
};
const SELLO_KEY = 'lumen:faro:v2';
function leerSello() { try { return JSON.parse(localStorage.getItem(SELLO_KEY) || 'null'); } catch { return null; } }
function guardarSello(datos) { try { localStorage.setItem(SELLO_KEY, JSON.stringify(datos)); } catch { /* Jugar no requiere almacenamiento. */ } }
