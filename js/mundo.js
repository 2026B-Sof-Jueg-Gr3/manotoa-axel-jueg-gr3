// Arte vectorial original. El personaje acompaña físicamente al reflector.
function personaje(scene, tipo, x, y, escala = 1) {
  const g = scene.add.graphics();
  if (tipo === 'mara') {
    g.fillStyle(0x132d42); g.fillRoundedRect(-22, 7, 44, 32, 12);
    g.fillStyle(0xf3ba91); g.fillRoundedRect(-15, -24, 30, 38, 12);
    g.fillStyle(0x253b51); g.fillRoundedRect(-19, -29, 38, 16, 7); g.fillRect(-19, -20, 9, 22);
    g.fillStyle(0x102536); g.fillCircle(-5, -6, 2); g.fillCircle(7, -6, 2);
    g.lineStyle(3, 0x52e0d0); g.strokeCircle(0, -7, 23); g.lineBetween(22, -2, 15, 10);
    g.fillStyle(0x52e0d0); g.fillCircle(14, 10, 3);
  } else if (tipo === 'chispa') {
    g.fillStyle(0xffdd83, 0.15); g.fillCircle(0, 0, 32);
    g.fillStyle(0xffdd83); g.fillCircle(0, 0, 22);
    g.fillStyle(0xfff8d8); g.fillCircle(-7, -7, 7);
    g.fillStyle(0x102536); g.fillEllipse(-5, 0, 3, 6); g.fillEllipse(7, 0, 3, 6);
    g.lineStyle(2, 0x102536); g.lineBetween(-3, 9, 6, 9);
  } else {
    g.fillStyle(0x193d52); g.fillRoundedRect(-18, 9, 36, 27, 8);
    g.fillStyle(0x52e0d0); g.fillRoundedRect(-27, -29, 54, 42, 13);
    g.fillStyle(0x0a2234); g.fillRoundedRect(-20, -21, 40, 24, 8);
    g.fillStyle(0xd3fff4); g.fillRoundedRect(-13, -14, 7, 10, 3); g.fillRoundedRect(6, -14, 7, 10, 3);
    g.lineStyle(3, 0x52e0d0); g.lineBetween(0, -30, 0, -40);
    g.fillStyle(0xffdd83); g.fillCircle(0, -42, 4);
    g.fillStyle(0x86adbc); g.fillRoundedRect(-24, 28, 19, 10, 4); g.fillRoundedRect(5, 28, 19, 10, 4);
    g.fillStyle(0xffdd83); g.fillCircle(0, 22, 5);
  }
  return scene.add.container(x, y, [g]).setScale(escala);
}
function ciudad(scene, encendidos = 0, y = 458) {
  const grupo = scene.add.container(0, 0).setDepth(0);
  for (let i = 0; i < 14; i++) {
    const x = i * 60 - 10, alto = 42 + (i * 31 % 65), iluminado = i < encendidos * 4;
    grupo.add(scene.add.rectangle(x, y - alto / 2, 46, alto, iluminado ? 0x173f4f : 0x102432));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) {
      grupo.add(scene.add.rectangle(x - 13 + c * 13, y - alto + 12 + f * 19, 5, 8,
        iluminado ? 0xffdd83 : 0x1c3a48, iluminado ? 0.8 : 0.5));
    }
  }
  grupo.add(scene.add.rectangle(400, y + 9, 800, 18, 0x0a2637));
  return grupo;
}
function texto(scene, x, y, contenido, size = 16, color = '#e9f4f4', ancho) {
  return scene.add.text(x, y, contenido, {
    fontFamily: FUENTE, fontSize: size + 'px', color,
    ...(ancho ? { wordWrap: { width: ancho }, lineSpacing: 5 } : {})
  });
}
function boton(scene, x, y, label, accion, ancho = 240) {
  const fondo = scene.add.rectangle(0, 0, ancho, 43, 0x52e0d0).setStrokeStyle(1, 0x8bfff0);
  const t = texto(scene, 0, 0, label, 14, '#082a35').setOrigin(0.5).setFontStyle('bold');
  const c = scene.add.container(x, y, [fondo, t]);
  fondo.setInteractive({ useHandCursor: true }).on('pointerdown', (_p, _x, _y, e) => { e.stopPropagation(); accion(); });
  fondo.on('pointerover', () => fondo.setFillStyle(0x9bf4e8));
  fondo.on('pointerout', () => fondo.setFillStyle(0x52e0d0));
  return c;
}
