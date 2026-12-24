import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {GammaCorrectionShader} from 'three/examples/jsm/shaders/GammaCorrectionShader.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import {CONFIG as C,STOPS_X,STOPS_Y,STOPS_S} from './config';
import * as S from './shaders';
import {fallbackMap,fallbackClouds} from './fallback';
const BASE='https://api.getlayers.ai/storage/v1/object/public/public/assets/ascend-d9857ad1f2/';
const SHOW_PLANET=false; // hero uses the video; true restores the 3D Earth
const BLOOM=2,ENTIRE=3,R=C.planetRadius;
const vec=h=>{const n=parseInt(h.slice(1),16);return new THREE.Vector3((n>>16)/255,(n>>8&255)/255,(n&255)/255)};
const sample=(s,p)=>{for(let i=1;i<s.length;i++){const[a,x]=s[i-1],[b,y]=s[i];if(p<=b){let t=(p-a)/(b-a);t=t*t*(3-2*t);return x+(y-x)*t}}return s.at(-1)[1]};
const U=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]));

export function createScene(canvas){
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<720;
 const renderer=new THREE.WebGL1Renderer({canvas,antialias:!small});
 const dpr=Math.min(devicePixelRatio,small?1.5:2);
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.VSMShadowMap;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0);
 const camera=new THREE.PerspectiveCamera(40,1,.1,200);camera.position.z=8;scene.add(camera);
 for(const l of[new THREE.AmbientLight(0xffffff,1.8),new THREE.DirectionalLight(0xffffff,.8)]){l.position.set(0,10,2);l.layers.set(ENTIRE);scene.add(l)}
 const res=new THREE.Vector2(),time={value:0},cloudTime={value:0},starTime={value:0},markTime={value:0};
 const world=new THREE.Group(),planet=new THREE.Group(),clouds=new THREE.Group();
 planet.rotation.z=clouds.rotation.z=C.tilt;clouds.visible=false;world.add(planet,clouds);scene.add(world);
 const on=o=>{o.layers.set(ENTIRE);return o};
 const mat=(v,f,uniforms,extra)=>new THREE.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,...extra});
 const glow=on(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat(S.quadV,S.glowF,U({uGlow:vec(C.glowColor),uIntensity:C.glowIntensity}),{side:THREE.DoubleSide})));
 glow.scale.setScalar(R*2.3);glow.visible=SHOW_PLANET;world.add(glow);
 const points=(n,fill,attrs,material)=>{const g=new THREE.BufferGeometry(),pos=[],extra=attrs.map(()=>[]);for(let i=0;i<n;i++)fill(pos,extra);g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));attrs.forEach((a,i)=>g.setAttribute(a,new THREE.Float32BufferAttribute(extra[i],1)));const p=on(new THREE.Points(g,material));p.frustumCulled=false;return p};
 const rnd=()=>Math.random();
 const motes=points(small?160:C.atmoCount,(p,[size,seed])=>{p.push(rnd()*2-1,rnd()*2-1,rnd()*2-1);size.push(C.atmoSize*(.4+rnd()));seed.push(rnd()*6.28)},['size','seed'],mat(S.atmoV,S.atmoF,{uTime:{value:0},uRes:{value:res},uColor:{value:vec(C.atmoColor)}},{depthTest:false}));
 const stars=points(small?700:C.starCount,(p,[seed,br])=>{const v=new THREE.Vector3().randomDirection().multiplyScalar(90);p.push(v.x,v.y,v.z);seed.push(rnd()*6.28);br.push(.35+rnd()*.65)},['seed','bright'],mat(S.starV,S.starF,{uTime:starTime,uRes:{value:res},...U({uSize:C.starSize,uFlicker:C.starFlicker,uColor:vec(C.starColor)})}));
 scene.add(motes,stars);

 const composer=(passes,toScreen)=>{const c=new EffectComposer(renderer);c.renderToScreen=toScreen;c.addPass(new RenderPass(scene,camera));passes.forEach(p=>c.addPass(p));return c};
 const bloom=composer([new UnrealBloomPass(new THREE.Vector2(1,1),.5,.6,0),new ShaderPass(GammaCorrectionShader)],false);
 const fp=new ShaderPass({vertexShader:S.finalV,fragmentShader:S.finalF,uniforms:{tDiffuse:{value:null},bloomTexture:{value:null},torusTexture:{value:null},haloTexture:{value:null},...U({iTime:0,uBg:vec(C.bgColor),uFlameA:vec(C.flameColor),uFlameB:vec(C.flameColor2),uFlameAmt:C.flameAmt})}});
 fp.uniforms.bloomTexture.value=bloom.renderTarget1.texture;
 const final=composer([fp],true);

 let dead=false,entryAt=null,landed=false;
 const loader=new GLTFLoader(),draco=new DRACOLoader();draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.5/');loader.setDRACOLoader(draco);
 const limit=(p,ms=12000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);
 const mesh=async file=>{const g=await limit(loader.loadAsync(BASE+file));let m;g.scene.traverse(o=>{if(!m&&o.isMesh)m=o});return m};
 async function load(){
  let body,night;
  try{const [lights,earth]=await Promise.all([mesh('planet-lights.glb'),mesh('planet.glb')]);night=lights.material.map;body=earth;}
  catch(e){console.warn('Planet assets failed, using fallback',e);const f=fallbackMap();night=f.night;body=new THREE.Mesh(new THREE.SphereGeometry(R,64,64),new THREE.MeshStandardMaterial({map:f.map}));}
  let tex;try{tex=await limit(new THREE.TextureLoader().loadAsync(BASE+'planet-clouds.png'))}catch{tex=fallbackClouds()}
  if(dead)return;
  body.geometry.computeBoundingSphere();body.scale.setScalar(R/body.geometry.boundingSphere.radius);
  const m=body.material=body.material.clone();Object.assign(m,{metalness:0,roughness:1,envMapIntensity:0});
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{time,nightBlendTexture:{value:night}},U({noiseScale:30,speedX:1.5,speedY:2,speedZ:2.5,rimColor:new THREE.Color(C.rimColor),rimPower:C.rimPower,nightLights:C.nightLights,terrainDepth:C.terrainDepth,terrainShade:C.terrainShade,oceanGlint:C.oceanGlint,oceanDeep:C.oceanDeep,oceanFlow:C.oceanFlow,oceanFlowSpeed:C.oceanFlowSpeed,oceanFlowScale:C.oceanFlowScale}));
   sh.vertexShader='varying vec2 vCustomUv;\n'+sh.vertexShader.replace('void main() {','void main() {\nvCustomUv = uv;');
   const decl=['time','noiseScale','speedX','speedY','speedZ','rimPower','nightLights','terrainDepth','terrainShade','oceanGlint','oceanDeep','oceanFlow','oceanFlowSpeed','oceanFlowScale'].map(n=>`uniform float ${n};`).join('');
   sh.fragmentShader=`varying vec2 vCustomUv;uniform vec3 rimColor;uniform sampler2D nightBlendTexture;${decl}\n${S.SNOISE}`+sh.fragmentShader.replace('#include <dithering_fragment>',S.PLANET)};
  planet.add(on(body));
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(5,5);
  [[1,0,0],[2,2.2,13],[3,4.3,27]].forEach(([i,ry,phase])=>{const cm=new THREE.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false});
   cm.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uTime:cloudTime},U({noiseScale:20,uSpeedX:1,uSpeedY:2,uSpeedZ:2,uOpacity:C[`cloud${i}Opacity`],uPhase:phase}));
    sh.vertexShader='varying vec2 vCloudUv;\n'+sh.vertexShader.replace('void main() {','void main() {\nvCloudUv = uv;');
    sh.fragmentShader='varying vec2 vCloudUv;uniform float uTime,noiseScale,uSpeedX,uSpeedY,uSpeedZ,uOpacity,uPhase;\n'+S.SNOISE+sh.fragmentShader.replace('#include <dithering_fragment>',S.CLOUD)};
   const c=on(new THREE.Mesh(new THREE.SphereGeometry(R*C[`cloud${i}Height`],64,64),cm));c.rotation.y=ry;c.renderOrder=2;c.userData.spin=C[`cloud${i}Spin`];clouds.add(c)});
  clouds.visible=true;landed=true;
  try{addMarkers(body)}catch(e){console.warn('Markers skipped',e)}
  draw(performance.now());
 }
 function addMarkers(body){
  const img=body.material.map.image,cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;
  const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0);const px=cx.getImageData(0,0,cv.width,cv.height).data;
  const g=body.geometry,P=g.attributes.position,uv=g.attributes.uv,idx=g.index,n=(idx?idx.count:P.count)/3,at=i=>idx?idx.getX(i):i;
  const tri=new THREE.Triangle(),areas=[];let total=0;
  for(let t=0;t<n;t++){tri.setFromAttributeAndIndices(P,at(t*3),at(t*3+1),at(t*3+2));areas.push(total+=tri.getArea())}
  const out=[],seeds=[];
  for(let tries=0;seeds.length<C.markerCount&&tries<5000;tries++){
   const x=rnd()*total;let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi)>>1;areas[m]<x?lo=m+1:hi=m}
   const ids=[0,1,2].map(k=>at(lo*3+k));let a=rnd(),b=rnd();if(a+b>1){a=1-a;b=1-b}const w=[1-a-b,a,b];
   const mix=(attr,get)=>ids.reduce((s,id,k)=>s+attr[get](id)*w[k],0),wrap=v=>v-Math.floor(v);
   const o=4*(Math.floor(wrap(mix(uv,'getY'))*cv.height)*cv.width+Math.floor(wrap(mix(uv,'getX'))*cv.width));
   if(px[o+2]>px[o]+6&&px[o+2]>px[o+1]+6)continue;
   out.push(...['getX','getY','getZ'].map(f=>mix(P,f)*1.012));seeds.push(rnd())}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(out,3));mg.setAttribute('seed',new THREE.Float32BufferAttribute(seeds,1));
  const p=new THREE.Points(mg,mat(S.markV,S.markF,{uTime:markTime,uRes:{value:res},...U({uColor:vec(C.markerColor),uSize:C.markerSize,uSpeed:C.markerSpeed})}));
  p.layers.set(ENTIRE);p.layers.enable(BLOOM);body.add(p);
 }

 let prog=0,x=0,y=STOPS_Y[0][1],s=STOPS_S[0][1],spin=0,last=performance.now(),raf;
 function draw(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(!still){
   const max=document.documentElement.scrollHeight-innerHeight,target=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
   prog+=(target-prog)*Math.min(1,dt*4.5);const k=Math.min(1,dt*3.2);
   x+=(sample(STOPS_X,prog)*Math.min(1,Math.max(.5,innerWidth/1200))-x)*k;y+=(sample(STOPS_Y,prog)-y)*k;s+=(sample(STOPS_S,prog)-s)*k;
   time.value+=dt/12;cloudTime.value+=dt/20;starTime.value+=dt;markTime.value+=dt;spin+=dt*C.spin;
   clouds.children.forEach(c=>c.rotation.y+=dt*c.userData.spin);
   motes.material.uniforms.uTime.value=fp.uniforms.iTime.value=now/1000*C.atmoSpeed*8;
  }
  if(landed&&entryAt===null)entryAt=now;
  const t=still?1:entryAt===null?0:Math.min(1,(now-entryAt)/1900),lift=(-6.5-y)*Math.pow(1-t,3);
  world.position.set(x,y+lift,0);world.scale.setScalar(s);planet.rotation.y=C.initRotation+spin+prog*Math.PI*1.6;
  glow.quaternion.copy(camera.quaternion);motes.position.copy(camera.position);
  camera.layers.set(BLOOM);bloom.render();camera.layers.set(ENTIRE);final.render();
 }
 const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);[bloom,final].forEach(c=>{c.setPixelRatio(dpr);c.setSize(w,h)});res.set(w*dpr,h*dpr);draw(performance.now())};
 addEventListener('resize',resize);resize();if(SHOW_PLANET)load();
 if(!still){const loop=now=>{raf=requestAnimationFrame(loop);draw(now)};raf=requestAnimationFrame(loop)}
 return()=>{dead=true;cancelAnimationFrame(raf);removeEventListener('resize',resize);draco.dispose();renderer.dispose()};
}
