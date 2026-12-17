import { useState, useRef, useEffect } from 'react';

interface Line { type: 'in' | 'out'; text: string; }

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'out', text: 'Windows Terminal — Windows 12 (Build 28000.1)' },
    { type: 'out', text: '© Microsoft Corporation. AI-powered shell enabled.' },
    { type: 'out', text: 'Type "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const [cwd] = useState('C:\\Users\\You');
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [lines]);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const run = (cmd: string) => {
    const c = cmd.trim();
    const out: string[] = [];
    if (!c) { /* nothing */ }
    else if (c === 'help') {
      out.push('Available: help, dir, ls, cls, clear, echo <text>, date, time, whoami, ver, copilot <q>, exit');
    } else if (c === 'dir' || c === 'ls') {
      out.push('  Documents/   Downloads/   Pictures/   Desktop/');
      out.push('  notes.txt   readme.md    project.zip');
    } else if (c === 'cls' || c === 'clear') {
      setLines([]); return;
    } else if (c.startsWith('echo ')) {
      out.push(c.slice(5));
    } else if (c === 'date') {
      out.push(new Date().toDateString());
    } else if (c === 'time') {
      out.push(new Date().toLocaleTimeString());
    } else if (c === 'whoami') {
      out.push('windows12\\you');
    } else if (c === 'ver') {
      out.push('Microsoft Windows [Version 12.0.28000.1]');
    } else if (c.startsWith('copilot ')) {
      out.push('🤖 Copilot: Analyzing your request "' + c.slice(8) + '"...');
      out.push('   → Suggestion: Try running this in PowerShell or check the Settings app.');
    } else if (c === 'exit') {
      out.push('Use the close button to exit.');
    } else {
      out.push(`'${c}' is not recognized as an internal or external command.`);
    }
    setLines(prev => [...prev, { type: 'in', text: `${cwd}> ${cmd}` }, ...out.map(t => ({ type: 'out' as const, text: t }))]);
  };

  return (
    <div className="h-full flex flex-col bg-black/95 text-green-300 font-mono text-sm" onClick={() => inputRef.current?.focus()}>
      <div className="flex bg-zinc-900 border-b border-white/5 text-xs">
        <div className="flex items-center gap-2 px-4 py-2 bg-black text-white border-r border-white/5">
          ⌨️ PowerShell <span className="text-white/40 hover:text-white ml-2">×</span>
        </div>
        <button className="px-3 text-white/50 hover:text-white">+</button>
        <div className="ml-auto px-3 py-2 text-white/50">v12.0</div>
      </div>
      <div className="flex-1 p-3 overflow-y-auto thin-scroll">
        {lines.map((l, i) => (
          <div key={i} className={l.type === 'in' ? 'text-cyan-300' : 'text-green-300 whitespace-pre-wrap'}>
            {l.text}
          </div>
        ))}
        <div className="flex items-center text-cyan-300">
          <span>{cwd}&gt; </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { run(input); setInput(''); }
            }}
            className="flex-1 bg-transparent outline-none ml-1 text-green-200"
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
