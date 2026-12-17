import { useState } from 'react';

interface FileItem { name: string; type: 'folder' | 'file'; size?: string; modified: string; icon: string; }

const tree: Record<string, FileItem[]> = {
  'Home': [
    { name: 'Desktop', type: 'folder', modified: 'Today', icon: '🖥️' },
    { name: 'Documents', type: 'folder', modified: 'Yesterday', icon: '📄' },
    { name: 'Downloads', type: 'folder', modified: '2 days ago', icon: '⬇️' },
    { name: 'Pictures', type: 'folder', modified: 'Last week', icon: '🖼️' },
    { name: 'Music', type: 'folder', modified: 'Last month', icon: '🎵' },
    { name: 'Videos', type: 'folder', modified: 'Last month', icon: '🎬' },
  ],
  'Documents': [
    { name: 'Project Phoenix.docx', type: 'file', size: '34 KB', modified: '10:32 AM', icon: '📘' },
    { name: 'Budget 2026.xlsx', type: 'file', size: '128 KB', modified: 'Yesterday', icon: '📗' },
    { name: 'Pitch Deck.pptx', type: 'file', size: '4.2 MB', modified: '2 days ago', icon: '📙' },
    { name: 'Notes.txt', type: 'file', size: '2 KB', modified: 'Last week', icon: '📄' },
  ],
  'Downloads': [
    { name: 'Windows12-ISO.iso', type: 'file', size: '5.4 GB', modified: 'Today', icon: '💿' },
    { name: 'setup.exe', type: 'file', size: '128 MB', modified: 'Today', icon: '⚙️' },
    { name: 'wallpaper.jpg', type: 'file', size: '8.2 MB', modified: 'Yesterday', icon: '🖼️' },
  ],
  'Pictures': [
    { name: 'Vacation.jpg', type: 'file', size: '3.1 MB', modified: 'Last week', icon: '🏖️' },
    { name: 'Family.png', type: 'file', size: '2.4 MB', modified: 'Last month', icon: '👨‍👩‍👧' },
    { name: 'Screenshot.png', type: 'file', size: '480 KB', modified: 'Today', icon: '📸' },
  ],
  'Desktop': [
    { name: 'README.md', type: 'file', size: '1 KB', modified: 'Today', icon: '📝' },
  ],
  'Music': [],
  'Videos': [],
};

export function Explorer() {
  const [path, setPath] = useState<string[]>(['Home']);
  const current = path[path.length - 1];
  const items = tree[current] || [];

  return (
    <div className="h-full flex flex-col bg-zinc-900 text-white">
      <div className="flex items-center gap-2 p-2 bg-zinc-800 border-b border-white/5">
        <button onClick={() => path.length > 1 && setPath(path.slice(0, -1))} className="w-7 h-7 rounded hover:bg-white/10 disabled:opacity-30" disabled={path.length<=1}>←</button>
        <button className="w-7 h-7 rounded hover:bg-white/10 opacity-30">→</button>
        <button className="w-7 h-7 rounded hover:bg-white/10">↑</button>
        <div className="flex-1 flex items-center bg-zinc-700/50 rounded px-3 py-1.5 text-sm">
          <span className="text-white/40 mr-2">📁</span>
          {path.map((p, i) => (
            <span key={i} className="flex items-center">
              {i > 0 && <span className="text-white/30 mx-1">›</span>}
              <button onClick={() => setPath(path.slice(0, i+1))} className="hover:text-indigo-300">{p}</button>
            </span>
          ))}
        </div>
        <input placeholder="🔍 Search" className="bg-zinc-700/50 rounded px-3 py-1.5 text-sm outline-none w-48" />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-56 bg-zinc-950/40 border-r border-white/5 p-2 overflow-y-auto thin-scroll text-sm">
          <div className="text-xs text-white/40 px-2 py-1 mt-2">Quick access</div>
          {['Home','Desktop','Documents','Downloads','Pictures','Music','Videos'].map(n => (
            <button key={n} onClick={() => setPath(['Home', n].filter((x,i) => i===0||x!=='Home') as string[])} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/10 ${current===n?'bg-white/10':''}`}>
              <span>{n==='Home'?'🏠':n==='Desktop'?'🖥️':n==='Documents'?'📄':n==='Downloads'?'⬇️':n==='Pictures'?'🖼️':n==='Music'?'🎵':'🎬'}</span>
              {n}
            </button>
          ))}
          <div className="text-xs text-white/40 px-2 py-1 mt-3">This PC</div>
          <div className="px-2 py-1.5 text-white/70">💽 Local Disk (C:) — 412 GB free</div>
          <div className="px-2 py-1.5 text-white/70">💾 Data (D:) — 1.2 TB free</div>
        </aside>
        <main className="flex-1 overflow-y-auto thin-scroll p-2">
          <div className="grid grid-cols-[1fr_120px_120px_100px] text-xs text-white/50 border-b border-white/5 px-3 py-2">
            <div>Name</div><div>Date modified</div><div>Size</div><div>Type</div>
          </div>
          {items.map(item => (
            <div
              key={item.name}
              onDoubleClick={() => item.type === 'folder' && setPath([...path, item.name])}
              className="grid grid-cols-[1fr_120px_120px_100px] items-center px-3 py-2 rounded hover:bg-white/10 cursor-pointer text-sm"
            >
              <div className="flex items-center gap-2"><span className="text-lg">{item.icon}</span>{item.name}</div>
              <div className="text-white/60 text-xs">{item.modified}</div>
              <div className="text-white/60 text-xs">{item.size || ''}</div>
              <div className="text-white/60 text-xs">{item.type === 'folder' ? 'Folder' : 'File'}</div>
            </div>
          ))}
          {items.length === 0 && <div className="text-center text-white/40 py-12">This folder is empty</div>}
        </main>
      </div>
      <div className="px-3 py-1 text-xs text-white/50 bg-zinc-800 border-t border-white/5">{items.length} items</div>
    </div>
  );
}
