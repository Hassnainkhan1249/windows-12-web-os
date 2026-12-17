import { useState } from 'react';

export function Edge() {
  const [url, setUrl] = useState('https://www.bing.com');
  const [input, setInput] = useState('https://www.bing.com');

  const go = () => {
    let u = input.trim();
    if (!u.startsWith('http')) u = 'https://' + u;
    setUrl(u);
    setInput(u);
  };

  return (
    <div className="h-full flex flex-col bg-zinc-900">
      <div className="flex items-center gap-2 p-2 bg-zinc-800 border-b border-white/5">
        <div className="flex gap-1 text-white/60">
          <button className="w-7 h-7 rounded hover:bg-white/10">←</button>
          <button className="w-7 h-7 rounded hover:bg-white/10">→</button>
          <button className="w-7 h-7 rounded hover:bg-white/10" onClick={go}>↻</button>
        </div>
        <div className="flex-1 flex items-center bg-zinc-700/50 rounded-full px-4 py-1.5">
          <span className="text-white/40 mr-2">🔒</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && go()}
            className="flex-1 bg-transparent text-white text-sm outline-none"
          />
        </div>
        <button className="text-white/60 px-2">✨</button>
      </div>
      <div className="flex-1 bg-white relative">
        <div className="absolute inset-0 flex items-center justify-center p-8 text-zinc-700 overflow-auto thin-scroll">
          <div className="max-w-md text-center">
            <div className="text-6xl mb-4">🌐</div>
            <h2 className="text-2xl font-semibold mb-2 text-zinc-900">Microsoft Edge — Windows 12</h2>
            <p className="text-sm mb-4">Currently viewing: <span className="text-indigo-600">{url}</span></p>
            <div className="bg-zinc-100 rounded-xl p-6 text-left text-sm">
              <p className="mb-2 font-medium">⚠️ Sandbox Notice</p>
              <p className="text-zinc-600">Real web pages cannot be embedded due to browser security (X-Frame-Options). In a real Windows 12 environment, you'd see live websites here.</p>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              {['Bing','YouTube','GitHub','Office','Outlook','Teams'].map(s => (
                <button key={s} onClick={() => { setInput('https://'+s.toLowerCase()+'.com'); setUrl('https://'+s.toLowerCase()+'.com'); }} className="bg-zinc-100 hover:bg-zinc-200 rounded-lg p-3 text-xs font-medium">{s}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
