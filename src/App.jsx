import{useState,useCallback}from'react';import WorldScene from'./worlds/WorldScene';import{getWorld}from'./worlds';import Hud from'./components/Hud';import GameArcade from'./games/GameArcade';
export default function App(){
 const[active,setActive]=useState('christmas'),[entered,setEntered]=useState(false),[game,setGame]=useState(false);
 const world=getWorld(active);
 const choose=useCallback(id=>{setActive(id);setEntered(true);setGame(false)},[]);
 const back=()=>{setGame(false);setEntered(false)};
 return <main className="app">
  <WorldScene activeWorld={active} enteredWorld={entered} onSelect={choose}/>
  <div className="shade"/>
  <header className="topbar">
   <a className="brand" href="https://www.rohansweb.co.uk/">ROHANS WEB <span>WORLDS EXPLORER</span></a>
   <div className="top-actions">
    {entered?<button onClick={back}>← Back to village</button>:<span>Choose a glowing portal to enter</span>}
    {active==='christmas'&&<a href="https://xmas.rohansweb.co.uk/" target="_blank" rel="noreferrer">Christmas website ↗</a>}
   </div>
  </header>
  {!entered&&<section className="intro"><p className="eyebrow">A WORLD OF DISCOVERY</p><h1>Choose your<br/><em>next world.</em></h1><p>Walk through a portal to enter a 3D world. Each world has its own places and games.</p><span className="hint">Drag to look around · Select a portal to go inside</span></section>}
  {entered&&<aside className="world-info world-interior">
   <p className="eyebrow">YOU ARE INSIDE</p><h2>{world.name}</h2><p>{world.description}</p>
   <div className="feature-list">{world.features.map(f=><span key={f}>{f}</span>)}</div>
   <p className="world-instruction">Explore this world, then visit its games room to play activities made for this place.</p>
   <button className="enter" onClick={()=>setGame(true)}>ENTER {world.name.toUpperCase()} GAMES ↗</button>
   {world.link&&<a className="enter" href={world.link} target="_blank" rel="noreferrer">OPEN CHRISTMAS WORLD ↗</a>}
  </aside>}
  <div className="bottom">
   <div className="world-count">08 <span>{entered?'WORLDS IN THIS VILLAGE':'WORLDS TO EXPLORE'}</span></div>
   {!entered&&<Hud active={active} onSelect={choose}/>}
   {entered&&<button className="enter" onClick={back}>VILLAGE MAP</button>}
  </div>
  {game&&<GameArcade world={active} onClose={()=>setGame(false)}/>}
 </main>
}