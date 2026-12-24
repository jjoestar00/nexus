import * as THREE from 'three';
// Stand-in textures, used only when the real assets cannot load
const canvas=(draw)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.flipY=false;return t};
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
export function fallbackMap(){
 const land=[];for(let k=0;k<16;k++){let x=Math.random()*1024,y=80+Math.random()*350;for(let i=0;i<90;i++){x+=Math.random()*30-15;y+=Math.random()*24-12;land.push([x,y,4+Math.random()*12])}}
 const map=canvas(g=>{g.fillStyle='#08152e';g.fillRect(0,0,1024,512);land.forEach(([x,y,r])=>dot(g,x,y,r,Math.random()<.5?'#2c5a3a':'#46704a'))});
 map.encoding=THREE.sRGBEncoding;
 const night=canvas(g=>{g.fillStyle='#000';g.fillRect(0,0,1024,512);land.forEach(([x,y])=>Math.random()<.3&&dot(g,x,y,1.2,'#d6ffe4'))});
 return{map,night};
}
export const fallbackClouds=()=>canvas(g=>{for(let i=0;i<260;i++)dot(g,Math.random()*1024,Math.random()*512,4+Math.random()*22,'rgba(255,255,255,.09)')});
