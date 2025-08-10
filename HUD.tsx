
import { useEffect, useState } from 'react';

function send(name:string, value:number){
  window.dispatchEvent(new CustomEvent(`parking:${name}`, { detail: value }));
}

export default function HUD(){
  const [steer, setSteer] = useState(0);
  const [throttle, setThrottle] = useState(0);

  // clavier: flèches ou WASD
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      if (['ArrowUp','KeyW'].includes(e.code)) setThrottle(1);
      if (['ArrowDown','KeyS'].includes(e.code)) setThrottle(-1);
      if (['ArrowLeft','KeyA'].includes(e.code)) setSteer(-1);
      if (['ArrowRight','KeyD'].includes(e.code)) setSteer(1);
      if (e.type==='keyup'){
        if (['ArrowUp','KeyW','ArrowDown','KeyS'].includes(e.code)) setThrottle(0);
        if (['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(e.code)) setSteer(0);
      }
    };
    window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKey);
    return ()=>{ window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKey); };
  },[]);

  useEffect(()=>{ send('steer', steer); }, [steer]);
  useEffect(()=>{ send('throttle', throttle); }, [throttle]);

  const panelStyle: React.CSSProperties = { background:'#111', border:'1px solid #222', borderRadius:8, padding:12 };

  return (
    <div style={{ display:'grid', gap:12 }}>
      <div style={panelStyle}>
        <div style={{ fontWeight:600, marginBottom:8 }}>Contrôles</div>
        <div>Flèches ou WASD</div>
      </div>
      <div style={panelStyle}>
        <label style={{ display:'grid', gap:8 }}>Volant
          <input type="range" min={-1} max={1} step={0.01} value={steer} onChange={e=>setSteer(parseFloat(e.target.value))}/>
        </label>
      </div>
      <div style={panelStyle}>
        <label style={{ display:'grid', gap:8 }}>Accélérateur / Reculons
          <input type="range" min={-1} max={1} step={0.01} value={throttle} onChange={e=>setThrottle(parseFloat(e.target.value))}/>
        </label>
      </div>
    </div>
  );
}
