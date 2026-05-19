import './style.css'
import * as THREE from 'three';
import vertexShader from './shaders/vertex.glsl';
import fragmentShader from './shaders/fragment.glsl';




const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer(
  {
    canvas: document.querySelector('#bg'),
    antialias: true
  }
);




renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(26);
renderer.render(scene, camera);



const geometry = new THREE.PlaneGeometry(70,40);

const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms:{
    resolution: {value: new THREE.Vector2(70,40)},
    fractalView: {value: new THREE.Vector2(-0.5, 0.0)},
    zoom: {value: 0.5},
    time: {value: 0.0},
    startingZ: {value: new THREE.Vector2(0.0, 0.0)}
  }
});

const screen = new THREE.Mesh(geometry, material);

scene.add(screen);





document.body.onkeydown = keydown;
document.body.onkeyup = keyup;
document.body.onmousedown = mousedown;
document.body.onmouseup = mouseup;
document.body.onmousemove = mousemove;
const keys = new Map();
let isMouseDown = false;


function keydown(event){
  keys.set(event.key, true);
}

function keyup(event){
  keys.set(event.key, false);
}

function mousedown(event){
  isMouseDown = true;
}

function mouseup(event){
  isMouseDown = false;
}

function mousemove(event){
  /*if(isMouseDown){
    const x = event.clientX / window.innerWidth;
    const y = 1 - event.clientY / window.innerHeight;
    material.uniforms.startingZ.value.x = x;
    material.uniforms.startingZ.value.y = y;
  }*/
}


function animate(){
  requestAnimationFrame(animate);

  //GAME LOOP

  if(keys.get("w")){material.uniforms.fractalView.value.y += 0.01 / material.uniforms.zoom.value;}
  if(keys.get("s")){material.uniforms.fractalView.value.y -= 0.01 / material.uniforms.zoom.value;}
  if(keys.get("a")){material.uniforms.fractalView.value.x -= 0.01 / material.uniforms.zoom.value;}
  if(keys.get("d")){material.uniforms.fractalView.value.x += 0.01 / material.uniforms.zoom.value;}
  if(keys.get("z")){material.uniforms.zoom.value /= 1.02;}
  if(keys.get(" ")){material.uniforms.zoom.value *= 1.02;}

  if(keys.get("ArrowUp")){material.uniforms.startingZ.value.y += 0.01 / material.uniforms.zoom.value;}
  if(keys.get("ArrowDown")){material.uniforms.startingZ.value.y -= 0.01 / material.uniforms.zoom.value;}
  if(keys.get("ArrowRight")){material.uniforms.startingZ.value.x += 0.01 / material.uniforms.zoom.value;}
  if(keys.get("ArrowLeft")){material.uniforms.startingZ.value.x -= 0.01 / material.uniforms.zoom.value;}

  material.uniforms.time.value += 0.001;
  if(material.uniforms.time.value > 1.0){
    material.uniforms.time.value = 0.0;
  }



  renderer.render(scene, camera);
}

animate();