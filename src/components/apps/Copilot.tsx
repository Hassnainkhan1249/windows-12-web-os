import { useState } from 'react';

interface Msg { role: 'user' | 'ai'; text: string; }

const responses = [
  "I'd be happy to help with that! In Windows 12, the new Copilot+ features let me run entirely on your device's NPU for privacy.",
  "Great question! You can find that in Settings → System. I can open it for you if you'd like.",
  "Here's what I found: Windows 12 introduces a fully redesigned Start menu, AI-powered Recall, Cocreator in Paint, and a floating taskbar.",
  "That's a creative idea! Let me draft something up for you. Would you like a formal or casual tone?",
  "Of course. Windows 12 supports up to 8K displays at 240Hz and includes built-in DirectStorage 2.0 for blazing-fast game loading.",
];

export function Copilot() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'ai', text: "Hi! I'm Copilot, your AI assistant for Windows 12. Ask me anything — I can help you find settings, summarize files, generate images, or just chat. ✨" },
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 600);
  };

  const suggestions = ['Summarize my documents', 'Change theme to dark', 'Plan my day', 'Generate an image'];

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-zinc-900 to-zinc-950 text-white">
      <div className="flex items-center gap-3 p-4 border-b border-white/5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xl">✨</div>
        <div>
          <div className="font-semibold">Copilot</div>
          <div className="text-xs text-white/50">On-device · Windows 12 Edition</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto thin-scroll p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === 'user' ? 'bg-indigo-500 text-white' : 'bg-white/10 text-white'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-2 flex gap-2 flex-wrap">
        {suggestions.map(s => (
          <button key={s} onClick={() => setInput(s)} className="text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-full">{s}</button>
        ))}
      </div>
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2">
          <button className="text-white/60">📎</button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Message Copilot..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button onClick={send} className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">↑</button>
        </div>
      </div>
    </div>
  );
}
