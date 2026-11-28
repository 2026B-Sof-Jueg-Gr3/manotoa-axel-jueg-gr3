// Recursos procedurales originales: el juego no descarga imágenes ni sonidos.
function crearTexturas(scene) {
 const g=scene.make.graphics({x:0,y:0,add:false});
 g.fillStyle(0xffdd83); g.fillCircle(10,10,10);
 g.fillStyle(0x0b2635); g.fillCircle(7,9,1.5); g.fillCircle(13,9,1.5);
 g.lineStyle(1,0x0b2635); g.lineBetween(8,14,12,14);
 g.generateTexture('bola',20,20);g.clear();
 g.fillStyle(0x20495a);g.fillRoundedRect(0,0,120,16,7);
 g.fillStyle(0x52e0d0);g.fillRoundedRect(3,0,114,8,4);
 g.fillStyle(0xd0fff4);g.fillRect(48,1,24,3);
 g.generateTexture('paleta',120,16);g.clear();
 g.fillStyle(0xc2d4e0);g.fillRoundedRect(0,0,60,22,4);
 g.lineStyle(2,0xffffff);g.lineBetween(6,5,25,5);g.lineBetween(30,5,48,5);
 g.fillStyle(0x46596a);g.fillTriangle(25,0,35,22,28,14);
 g.generateTexture('ladrillo',60,22);g.clear();
 g.fillStyle(0xffffff,0.14);g.fillCircle(27,27,26);
 g.lineStyle(4,0xffffff);g.strokeCircle(27,27,20);
 g.fillStyle(0xffffff);g.fillTriangle(25,12,19,28,27,28);g.fillTriangle(27,25,35,25,25,42);
 g.generateTexture('receptor',54,54);g.clear();
 g.fillStyle(0x091c2c);g.fillRect(0,0,128,128);
 for(let i=0;i<14;i++){g.fillStyle(0x6a9aaa,0.25);g.fillCircle((i*47)%128,(i*29)%128,1);}
 g.generateTexture('fondo',128,128);g.destroy();
}
