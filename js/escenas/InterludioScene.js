// Una transmisión breve presenta el problema y las consecuencias de repararlo.
class InterludioScene extends Phaser.Scene {
  constructor() { super('Interludio'); }
  init(data={}) { this.datos=data; }
  create() {
    const prologo=this.datos.prologo;
    const n=this.datos.nivel || 0;
    const siguiente=prologo?0:n+1;
    this.add.tileSprite(0,0,800,600,'fondo').setOrigin(0);
    ciudad(this,prologo?0:siguiente,540);
    personaje(this,'mara',114,185,2.1);
    texto(this,226,66,prologo?'TRANSMISIÓN / PUERTO ALBA':'REPARACIÓN CONFIRMADA',12,'#52e0d0');
    texto(this,226,104,prologo?'¿Lumen? ¿Me recibes?':NIVELES[n].lugar+' vuelve a vivir.',29,'#f1f7f6',520).setFontStyle('bold');
    texto(this,226,185,prologo
      ?'La tormenta rompió la red de energía. El hospital está a oscuras, las bombas de riego se detuvieron y los barcos no encuentran la costa.'
      :NIVELES[n].cierre,18,'#c0d7df',510);
    texto(this,226,304,prologo
      ?'Tú tienes el reflector. Chispa tiene la energía. Yo te guiaré por radio. Primero, el hospital.'
      :NIVELES[n].aprendizaje,16,'#ffdd83',510);
    texto(this,226,393,'SIGUIENTE / '+NIVELES[siguiente].nombre,12,'#52e0d0');
    texto(this,226,418,NIVELES[siguiente].objetivo,16,'#dbe9eb',500);
    const ir=()=>this.scene.start('Juego',{...this.datos,nivel:siguiente});
    boton(this,400,520,prologo?'VAMOS, CHISPA':'CONTINUAR',ir,300);
    texto(this,400,558,'ESPACIO / ENTER',11,'#b0c9d4').setOrigin(0.5);
    this.input.keyboard.once('keydown-SPACE',ir);
    this.input.keyboard.once('keydown-ENTER',ir);
  }
}
