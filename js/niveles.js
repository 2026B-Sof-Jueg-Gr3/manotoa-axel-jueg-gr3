const TABLERO = { ANCHO: 800, ALTO: 600, PALETA_Y: 502, VEL_PALETA: 540, VIDAS: 4 };
const NIVELES = [
  { nombre: '01 / EL HOSPITAL', lugar: 'Hospital', color: 0x52e0d0, velocidad: 285,
    receptorX: 400, receptorY: 165, requierePared: false, filas: 2,
    columnas: [2, 3, 4, 5, 6, 7], cuota: 4,
    objetivo: 'Despeja 4 cristales y lleva a Chispa al receptor central.',
    leccion: 'DIRECCIÓN · Centro = recto. Bordes = diagonal.',
    radio: 'MARA: El hospital está con batería de emergencia. Abre una ruta hasta su receptor.',
    cierre: 'MARA: ¡Tenemos luz en el hospital! Ahora las familias pueden quedarse juntas.',
    aprendizaje: 'Elegiste el punto de salida para alcanzar un objetivo.' },
  { nombre: '02 / EL INVERNADERO', lugar: 'Invernadero', color: 0xb9ec7b, velocidad: 315,
    receptorX: 655, receptorY: 180, requierePared: false, filas: 3,
    columnas: [2, 3, 5, 6, 7], cuota: 5,
    objetivo: 'Despeja 5 cristales y alcanza el receptor de la derecha.',
    leccion: 'ÁNGULO · Cambia tu posición para abrir la trayectoria.',
    radio: 'MARA: Sin las bombas de riego perderemos los cultivos. El receptor está a la derecha.',
    cierre: 'CHISPA: Agua corriendo, plantas felices. ¡Hasta yo podría echar raíces!',
    aprendizaje: 'Ajustaste un ángulo y una posición para llegar a un lado.' },
  { nombre: '03 / EL PUERTO', lugar: 'Puerto', color: 0xffbd78, velocidad: 335,
    receptorX: 125, receptorY: 170, requierePared: true, filas: 3,
    columnas: [1, 3, 4, 6, 8], cuota: 5,
    objetivo: 'Despeja 5 cristales. Rebota en una pared lateral antes del receptor.',
    leccion: 'REBOTE · Pared lateral: vx cambia de signo; vy se conserva.',
    radio: 'MARA: La entrada directa está aislada. Usa la pared para alimentar el puerto.',
    cierre: 'MARA: El puerto responde. Ya podemos enviar la energía al faro.',
    aprendizaje: 'Usaste una pared para resolver una ruta indirecta.' },
  { nombre: '04 / EL FARO', lugar: 'Faro', color: 0xffdd83, velocidad: 320,
    receptorX: 400, receptorY: 170, requierePared: false, filas: 0, columnas: [], cuota: 0,
    objetivo: 'Enciende 3 relés: centro, derecha y una ruta por pared.',
    leccion: 'MISIÓN FINAL · Combina dirección, ángulo y rebote.',
    radio: 'MARA: Veo los barcos entre la niebla. Nos faltan tres relés. Tú sabes cómo.',
    cierre: 'MARA: ¡El faro está encendido! Los barcos ya tienen un camino a casa.',
    aprendizaje: 'Combinaste las tres estrategias para reparar el faro.' }
];
// La guía y el lanzamiento usan exactamente este mismo vector.
function vectorDeLanzamiento(grados, rapidez) {
  const a = grados * Math.PI / 180;
  return { x: Math.sin(a) * rapidez, y: -Math.cos(a) * rapidez };
}
function anguloDeImpacto(xBola, xPaleta, ancho) {
  return Math.max(-1, Math.min(1, (xBola - xPaleta) / (ancho / 2))) * 60;
}
