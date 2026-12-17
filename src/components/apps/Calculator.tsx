import { useState } from 'react';

export function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [waiting, setWaiting] = useState(false);

  const inputDigit = (d: string) => {
    if (waiting) {
      setDisplay(d);
      setWaiting(false);
    } else {
      setDisplay(display === '0' ? d : display + d);
    }
  };
  const inputDot = () => {
    if (waiting) { setDisplay('0.'); setWaiting(false); return; }
    if (!display.includes('.')) setDisplay(display + '.');
  };
  const clear = () => { setDisplay('0'); setPrev(null); setOp(null); setWaiting(false); };
  const compute = (a: number, b: number, o: string) => {
    switch (o) {
      case '+': return a + b;
      case '−': return a - b;
      case '×': return a * b;
      case '÷': return b === 0 ? NaN : a / b;
      default: return b;
    }
  };
  const handleOp = (next: string) => {
    const cur = parseFloat(display);
    if (prev === null) setPrev(cur);
    else if (op) {
      const r = compute(prev, cur, op);
      setDisplay(String(r));
      setPrev(r);
    }
    setOp(next);
    setWaiting(true);
  };
  const equals = () => {
    if (op === null || prev === null) return;
    const r = compute(prev, parseFloat(display), op);
    setDisplay(String(r));
    setPrev(null);
    setOp(null);
    setWaiting(true);
  };

  const Btn = ({ label, onClick, cls = '' }: { label: string; onClick: () => void; cls?: string }) => (
    <button
      onClick={onClick}
      className={`rounded-lg text-lg font-medium transition active:scale-95 ${cls || 'bg-white/5 hover:bg-white/10 text-white'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="h-full flex flex-col p-4 bg-gradient-to-br from-zinc-900 to-zinc-800 text-white">
      <div className="text-xs text-white/60 mb-2">Standard</div>
      <div className="flex-1 flex items-end justify-end p-3 text-5xl font-light overflow-hidden">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-2 mt-3" style={{ gridAutoRows: 'minmax(0, 1fr)' }}>
        <Btn label="C" onClick={clear} cls="bg-white/10 hover:bg-white/20 text-white" />
        <Btn label="±" onClick={() => setDisplay(String(-parseFloat(display)))} cls="bg-white/10 hover:bg-white/20 text-white" />
        <Btn label="%" onClick={() => setDisplay(String(parseFloat(display) / 100))} cls="bg-white/10 hover:bg-white/20 text-white" />
        <Btn label="÷" onClick={() => handleOp('÷')} cls="bg-indigo-500/40 hover:bg-indigo-500/60 text-white" />
        {['7','8','9'].map(d => <Btn key={d} label={d} onClick={() => inputDigit(d)} />)}
        <Btn label="×" onClick={() => handleOp('×')} cls="bg-indigo-500/40 hover:bg-indigo-500/60 text-white" />
        {['4','5','6'].map(d => <Btn key={d} label={d} onClick={() => inputDigit(d)} />)}
        <Btn label="−" onClick={() => handleOp('−')} cls="bg-indigo-500/40 hover:bg-indigo-500/60 text-white" />
        {['1','2','3'].map(d => <Btn key={d} label={d} onClick={() => inputDigit(d)} />)}
        <Btn label="+" onClick={() => handleOp('+')} cls="bg-indigo-500/40 hover:bg-indigo-500/60 text-white" />
        <Btn label="0" onClick={() => inputDigit('0')} cls="col-span-2 bg-white/5 hover:bg-white/10 text-white" />
        <Btn label="." onClick={inputDot} />
        <Btn label="=" onClick={equals} cls="bg-indigo-500 hover:bg-indigo-400 text-white" />
      </div>
    </div>
  );
}
