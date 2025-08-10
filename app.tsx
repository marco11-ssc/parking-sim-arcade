
import { useEffect, useRef } from 'react';
import HUD from './ui/HUD';
import { Game } from './game/engine';

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    const game = new Game(root.current, { width: 1000, height: 600 });
    return () => game.destroy();
  }, []);
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:16, height:'100vh', padding:16 }}>
      <div ref={root} style={{ border:'1px solid #222', borderRadius:8, overflow:'hidden', background:'#111' }} />
      <HUD />
    </div>
  );
}
