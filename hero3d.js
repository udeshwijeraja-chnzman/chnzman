import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
(async()=>{
const hero=document.querySelector('.hero'),host=document.querySelector('.hero3d');if(!host)return;
try{
const r=new THREE.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setClearColor(0x000000);host.appendChild(r.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,50);cam.position.z=7;
scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1,.34,220,36,2,3),new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:1,roughness:.04,thickness:2.4,ior:1.45,clearcoat:1,envMapIntensity:1.3}));scene.add(knot);
const cv=document.createElement('canvas'),tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
const plane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex}));plane.position.z=-1.6;scene.add(plane);
try{await document.fonts.load('400 100px "Architype Bill"')}catch(e){}
const FF='"Architype Bill","Jost",sans-serif';
function size(){const w=host.clientWidth,h=host.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();
 const d=cam.position.z-plane.position.z,vh=2*Math.tan(cam.fov*Math.PI/360)*d;plane.scale.set(vh*cam.aspect,vh,1);
 cv.width=w*2;cv.height=h*2;const g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);
 g.font='100px '+FF;const fs=Math.min(cv.width*.9/(g.measureText('productions').width/100),cv.height*.3,cv.width*.2);
 g.font=fs+'px '+FF;g.textAlign='center';g.textBaseline='middle';const y=cv.height*.46;
 g.fillStyle='#fff';g.fillText('chnzman',cv.width/2,y-fs*.5);
 g.strokeStyle='#fff';g.lineWidth=Math.max(2,fs*.012);g.strokeText('productions',cv.width/2,y+fs*.55);
 tex.needsUpdate=true;knot.scale.setScalar(w<700?.85:1.2)}
size();addEventListener('resize',size);
let mx=0,my=0,run=true;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run&&!going)loop()}).observe(hero);
let going=false;function loop(){if(!run){going=false;return}going=true;requestAnimationFrame(loop);const p=Math.min(1,scrollY/innerHeight);
 knot.rotation.x+=still?0:.004;knot.rotation.y+=still?0:.007;
 knot.position.x+=(mx*2.2-knot.position.x)*.06;knot.position.y+=((-my*1.2)+p*2.5-knot.position.y)*.06;
 r.render(scene,cam)}
loop();hero.classList.add('gl');
}catch(e){console.warn('3D hero unavailable',e)}
})();
