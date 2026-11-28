class FinScene extends Phaser.Scene {
  constructor() { super('Fin'); }
  init(data={}) { this.datos=data; }
  create() {
    const d=this.datos, victoria=d.tipo==='victoria';
    this.add.tileSprite(0,0,800,600,'fondo').setOrigin(0).setDepth(-2);
    ciudad(this,victoria?4:d.nivel,510);
    if(victoria) {
      guardarSello({puntos:d.puntos,tiempo:d.tiempo}); guardarRecord(d.puntos);
      const g=this.add.graphics().setDepth(-0.5).setAlpha(0.32);
      g.fillStyle(0xffdd83,0.12); g.fillTriangle(660,132,0,40,0,270);
      g.fillStyle(0xc3dedf); g.fillTriangle(630,400,690,400,660,145);
      g.fillStyle(0xffdd83); g.fillRect(642,130,36,25);
    }
    texto(this,50,40,victoria?'MISIÓN CUMPLIDA':'REPARACIÓN EN PAUSA',12,'#52e0d0');
    texto(this,50,77,victoria?'Hay un camino a casa.':'Chispa necesita recargarse.',34,'#f2f7f6',680).setFontStyle('bold');
    personaje(this,'lumen',108,252,1.5);
    personaje(this,'chispa',171,189,0.7);
    texto(this,226,174,victoria
      ?'MARA: Veo sus luces acercándose. El hospital funciona, los cultivos tienen agua y los barcos regresan. Lo hiciste, Lumen.'
      :'MARA: Conservamos las reparaciones anteriores. Recarga tu batería y vuelve a intentar esta misión. Puedes recuperar a Chispa con R antes de que caiga.',17,'#c2d9df',505);
    texto(this,226,295,victoria?'TU BITÁCORA DE REPARACIÓN':'TU PROGRESO SE CONSERVA',12,'#ffdd83');
    const informes=d.informes || [];
    informes.forEach((a,i)=>texto(this,226,325+i*28,'✓ '+a.lugar+' / '+({Hospital:'Dirección hacia un objetivo.',Invernadero:'Ángulo para una ruta diagonal.',Puerto:'Cambio de dirección en una pared.',Faro:'Las tres rutas combinadas.'}[a.lugar]),12,'#c2d9df',520));
    if(!informes.length) texto(this,226,328,'Primera tarea: despeja el circuito del hospital.',14,'#b2cbd6');
    texto(this,50,452,`${d.puntos || 0} PUNTOS   /   ${formatearTiempo(d.tiempo || 0)}   /   ${d.intentos || 0} LANZAMIENTOS`,12,'#ffdd83');
    const accion=()=>this.scene.start(victoria?'Menu':'Juego',d);
    boton(this,245,528,victoria?'VOLVER AL INICIO':'REINTENTAR MISIÓN',accion,300);
    if(!victoria) boton(this,590,528,'MENÚ',()=>this.scene.start('Menu'),220);
    texto(this,400,572,'ESPACIO / ENTER',11,'#b0c9d4').setOrigin(0.5);
    this.input.keyboard.once('keydown-SPACE',accion);
    this.input.keyboard.once('keydown-ENTER',accion);
  }
}
