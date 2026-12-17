import{useState,useCallback}from'react';import WorldScene from'./worlds/WorldScene';import{getWorld}from'./worlds';import Hud from'./components/Hud';import GameArcade from'./games/GameArcade';
const SHOP_INFO={'TOY SHOP':'Explore shelves of 3D wrapped toys, teddy bears and festive presents.','BAKERY':'A warm little bakery with fresh bread, cakes and glowing display counters.','BOOK SHOP':'Browse colourful books, storybooks and Christmas reading.','POST OFFICE':'Sort letters to Santa and parcels ready for delivery.','GIFT WRAP':'Choose wrapping paper rolls, ribbons and bows to wrap your presents.'};
export default function App(){
 const[active,setActive]=useState('christmas'),[entered,setEntered]=useState(false),[game,setGame]=useState(false),[shop,setShop]=useState('');
 const world=getWorld(active);
 const choose=useCallback(id=>{setActive(id);setEntered(true);setGame(false);setShop('')},[]);
 const chooseShop=useCallback(name=>setShop(name),[]);
 const back=()=>{setGame(false);setEntered(false);setShop('')};
 return <main className="app">
  <WorldScene activeWorld={active} enteredWorld={entered} onSelect={choose} onSelectShop={chooseShop}/>
  <div className="shade"/>
  <header className="topbar">
   <a className="brand" href="https://www.rohansweb.co.uk/">ROHANS WEB <span>WORLDS EXPLORER</span></a>
   <div className="top-actions">
    {entered?<button onClick={back}>← Back to town</button>:<span>Explore the high street · click a shop door</span>}
    {active==='christmas'&&<a href="https://xmas.rohansweb.co.uk/" target="_blank" rel="noreferrer">Christmas website ↗</a>}
   </div>
  </header>
  {!entered&&<section className="intro town-intro"><p className="eyebrow">WELCOME TO CHRISTMAS TOWN</p><h1>Christmas<br/><em>High Street.</em></h1><p>Explore the town square, visit the colourful shops and see the giant Christmas tree. Click a shop door to go inside.</p><span className="hint">Drag to look around · Scroll to zoom · Select a shop door</span></section>}
  {entered&&<aside className="world-info world-interior">
   <p className="eyebrow">YOU ARE INSIDE</p><h2>{world.name}</h2><p>{world.description}</p>
   <div className="feature-list">{world.features.map(f=><span key={f}>{f}</span>)}</div>
   <p className="world-instruction">Explore this world, then visit its games room to play activities made for this place.</p>
   <button className="enter" onClick={()=>setGame(true)}>ENTER {world.name.toUpperCase()} GAMES ↗</button>
   {world.link&&<a className="enter" href={world.link} target="_blank" rel="noreferrer">OPEN CHRISTMAS WORLD ↗</a>}
  </aside>}
  {!entered&&<div className="town-shop-hint">THE HIGH STREET <span>· 5 SHOPS TO VISIT</span></div>}
  <div className="bottom">
   <div className="world-count">08 <span>{entered?'WORLDS IN THIS VILLAGE':'WORLDS TO EXPLORE'}</span></div>
   {!entered&&<Hud active={active} onSelect={choose}/>}
   {entered&&<button className="enter" onClick={back}>TOWN CENTRE</button>}
  </div>
  {shop&&<div className="shop-overlay"><section className="shop-card"><button className="shop-close" onClick={()=>setShop('')}>×</button><p className="eyebrow">SHOP DOOR OPEN</p><h2>{shop}</h2><p>{SHOP_INFO[shop]||'Welcome inside!'}</p><div className="shop-stock">{(shop==='GIFT WRAP'?['Wrapping paper','Ribbon rolls','Gift bows','Present boxes']:shop==='BAKERY'?['Fresh bread','Gingerbread','Cakes','Hot chocolate']:shop==='BOOK SHOP'?['Story books','Santa letters','Winter tales','Activity books']:shop==='POST OFFICE'?['Letters to Santa','Parcel counter','Stamps','Delivery bags']:['Teddy bears','Toy trains','Dolls','Wrapped presents']).map((item,i)=><span key={item}><i style={{background:['#e6b85b','#d86b70','#6ba6bd','#72a783'][i]}}/>{item}</span>)}</div><button className="enter" onClick={()=>setShop('')}>BACK TO THE STREET</button></section></div>}
  {game&&<GameArcade world={active} onClose={()=>setGame(false)}/>}
 </main>
}