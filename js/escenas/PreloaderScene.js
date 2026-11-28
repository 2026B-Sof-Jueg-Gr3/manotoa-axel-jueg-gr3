class PreloaderScene extends Phaser.Scene {
 constructor(){super('Preloader');}
 preload() {} // No hay archivos externos: todo se dibuja en create().
 create(){crearTexturas(this);this.scene.start('Menu');}
}
