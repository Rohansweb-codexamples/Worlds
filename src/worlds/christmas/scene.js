import * as T from 'three';import{mesh,box,sphere,cylinder,tree,lamp,ground}from'../sceneKit';
export default function build(g){
 ground(g,150,0xddebf0);mesh(g,new T.PlaneGeometry(76,58),0xf4eee1,0,.025,0,{rx:-Math.PI/2});
 for(let i=0;i<70;i++){const x=(i%10-4.5)*7.2,z=-25+Math.floor(i/10)*7.4;box(g,x,.09,z,6.8,.08,7.1,i%2?0xc9c0b1:0xe6ded0)}
 for(let i=0;i<8;i++){const x=(i-3.5)*9,c=[0xc94f55,0x4e8b77,0x426b91,0xd7a64f][i%4];box(g,x,2.3,-36,7.2,4.6,7,c);mesh(g,new T.ConeGeometry(5.2,2.8,4),[0x754b43,0x465d6d,0x765a49][i%3],x,5.8,-36,{ry:Math.PI/4});for(const dx of [-1.8,1.8]){box(g,x+dx,2.5,-32.4,1.25,1.6,.1,0x9bd5e5);box(g,x+dx,2.5,-32.3,.08,1.7,.1,0xffe4bd)}}
 cylinder(g,0,4.5,-2,.35,.5,9,0x76513b);for(let i=0;i<7;i++)mesh(g,new T.ConeGeometry(5.2-i*.5,3.8,12),0x176b4b,0,4+i*1.05,-2);sphere(g,0,12,-2,.65,0xffd05b,{material:{emissive:0xffb52b,emissiveIntensity:1.4}});
 for(let i=0;i<34;i++){const a=i*2.399,r=2.2+(i%4)*.45;sphere(g,Math.cos(a)*r,2+(i%8)*1.2,-2+Math.sin(a)*r,.16,[0xffd05b,0xff6c82,0x69c9e8,0xf5e8cf][i%4])}
 for(let i=0;i<24;i++){const x=(i%6-2.5)*1.5,z=5+Math.floor(i/6)*1.5;box(g,x,.5,z,.9,.9,.9,[0xd64e59,0x3d9b83,0xe5b94d,0x5888bb][i%4]);box(g,x,1,z,.16,.12,.9,0xffe5a2)}
 box(g,0,.55,22,22,1.1,8,0x70432f);box(g,0,1.15,22,22,.18,8.3,0xd5ad72);box(g,0,3.1,18,22,4,.45,0x963e49);box(g,0,5.25,18,22,.35,.5,0xe5bd73);
 for(let i=0;i<7;i++)sphere(g,-9+i*3,4.9,17.7,.17,[0xffd05b,0xff7284,0x7adfff][i%3],{material:{emissive:0xffad2e,emissiveIntensity:1.5}});
 for(let i=0;i<5;i++){const x=-7+i*3.5,coat=[0x2d8564,0xb74c55,0x426e9b,0x9c6caa,0x2d8564][i];cylinder(g,x,1.5,21,.28,.35,1.2,coat);sphere(g,x,2.55,21,.28,0xf2c59e);mesh(g,new T.ConeGeometry(.34,.7,8),0xc94e50,x,3.05,21);cylinder(g,x+.6,1.7,21,.06,.06,.9,0x34343a);sphere(g,x+.6,2.2,21,.1,0xffe1a0)}
 for(let i=0;i<66;i++){const side=i%4,n=Math.floor(i/4),spread=(i%17)*4.5;let x,z;if(side===0){x=-49-n*2;z=-52+spread}else if(side===1){x=49+n*2;z=-50+spread}else if(side===2){x=-50+spread;z=-48-n*2}else{x=-50+spread;z=49+n*2}tree(g,x,z,1.4+(i%3)*.25,[0x286b4c,0x33794d,0x397f53][i%3])}
 for(let x of [-28,28])for(let z of [-26,-7,12,31])lamp(g,x,z);return {update:(dt,t)=>{}};
}