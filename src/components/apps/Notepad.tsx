import { useState } from 'react';

export function Notepad() {
  const [text, setText] = useState(`Welcome to Notepad — Windows 12 Edition\n\nThis is a fully functional notepad. Try typing!\n\n• Multi-tab support (concept)\n• AI-powered suggestions via Copilot\n• Live collaboration\n• Markdown preview\n`);
  return (
    <div className="h-full flex flex-col bg-zinc-900 text-white">
      <div className="flex items-center gap-1 px-2 py-1 bg-zinc-800 border-b border-white/5 text-xs">
        <button className="px-3 py-1 rounded hover:bg-white/10">File</button>
        <button className="px-3 py-1 rounded hover:bg-white/10">Edit</button>
        <button className="px-3 py-1 rounded hover:bg-white/10">View</button>
        <div className="ml-auto text-white/50">Untitled.txt</div>
      </div>
      <div className="flex bg-zinc-850 border-b border-white/5">
        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-xs border-r border-white/5">
          📄 Untitled <span className="text-white/40 hover:text-white">×</span>
        </div>
        <button className="px-3 text-white/50 hover:text-white">+</button>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 bg-transparent text-white p-4 outline-none resize-none font-mono text-sm thin-scroll"
        spellCheck={false}
      />
      <div className="flex justify-between items-center px-4 py-1 text-xs text-white/50 border-t border-white/5 bg-zinc-800">
        <span>Ln 1, Col 1</span>
        <span>{text.length} characters · UTF-8 · Windows (CRLF)</span>
      </div>
    </div>
  );
}
