import * as THREE from 'three';
(()=>{
const hero=document.querySelector('.hero'),host=document.querySelector('.hero3d');if(!host)return;
try{
const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setClearColor(0x000000,0);host.appendChild(r.domElement);
const cam=new THREE.PerspectiveCamera(40,1,.1,60);cam.position.set(0,1.2,8);cam.lookAt(0,0,0);
const scene=new THREE.Scene(),small=innerWidth<700,C=small?48:100,R=small?36:46,S=.25;
const pos=new Float32Array(C*R*3);let k=0;
for(let j=0;j<R;j++)for(let i=0;i<C;i++){pos[k++]=(i-C/2)*S;pos[k++]=(j-R/2)*S;pos[k++]=0}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const u={uM:{value:new THREE.Vector2(99,99)},uR:{value:new THREE.Vector3(0,0,-99)},uT:{value:0},uPx:{value:r.getPixelRatio()}};
const mat=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
vertexShader:`uniform vec2 uM;uniform vec3 uR;uniform float uT,uPx;varying float vA;
void main(){vec3 p=position;float d=distance(p.xy,uM);float h=exp(-d*d*.8)*1.25;
float t=uT-uR.z,rr=distance(p.xy,uR.xy),w=0.;
if(t>0.&&t<3.){float f=rr-t*4.;w=sin(f*3.)*exp(-f*f*.5)*exp(-t*1.2)*.9;}
p.z=h+w+sin(p.x*.6+uT*.4)*.07+cos(p.y*.7+uT*.35)*.07;
vA=(.3+clamp(h*.8+abs(w),0.,1.)*.7)*(1.-smoothstep(4.2,6.4,length(vec2(p.x*.42,p.y))));
vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(1.8+h*3.+abs(w)*3.)*(7./-mv.z);gl_Position=projectionMatrix*mv;}`,
fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(1.,1.,1.,vA*smoothstep(.5,.15,d));}`});
const pts=new THREE.Points(g,mat);pts.rotation.x=-1.0;pts.position.y=-1.2;pts.frustumCulled=false;scene.add(pts);
function size(){const w=host.clientWidth,h=host.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
size();addEventListener('resize',size);
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),hit=new THREE.Vector3(),pl=new THREE.Plane(),nrm=new THREE.Vector3();
let tx=99,ty=99,run=true,going=false;
function locate(e){const b=host.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1);
 pts.updateMatrixWorld();nrm.set(0,0,1).applyQuaternion(pts.quaternion);pl.setFromNormalAndCoplanarPoint(nrm,pts.position);
 ray.setFromCamera(ndc,cam);if(!ray.ray.intersectPlane(pl,hit))return null;return pts.worldToLocal(hit.clone())}
addEventListener('pointermove',e=>{const p=locate(e);if(p){tx=p.x;ty=p.y}});
addEventListener('pointerdown',e=>{if(calm||e.target.closest('a,button'))return;const p=locate(e);if(p)u.uR.value.set(p.x,p.y,u.uT.value)});
document.documentElement.addEventListener('pointerleave',()=>{tx=99;ty=99});
new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run&&!going)loop()}).observe(hero);
function loop(){if(!run){going=false;return}going=true;requestAnimationFrame(loop);
 if(!calm)u.uT.value=performance.now()/1000;
 const m=u.uM.value;m.x+=(tx-m.x)*.12;m.y+=(ty-m.y)*.12;r.render(scene,cam)}
loop();
}catch(e){console.warn('3D hero unavailable',e)}
})();
