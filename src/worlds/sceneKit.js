import * as THREE from 'three';
export const material=(colour,roughness=.82,extra={})=>new THREE.MeshStandardMaterial({color:colour,roughness,...extra});
export function mesh(parent,geometry,colour,x,y,z,opts={}){const m=new THREE.Mesh(geometry,material(colour,opts.roughness??.82,opts.material||{}));m.position.set(x,y,z);m.rotation.set(opts.rx||0,opts.ry||0,opts.rz||0);m.scale.set(opts.sx||1,opts.sy||1,opts.sz||1);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
export const box=(p,x,y,z,w,h,d,c,o={})=>mesh(p,new THREE.BoxGeometry(w,h,d),c,x,y,z,o);
export const sphere=(p,x,y,z,r,c,o={})=>mesh(p,new THREE.SphereGeometry(r,20,14),c,x,y,z,o);
export const cylinder=(p,x,y,z,rt,rb,h,c,o={})=>mesh(p,new THREE.CylinderGeometry(rt,rb,h,24),c,x,y,z,o);
export function tree(p,x,z,s=1,leaf=0x28704c){const g=new THREE.Group();g.position.set(x,0,z);p.add(g);cylinder(g,0,.65*s,0,.13*s,.2*s,1.3*s,0x79543a);for(let i=0;i<3;i++)mesh(g,new THREE.ConeGeometry((1.05-i*.19)*s,1.5*s,9),leaf,0,(1.15+i*.65)*s,0);return g}
export function rock(p,x,y,z,s,c=0x718078){return mesh(p,new THREE.DodecahedronGeometry(s,0),c,x,y,z,{sx:1.2,sy:.7,sz:.9})}
export function lamp(p,x,z,c=0xffd18a){cylinder(p,x,1.25,z,.07,.09,2.5,0x34465a);sphere(p,x,2.65,z,.22,c,{material:{emissive:c,emissiveIntensity:1.2}})}
export function arch(p,x,z,c=0x8bdcff){const g=new THREE.Group();g.position.set(x,0,z);p.add(g);cylinder(g,-1.1,1.5,0,.12,.12,3,c);cylinder(g,1.1,1.5,0,.12,.12,3,c);mesh(g,new THREE.TorusGeometry(1.1,.13,10,32),c,0,3,0,{rz:Math.PI});return g}
export function ground(p,size,c){mesh(p,new THREE.CylinderGeometry(size,size,1,64),c,0,-.55,0)}
