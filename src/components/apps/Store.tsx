const featured = [
  { name: 'Spotify', cat: 'Music', icon: '🎵', c1: '#22c55e', c2: '#15803d', rating: 4.6 },
  { name: 'Discord', cat: 'Social', icon: '💬', c1: '#5865f2', c2: '#404eed', rating: 4.5 },
  { name: 'WhatsApp', cat: 'Communication', icon: '📱', c1: '#25d366', c2: '#128c7e', rating: 4.4 },
  { name: 'VS Code', cat: 'Developer', icon: '💻', c1: '#0078d4', c2: '#005a9e', rating: 4.9 },
  { name: 'Adobe Photoshop', cat: 'Design', icon: '🎨', c1: '#001e36', c2: '#31a8ff', rating: 4.7 },
  { name: 'Figma', cat: 'Design', icon: '🖌️', c1: '#f24e1e', c2: '#a259ff', rating: 4.8 },
  { name: 'Steam', cat: 'Games', icon: '🎮', c1: '#1b2838', c2: '#66c0f4', rating: 4.6 },
  { name: 'Notion', cat: 'Productivity', icon: '📔', c1: '#000', c2: '#333', rating: 4.7 },
];

export function Store() {
  return (
    <div className="h-full flex flex-col bg-zinc-900 text-white overflow-y-auto thin-scroll">
      <div className="flex items-center gap-3 p-4 bg-zinc-800 border-b border-white/5 sticky top-0 z-10">
        <h2 className="font-semibold text-lg">Microsoft Store</h2>
        <input placeholder="🔍 Search apps, games, movies & more" className="ml-4 flex-1 bg-white/5 rounded px-3 py-2 text-sm outline-none" />
      </div>
      <div className="p-6">
        <div className="rounded-2xl overflow-hidden h-48 mb-6 relative" style={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)' }}>
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <div className="text-xs uppercase tracking-wide text-white/80">Featured</div>
            <div className="text-3xl font-bold">Get Copilot Pro</div>
            <div className="text-sm text-white/80 mt-1">Unlock advanced AI features for Windows 12</div>
            <button className="mt-3 self-start bg-white text-indigo-600 px-4 py-1.5 rounded-md text-sm font-medium">Try free for 30 days</button>
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-3">Top free apps</h3>
        <div className="grid grid-cols-4 gap-3">
          {featured.map(app => (
            <div key={app.name} className="bg-white/5 hover:bg-white/10 rounded-xl p-4 cursor-pointer transition">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-3" style={{ background: `linear-gradient(135deg, ${app.c1}, ${app.c2})` }}>{app.icon}</div>
              <div className="font-medium text-sm">{app.name}</div>
              <div className="text-xs text-white/50">{app.cat}</div>
              <div className="text-xs text-white/70 mt-1">⭐ {app.rating}</div>
              <button className="w-full mt-3 bg-indigo-500 hover:bg-indigo-400 text-xs py-1.5 rounded">Get</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
