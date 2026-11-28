// Cada misión se completa alimentando un receptor, no vaciando un tablero.
class JuegoScene extends Phaser.Scene {
  constructor() { super('Juego'); }
  init(data = {}) { this.datos = data; }
  create() {
    const d = this.datos;
    this.nivel = d.nivel || 0; this.cfg = NIVELES[this.nivel];
    this.puntos = d.puntos || 0; this.rotos = d.rotos || 0;
    this.tiempo = d.tiempo || 0; this.informes = d.informes || [];
    this.vidas = TABLERO.VIDAS; this.limpios = 0; this.reles = 0;
    this.angulo = 0; this.bolaPegada = true; this.pausado = false;
    this.transicion = false; this.intentos = d.intentos || 0; this.rebotes = 0;
    this.physics.resume();
    this.physics.world.setBounds(10, 137, 780, 415, true, true, true, false);
    this.add.tileSprite(0, 0, 800, 600, 'fondo').setOrigin(0);
    ciudad(this, this.nivel);
    const g = this.add.graphics().setDepth(1);
    g.lineStyle(1, 0x244859, 0.5);
    for (let x=40;x<800;x+=40) g.lineBetween(x,140,x,490);
    for (let y=150;y<500;y+=40) g.lineBetween(10,y,790,y);
    g.lineStyle(2,0x365467); g.strokeRect(10,137,780,415);
    this.ladrillos = this.physics.add.staticGroup();
    for (let f=0;f<this.cfg.filas;f++) for (const c of this.cfg.columnas) {
      const b = this.ladrillos.create(76+c*72, 253+f*34, 'ladrillo');
      b.setTint(this.cfg.color).setDepth(4); b.vida = this.nivel === 2 && f === 0 ? 2 : 1;
    }
    this.paleta = this.physics.add.image(400,TABLERO.PALETA_Y,'paleta').setImmovable(true).setDepth(8);
    this.paleta.body.setAllowGravity(false);
    this.robot = personaje(this,'lumen',400,532,0.5).setDepth(9);
    this.bola = this.physics.add.image(400,480,'bola').setCircle(10).setBounce(1).setCollideWorldBounds(true).setDepth(10);
    this.bola.body.onWorldBounds = true;
    this.porPared = false;
    const pared = (body, _arriba, _abajo, izquierda, derecha) => {
      if (body === this.bola.body && (izquierda || derecha)) { this.porPared = true; this.rebotes++; this.actualizarHud(); }
    };
    const mundoFisico=this.physics.world;
    mundoFisico.on('worldbounds',pared);
    this.events.once('shutdown',()=> mundoFisico.off('worldbounds',pared));
    this.physics.add.collider(this.bola,this.ladrillos,this.golpeLadrillo,null,this);
    this.physics.add.collider(this.bola,this.paleta,this.golpePaleta,
      (bola)=> bola.body.velocity.y > 0 && bola.y < this.paleta.y,this);
    this.receptor = this.physics.add.staticImage(this.cfg.receptorX,this.cfg.receptorY,'receptor').setDepth(5);
    this.physics.add.overlap(this.bola,this.receptor,this.cargarReceptor,null,this);
    this.etiquetaReceptor = texto(this,this.receptor.x,this.receptor.y+30,'',11).setOrigin(0.5).setDepth(6);
    this.guia = this.add.graphics().setDepth(3);
    this.crearHud(); this.crearControles(); this.actualizarHud();
    this.decir(this.cfg.radio);
  }
  crearHud() {
    this.add.rectangle(400,62,800,124,0x081c2b).setDepth(20);
    texto(this,24,14,'LUMEN / OPERACIÓN FARO',11,'#52e0d0').setDepth(21);
    texto(this,24,35,this.cfg.nombre,23).setFontStyle('bold').setDepth(21);
    this.txtVidas = texto(this,776,18,'',12,'#ffdd83').setOrigin(1,0).setDepth(21);
    this.txtProgreso = texto(this,776,39,'',12,'#b6d2df').setOrigin(1,0).setDepth(21);
    personaje(this,'mara',39,95,0.48).setDepth(22);
    this.txtRadio = texto(this,76,76,'',13,'#c2d9df',690).setDepth(22);
    this.txtObjetivo = texto(this,400,127,this.cfg.objetivo,12,'#b8d3dd').setOrigin(0.5).setDepth(22);
    this.add.rectangle(400,577,800,46,0x081c2b).setDepth(20);
    this.txtAngulo = texto(this,20,562,'',12,'#ffdd83').setDepth(21);
    texto(this,20,581,'← → mover  /  ↑ ↓ ángulo  /  ESPACIO lanzar  /  R recuperar',11,'#afc8d5').setDepth(21);
    this.btnLanzar=boton(this,690,578,'LANZAR',()=>this.bolaPegada?this.lanzar():this.recuperar(),160).setDepth(22);
    this.txtLeccion = texto(this,400,217,this.cfg.leccion,12,'#b9d8e2').setOrigin(0.5).setDepth(6);
    // Controles táctiles y teclado comparten las mismas acciones.
    boton(this,37,530,'−',()=>this.angulo=Math.max(-65,this.angulo-10),42).setDepth(22);
    boton(this,90,530,'+',()=>this.angulo=Math.min(65,this.angulo+10),42).setDepth(22);
    boton(this,714,530,'II',()=>this.togglePausa(),42).setDepth(22);
    boton(this,766,530,'M',()=>{Sonido.activo=!Sonido.activo;},42).setDepth(22);
    const velo=this.add.rectangle(400,300,800,600,0x031321,0.94);
    const titulo=texto(this,400,235,'TOMA AIRE',36).setOrigin(0.5);
    const detalle=texto(this,400,290,'La ciudad puede esperar. Tu siguiente movimiento importa.',15,'#b3cfd8').setOrigin(0.5);
    const volver=boton(this,400,355,'CONTINUAR',()=>this.togglePausa());
    const menu=boton(this,400,412,'VOLVER AL MENÚ',()=>this.scene.start('Menu'));
    this.overlayPausa=this.add.container(0,0,[velo,titulo,detalle,volver,menu]).setDepth(90).setVisible(false);
  }
  crearControles() {
    this.cursors=this.input.keyboard.createCursorKeys();
    this.teclas=this.input.keyboard.addKeys('A,D');
    this.input.keyboard.on('keydown-SPACE',()=>this.lanzar());
    this.input.keyboard.on('keydown-R',()=>this.recuperar());
    this.input.keyboard.on('keydown-P',()=>this.togglePausa());
    this.input.keyboard.on('keydown-ESC',()=>this.togglePausa());
    this.input.keyboard.on('keydown-M',()=>{Sonido.activo=!Sonido.activo;});
    this.input.on('pointermove',(p)=> {
      if (this.pausado || this.transicion || p.y<200 || p.y>520) return;
      this.paleta.x=Phaser.Math.Clamp(p.x,66,734);
    });
    this.input.on('pointerdown',(p)=>{ if(p.y>200 && p.y<500) this.lanzar(); });
    this.events.once('shutdown',()=>this.input.keyboard.removeAllListeners());
  }
  decir(mensaje) { this.txtRadio.setText(mensaje); }
  lanzar() {
    if(!this.bolaPegada || this.pausado || this.transicion) return;
    Sonido.iniciar(); this.bolaPegada=false; this.porPared=false;
    this.intentos++;
    const v=vectorDeLanzamiento(this.angulo,this.cfg.velocidad);
    this.bola.body.setVelocity(v.x,v.y);
    Sonido.tono(700,0.08,'triangle'); this.actualizarHud();
  }
  recuperar() {
    if(this.pausado || this.transicion || this.bolaPegada) return;
    this.bolaPegada=true; this.porPared=false;
    this.bola.body.reset(this.paleta.x,478); this.bola.body.setVelocity(0);
    this.decir('CHISPA: ¡Otra ruta! Cambia el ángulo o muévete antes de lanzar. Recuperarme no cuesta batería.');
    this.actualizarHud();
  }
  golpePaleta(bola,paleta) {
    if(this.transicion || this.pausado) return;
    const a=anguloDeImpacto(bola.x,paleta.x,paleta.displayWidth);
    const v=vectorDeLanzamiento(a,this.cfg.velocidad);
    bola.body.reset(bola.x,paleta.y-19); bola.body.setVelocity(v.x,v.y);
    this.porPared=false;
    this.decir(`LUMEN: Salida ${Math.round(a)}° desde la vertical. ${Math.abs(a)<12?'Centro: ruta recta.':'Borde: ruta diagonal.'}`);
    Sonido.tono(400,0.05,'triangle');
  }
  golpeLadrillo(bola,b) {
    if(this.transicion || !b.active) return;
    if(b.ultimoGolpe && this.time.now-b.ultimoGolpe<100) return;
    b.ultimoGolpe=this.time.now; b.vida--;
    if(b.vida>0) { b.setAlpha(0.45); return; }
    const {x,y}=b; b.destroy(); this.limpios++; this.rotos++; this.puntos+=25;
    for(let i=0;i<5;i++) {
      const p=this.add.circle(x,y,3,this.cfg.color).setDepth(8);
      this.tweens.add({targets:p,x:x+Phaser.Math.Between(-25,25),y:y+Phaser.Math.Between(-20,20),alpha:0,duration:350,onComplete:()=>p.destroy()});
    }
    if(this.limpios===this.cfg.cuota) this.decir('MARA: ¡Circuito desbloqueado! Lleva a Chispa al anillo. Los demás cristales son opcionales.');
    Sonido.tono(580+this.limpios*20,0.06,'sine'); this.actualizarHud();
  }
  requierePared() { return this.cfg.requierePared || (this.nivel===3 && this.reles===2); }
  cargarReceptor() {
    if(this.transicion || this.pausado || this.bolaPegada) return;
    if(this.limpios<this.cfg.cuota) {
      this.decir(`MARA: Primero despeja ${this.cfg.cuota-this.limpios} cristales más para desbloquear el circuito.`); return;
    }
    if(this.requierePared() && !this.porPared) {
      this.decir('MARA: Esa entrada está aislada. Toca una pared lateral y luego el receptor; R te permite probar otra ruta.'); return;
    }
    this.puntos+=200; this.reles++; Sonido.arpegio([523,659,784]);
    if(this.nivel===3 && this.reles<3) {
      const x=this.reles===1?650:125;
      this.receptor.setPosition(x,170).refreshBody(); this.etiquetaReceptor.setX(x);
      this.recuperar();
      this.decir(this.reles===1?'MARA: Relé 1 listo. Ahora dirige la energía a la derecha.':'MARA: Último relé. Traza una ruta con rebote lateral para encender el faro.');
      this.actualizarHud(); return;
    }
    this.completarMision();
  }
  datosPartida() {
    return {nivel:this.nivel,puntos:this.puntos,rotos:this.rotos,tiempo:this.tiempo,intentos:this.intentos,informes:this.informes};
  }
  completarMision() {
    if(this.transicion) return;
    this.transicion=true; this.physics.pause(); this.guia.clear();
    this.informes=[...this.informes,{lugar:this.cfg.lugar,aprendizaje:this.cfg.aprendizaje,rebotes:this.rebotes}];
    this.decir(this.cfg.cierre);
    this.time.delayedCall(1100,()=> this.scene.start(this.nivel===3?'Fin':'Interludio',{
      ...this.datosPartida(),tipo:'victoria',prologo:false
    }));
  }
  perderVida() {
    this.vidas--; this.bolaPegada=true; this.porPared=false;
    this.bola.body.reset(this.paleta.x,478); this.bola.body.setVelocity(0);
    Sonido.tono(190,0.15,'triangle');
    if(this.vidas<=0) { this.transicion=true; this.physics.pause(); this.scene.start('Fin',{...this.datosPartida(),tipo:'derrota'}); return; }
    this.decir('CHISPA: Me fui de largo. Prueba la guía de puntos; R me recupera antes de caer.');
    this.actualizarHud();
  }
  actualizarHud() {
    this.txtVidas.setText(`BATERÍA ${this.vidas}/${TABLERO.VIDAS}  ·  ${this.puntos} PTS`);
    this.txtProgreso.setText(this.nivel===3?`RELÉS ${this.reles}/3`:`CRISTALES ${Math.min(this.limpios,this.cfg.cuota)}/${this.cfg.cuota}  ·  CIUDAD ${this.nivel}/3`);
    const abierto=this.limpios>=this.cfg.cuota;
    this.receptor.setTint(abierto?this.cfg.color:0x667b88).setAlpha(abierto?1:0.5);
    this.etiquetaReceptor.setText(!abierto?'CIRCUITO BLOQUEADO':this.requierePared()?'RUTA POR PARED':'RECEPTOR ACTIVO');
    this.btnLanzar.list[1].setText(this.bolaPegada?'LANZAR':'RECUPERAR');
  }
  dibujarGuia() {
    this.guia.clear(); if(!this.bolaPegada) return;
    const v=vectorDeLanzamiento(this.angulo,4);
    let x=this.bola.x,y=this.bola.y,dx=v.x,dy=v.y;
    this.guia.fillStyle(0xffdd83,0.7);
    for(let i=0;i<230;i++) {
      x+=dx; y+=dy;
      if(x<20 || x>780) { dx=-dx; x=Phaser.Math.Clamp(x,20,780); }
      if(y<147) break;
      if(i%4===0) this.guia.fillCircle(x,y,2);
      if(this.ladrillos.getChildren().some(b=>b.active && Math.abs(b.x-x)<37 && Math.abs(b.y-y)<20)) break;
      if(Phaser.Math.Distance.Between(x,y,this.receptor.x,this.receptor.y)<27) break;
    }
  }
  togglePausa() {
    if(this.transicion) return;
    this.pausado=!this.pausado; this.overlayPausa.setVisible(this.pausado);
    this.pausado?this.physics.pause():this.physics.resume();
  }
  update(_time,delta) {
    if(this.pausado || this.transicion) return;
    this.tiempo+=delta/1000;
    const izq=this.cursors.left.isDown || this.teclas.A.isDown;
    const der=this.cursors.right.isDown || this.teclas.D.isDown;
    this.paleta.x=Phaser.Math.Clamp(this.paleta.x+(Number(der)-Number(izq))*TABLERO.VEL_PALETA*delta/1000,66,734);
    this.paleta.body.reset(this.paleta.x,TABLERO.PALETA_Y);
    this.robot.x=this.paleta.x;
    if(this.bolaPegada) {
      this.angulo=Phaser.Math.Clamp(this.angulo+(Number(this.cursors.up.isDown)-Number(this.cursors.down.isDown))*45*delta/1000,-65,65);
      this.bola.body.reset(this.paleta.x,478); this.bola.body.setVelocity(0);
    } else if(this.bola.y>552 || this.bola.x<-30 || this.bola.x>830) this.perderVida();
    this.txtAngulo.setText(`${this.bolaPegada?'PLANIFICA':'EN VUELO'}  /  ${Math.round(this.angulo)}° desde la vertical`);
    this.dibujarGuia();
  }
}
