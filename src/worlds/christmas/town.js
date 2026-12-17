import * as T from 'three';

const material=(colour,extra={})=>new T.MeshStandardMaterial({color:colour,roughness:.78,...extra});
const cube=(parent,x,y,z,w,h,d,colour,extra={})=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),material(colour,extra));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m};
const label=(text,bg='#ffffff',fg='#172a36')=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,128);x.fillStyle=fg;x.font='bold 48px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,65);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,transparent:true})};
function tree(parent,x,z,scale=1,lights=true){const g=new T.Group();g.position.set(x,0,z);parent.add(g);const trunk=new T.Mesh(new T.CylinderGeometry(.22*scale,.34*scale,1.5*scale,10),material(0x765039));trunk.position.y=.75*scale;g.add(trunk);for(let i=0;i<5;i++){const cone=new T.Mesh(new T.ConeGeometry((2.1-i*.28)*scale,2.5*scale,12),material(i%2?0x176b43:0x207c4e));cone.position.y=(1.5+i*1.45)*scale;g.add(cone)}if(lights){for(let i=0;i<55;i++){const y=(2+(i%11)*.62)*scale,a=i*2.399,r=(1.9-(y/scale-2)*.19)*scale;const bulb=new T.Mesh(new T.SphereGeometry(.095*scale,8,6),new T.MeshStandardMaterial({color:[0xffd66b,0xff7184,0x75dfff,0xfff0d0][i%4],emissive:[0xffa900,0xb90031,0x006c9d,0xffd58a][i%4],emissiveIntensity:1.5}));bulb.position.set(Math.cos(a)*r,y,Math.sin(a)*r);g.add(bulb)}}return g}
function present(parent,x,y,z,size,colour,turn=0){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=turn;parent.add(g);cube(g,0,size*.48,0,size,size*.92,size*.78,colour);cube(g,0,size*.96,0,size*.12,size*.04,size*.82,0xffe8ac);cube(g,0,size*.96,0,size,size*.04,size*.1,0xffe8ac);const bow=new T.Mesh(new T.TorusGeometry(size*.17,size*.035,7,16),material(0xffe8ac));bow.position.y=size*1.04;g.add(bow);return g}
function lamp(parent,x,z){const g=new T.Group();g.position.set(x,0,z);parent.add(g);cube(g,0,2,0,.14,4,.14,0x303d43);cube(g,0,4,0,.75,.16,.65,0x303d43);const light=new T.PointLight(0xffd58c,18,9,2);light.position.set(0,3.8,0);g.add(light);const globe=new T.Mesh(new T.SphereGeometry(.22,12,10),new T.MeshStandardMaterial({color:0xffe2a6,emissive:0xffb84d,emissiveIntensity:2}));globe.position.y=3.8;g.add(globe)}
function shop(parent,hitList,data,index){const {name,colour,trim,kind}=data;const g=new T.Group();g.position.set((index-2)*10.2,0,-13);parent.add(g);
  cube(g,0,2.8,0,8.8,5.6,6.8,colour);cube(g,0,5.65,0,9.05,.22,7.05,trim);cube(g,0,5.95,-.1,9.25,.28,7.2,0x343d45);
  // Front fascia, big shop windows and warm lit interior.
  cube(g,0,5.05,3.43,8.9,.85,.18,trim);cube(g,0,2.65,3.43,8.4,.13,.18,0xe9d5b5);
  const glow=new T.PointLight(0xffd49a,5,13,2);glow.position.set(0,3,1.3);g.add(glow);
  for(const side of [-1,1]){cube(g,side*2.45,2.85,3.49,2.35,2.65,.12,0x6d4932);cube(g,side*2.45,2.85,3.58,2.12,2.4,.1,0x8bd5e8,{transparent:true,opacity:.42,metalness:.15,roughness:.15});cube(g,side*2.45,2.85,3.65,.07,2.5,.08,trim);cube(g,side*2.45,2.85,3.65,2.2,.07,.08,trim)}
  // A proper door with the shop name printed on it.
  cube(g,0,1.35,3.5,1.55,2.7,.22,0x68452f);cube(g,0,1.35,3.64,1.28,2.4,.08,0x9a6847);const handle=new T.Mesh(new T.SphereGeometry(.075,10,8),material(0xffd77a));handle.position.set(.5,1.35,3.72);g.add(handle);
  const doorText=new T.Mesh(new T.PlaneGeometry(1.18,.38),label(name, '#f4e6c9','#25313a'));doorText.position.set(0,2.05,3.72);g.add(doorText);
  const sign=new T.Mesh(new T.PlaneGeometry(4.7,.68),label(name, '#fff0d8','#29343b'));sign.position.set(0,5.05,3.57);g.add(sign);
  // Stock, shelves and counters can be seen through the windows.
  for(let s=-1;s<=1;s+=2){cube(g,s*2.45,1.45,-1.7,1.8,2.6,.45,0x765039);for(let r=0;r<3;r++)for(let n=0;n<3;n++){const colours=kind==='bakery'?[0xd99b5d,0xf2d6a1,0x9b5b3b]:kind==='books'?[0x477da5,0xb85c5c,0x5c936e]:[0xe44e5c,0x4c91bd,0xe5b84f,0x56a87c];cube(g,s*2.45+(n-1)*.5,1.15+r*.57,-1.4,.36,.38,.3,colours[(r+n+index)%colours.length])}}
  cube(g,0,1,-1.3,3.5,.28,1.2,0x765039);
  if(kind==='toy'||kind==='gifts'){for(let i=0;i<7;i++)present(g,-1.4+(i%4)*.8,.25,-.65-Math.floor(i/4)*.55,.48,[0xd84f5e,0x428db8,0x58a879,0xe5b84f][i%4],i*.4)}
  if(kind==='bakery'){for(let i=0;i<5;i++){const bun=new T.Mesh(new T.SphereGeometry(.23,12,8),material(0xc98c4c));bun.scale.set(1,.55,.8);bun.position.set(-1+i*.5,1.22,-1.3);g.add(bun)}}
  if(kind==='books'){for(let i=0;i<6;i++)cube(g,-1.35+i*.52,1.35,-1.35,.38,.9,.24,[0x477da5,0xb85c5c,0x5c936e,0xc58c49][i%4])}
  if(kind==='post'){for(let i=0;i<5;i++)cube(g,-1.2+i*.55,1.2,-1.2,.42,.5,.35,[0xd7b77b,0xb76d4b][i%2])}
  const hit=new T.Mesh(new T.BoxGeometry(1.9,2.9,1.2),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.set(0,1.45,4.2);hit.userData.shop=name;g.add(hit);hitList.push(hit);
}
export default function buildChristmasTown(parent){const hits=[];
  // Continuous ground, paved high street and pedestrian square.
  cube(parent,0,-.42,0,90,.8,90,0x6f9b69);
  cube(parent,0,.015,4,12,.12,70,0x555b60); // road
  cube(parent,0,.09,-1,34,.16,26,0xd4c8b5); // town square
  for(let i=0;i<18;i++){const x=(i%6-2.5)*5.2,z=-10+Math.floor(i/6)*5.5;cube(parent,x,.19,z,4.9,.08,5.1,i%2?0xc8bca9:0xe1d8c9)}
  // Main row of colourful, ordinary high-street shops.
  const shops=[['TOY SHOP',0xe5b84f,0xb8484c,'toy'],['BAKERY',0xd78a62,0x7c4a3c,'bakery'],['BOOK SHOP',0x6488ad,0x354e70,'books'],['POST OFFICE',0xc94f55,0x8e313a,'post'],['GIFT WRAP',0x5e9c7c,0x28634b,'gifts']];
  shops.forEach((s,i)=>shop(parent,hits,{name:s[0],colour:s[1],trim:s[2],kind:s[3]},i));
  // Homes and town buildings behind the shops.
  for(let i=0;i<6;i++){const x=(i-2.5)*12;const col=[0xe7d7bd,0xd4a5a0,0xb9c9d2,0xe5c78d][i%4];cube(parent,x,2.5,-25,8,5,7,col);const roof=new T.Mesh(new T.ConeGeometry(6.1,3.1,4),material([0x754b43,0x465d6d,0x765a49][i%3]));roof.position.set(x,6.45,-25);roof.rotation.y=Math.PI/4;parent.add(roof);for(const dx of [-2,2]){cube(parent,x+dx,2.9,-21.42,1.45,1.7,.12,0x8bc8d8,{emissive:0x6a9ba5,emissiveIntensity:.35});cube(parent,x+dx,2.9,-21.32,.08,1.8,.1,0xf1e4ca)}}
  // Huge decorated tree in the centre, with a proper star and piles of gifts.
  tree(parent,0,1,1.9,true);const star=new T.Mesh(new T.OctahedronGeometry(.85,0),new T.MeshStandardMaterial({color:0xffdf79,emissive:0xffb82e,emissiveIntensity:2}));star.position.set(0,17.2,1);parent.add(star);
  for(let i=0;i<28;i++){const a=i*2.399,r=2.3+(i%5)*.55;const orb=new T.Mesh(new T.SphereGeometry(.22,12,10),material([0xd94f60,0xffd36b,0x4da6c9,0xf5e6c5][i%4],{metalness:.2}));orb.position.set(Math.cos(a)*r,3+(i%9)*1.55,1+Math.sin(a)*r);parent.add(orb)}
  for(let i=0;i<18;i++)present(parent,-5+(i%6)*2,.2,5+Math.floor(i/6)*1.7,.9,[0xd94d5c,0x438ebc,0x4e9c70,0xe7b84c][i%4],i*.31);
  // Rolls of wrapping paper and loose sheets around a gift-wrapping stall.
  const wrap=new T.Group();wrap.position.set(13,0,6);parent.add(wrap);cube(wrap,0,.75,0,5,1.5,2.4,0x9a633f);cube(wrap,0,1.55,0,5.2,.16,2.6,0xf0d6ac);
  for(let i=0;i<5;i++){const roll=new T.Mesh(new T.CylinderGeometry(.22,.22,2.8,16),material([0xd94d5c,0x4e9c70,0x438ebc,0xe7b84c,0xa77ac8][i]));roll.rotation.z=Math.PI/2;roll.position.set(-1.8+i*.9,2.05,.1);wrap.add(roll);const core=new T.Mesh(new T.CylinderGeometry(.06,.06,2.9,10),material(0xf4e9d5));core.rotation.z=Math.PI/2;core.position.copy(roll.position);wrap.add(core)}
  for(let i=0;i<4;i++){const sheet=cube(wrap,-1.5+i*.9,.86,1.35,1.2,.04,.8,[0xf1d66b,0x78b9d4,0xe98b9b,0x8ac69a][i]);sheet.rotation.y=i*.2}
  // Street lamps, benches and tree-lined pavements.
  for(const z of [-23,-13,-3,7,17,27]){tree(parent,-29,z,1.2,false);tree(parent,29,z,1.2,false);lamp(parent,-20,z);lamp(parent,20,z)}
  for(const x of [-11,11]){cube(parent,x,.65,11,3,.25,1.1,0x8c6549);for(const dx of [-1.1,1.1])cube(parent,x+dx,.3,11,.12,.7,.12,0x4a443e)}
  // Festive strings between shop fronts.
  for(let i=0;i<4;i++){const x=-20+i*10;const wire=new T.Mesh(new T.CylinderGeometry(.025,.025,9,6),material(0x37454a));wire.position.set(x,6.8,-7);wire.rotation.z=Math.PI/2;parent.add(wire);for(let j=0;j<7;j++){const bulb=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshStandardMaterial({color:[0xffd16b,0xff7184,0x7bd9ff][j%3],emissive:[0xffad25,0xb90031,0x006c9d][j%3],emissiveIntensity:1.5}));bulb.position.set(x-4+j*1.3,6.55,-7);parent.add(bulb)}}
  return {hits};
}
