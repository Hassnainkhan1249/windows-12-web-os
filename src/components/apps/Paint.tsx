import { useRef, useState, useEffect } from 'react';

export function Paint() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#6366f1');
  const [size, setSize] = useState(4);
  const drawing = useRef(false);
  const last = useRef<{x:number;y:number} | null>(null);

  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
  }, []);

  const pos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (canvasRef.current!.width / r.width), y: (e.clientY - r.top) * (canvasRef.current!.height / r.height) };
  };
  const down = (e: React.PointerEvent) => { drawing.current = true; last.current = pos(e); };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current!.getContext('2d')!;
    const p = pos(e);
    ctx.strokeStyle = color; ctx.lineWidth = size; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(last.current!.x, last.current!.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last.current = p;
  };
  const up = () => { drawing.current = false; last.current = null; };

  const clear = () => {
    const c = canvasRef.current!; const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  };

  const colors = ['#000000','#ef4444','#f59e0b','#22c55e','#06b6d4','#6366f1','#a855f7','#ec4899','#ffffff'];

  return (
    <div className="h-full flex flex-col bg-zinc-100">
      <div className="flex items-center gap-2 p-2 bg-white border-b border-zinc-200">
        <div className="flex gap-1">
          {colors.map(c => (
            <button key={c} onClick={() => setColor(c)} className="w-6 h-6 rounded border-2" style={{ background: c, borderColor: color === c ? '#6366f1' : '#e5e7eb' }} />
          ))}
        </div>
        <div className="w-px h-6 bg-zinc-200 mx-1" />
        <input type="range" min={1} max={30} value={size} onChange={(e) => setSize(+e.target.value)} className="w-24" />
        <span className="text-xs text-zinc-600 w-8">{size}px</span>
        <div className="w-px h-6 bg-zinc-200 mx-1" />
        <button onClick={clear} className="text-xs px-3 py-1.5 rounded bg-zinc-100 hover:bg-zinc-200">Clear</button>
        <div className="ml-auto text-xs text-zinc-500">Untitled — Paint</div>
      </div>
      <div className="flex-1 p-2 bg-zinc-200 overflow-auto">
        <canvas
          ref={canvasRef}
          width={1000}
          height={700}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
          className="bg-white shadow w-full h-full cursor-crosshair touch-none"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        />
      </div>
    </div>
  );
}
