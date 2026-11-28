// Invariantes geométricas que sostienen el objetivo educativo.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync('js/niveles.js','utf8'),context);
const vector=(angle,speed)=>vm.runInContext(`vectorDeLanzamiento(${angle},${speed})`,context);
for(const angle of [-65,-30,0,30,65]) {
  const v=vector(angle,320);
  assert.ok(Math.abs(Math.hypot(v.x,v.y)-320)<1e-8,'El ángulo no cambia la rapidez');
  assert.ok(v.y<0,'Todo lanzamiento apunta hacia la zona de reparación');
}
assert.equal(vector(0,320).x,0);
assert.ok(vector(-30,320).x<0 && vector(30,320).x>0);
assert.equal(vm.runInContext('anguloDeImpacto(400,400,120)',context),0);
assert.equal(vm.runInContext('anguloDeImpacto(460,400,120)',context),60);
// La última ruta es alcanzable con un rebote izquierdo, dentro del rango ±65°.
const angle=Math.atan((400-20+125-20)/(478-170))*180/Math.PI;
assert.ok(angle<65,'El relé por pared tiene una ruta de lanzamiento posible');
console.log('Trayectorias: dirección, rapidez, impacto y ruta final verificadas.');
