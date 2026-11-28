class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }
  create() {
    this.add.tileSprite(0,0,800,600,'fondo').setOrigin(0);
    ciudad(this,0,495);
    texto(this,52,35,'UNA AVENTURA DE NEÓN BREAKER',11,'#52e0d0');
    texto(this,50,68,'LUMEN',78).setFontStyle('bold');
    texto(this,54,162,'OPERACIÓN FARO',22,'#ffdd83').setFontStyle('bold');
    texto(this,54,214,'Una ciudad a oscuras. Tres rutas de energía. Un camino a casa.',21,'#d6e7eb',420);
    texto(this,54,292,'Sé Lumen, el robot reparador. Dirige a Chispa, recupera los servicios de Puerto Alba y ayuda a Mara a encender el faro.',16,'#b2cbd6',410);
    personaje(this,'lumen',610,282,2.4);
    personaje(this,'chispa',706,198,1.1);
    texto(this,54,390,'APRENDE JUGANDO',11,'#52e0d0');
    texto(this,54,415,'Dirección → Ángulo → Rebote',18);
    boton(this,194,499,'COMENZAR MISIÓN',()=>this.empezar(),280);
    texto(this,54,539,'ESPACIO para empezar · Teclado, mouse o pantalla táctil',12,'#a9c5d2');
    const sello=leerSello();
    if(sello) texto(this,746,560,'FARO RESTAURADO / '+sello.puntos+' PTS',11,'#ffdd83').setOrigin(1,0);
    this.input.keyboard.once('keydown-SPACE',()=>this.empezar());
    this.input.keyboard.once('keydown-ENTER',()=>this.empezar());
  }
  empezar() { Sonido.iniciar(); this.scene.start('Interludio',{prologo:true}); }
}
