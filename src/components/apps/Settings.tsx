import { useState } from 'react';

const sections = [
  { id: 'system', icon: '🖥️', label: 'System' },
  { id: 'bluetooth', icon: '📶', label: 'Bluetooth & devices' },
  { id: 'network', icon: '🌐', label: 'Network & internet' },
  { id: 'personal', icon: '🎨', label: 'Personalization' },
  { id: 'apps', icon: '📦', label: 'Apps' },
  { id: 'accounts', icon: '👤', label: 'Accounts' },
  { id: 'time', icon: '🕒', label: 'Time & language' },
  { id: 'gaming', icon: '🎮', label: 'Gaming' },
  { id: 'accessibility', icon: '♿', label: 'Accessibility' },
  { id: 'privacy', icon: '🔒', label: 'Privacy & security' },
  { id: 'update', icon: '⬆️', label: 'Windows Update' },
  { id: 'copilot', icon: '✨', label: 'Copilot+ AI' },
];

export function Settings({ theme, setTheme }: { theme: 'dark' | 'light'; setTheme: (t: 'dark' | 'light') => void }) {
  const [active, setActive] = useState('personal');
  const [accent, setAccent] = useState('#6366f1');

  return (
    <div className="h-full flex bg-zinc-900 text-white">
      <aside className="w-64 bg-zinc-950/60 border-r border-white/5 p-3 overflow-y-auto thin-scroll">
        <div className="flex items-center gap-3 p-3 mb-2 rounded-lg bg-white/5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500" />
          <div>
            <div className="text-sm font-medium">You</div>
            <div className="text-xs text-white/50">Local Account</div>
          </div>
        </div>
        <input placeholder="🔍 Find a setting" className="w-full bg-white/5 rounded-md px-3 py-2 text-sm outline-none mb-3" />
        {sections.map(s => (
          <button key={s.id} onClick={() => setActive(s.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left mb-0.5 ${active === s.id ? 'bg-indigo-500/30' : 'hover:bg-white/5'}`}>
            <span>{s.icon}</span>{s.label}
          </button>
        ))}
      </aside>
      <main className="flex-1 p-8 overflow-y-auto thin-scroll">
        {active === 'personal' && (
          <div>
            <h1 className="text-3xl font-semibold mb-6">Personalization</h1>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium mb-3">Theme</h3>
                <div className="flex gap-2">
                  <button onClick={() => setTheme('light')} className={`flex-1 p-4 rounded-lg border ${theme==='light'?'border-indigo-400':'border-white/10'} bg-gradient-to-br from-blue-100 to-pink-100`}>
                    <div className="text-zinc-900 text-sm font-medium">Light</div>
                  </button>
                  <button onClick={() => setTheme('dark')} className={`flex-1 p-4 rounded-lg border ${theme==='dark'?'border-indigo-400':'border-white/10'} bg-gradient-to-br from-indigo-900 to-zinc-900`}>
                    <div className="text-white text-sm font-medium">Dark</div>
                  </button>
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium mb-3">Accent color</h3>
                <div className="grid grid-cols-6 gap-2">
                  {['#6366f1','#ec4899','#f59e0b','#22c55e','#06b6d4','#a855f7','#ef4444','#14b8a6','#3b82f6','#f97316','#84cc16','#0ea5e9'].map(c => (
                    <button key={c} onClick={() => setAccent(c)} className="aspect-square rounded-md border-2" style={{ background: c, borderColor: accent === c ? '#fff' : 'transparent' }} />
                  ))}
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-5 col-span-2">
                <h3 className="font-medium mb-3">Background</h3>
                <div className="aspect-video rounded-lg wallpaper" />
              </div>
            </div>
          </div>
        )}
        {active === 'system' && (
          <div>
            <h1 className="text-3xl font-semibold mb-6">System</h1>
            <div className="bg-gradient-to-r from-indigo-500/20 to-pink-500/20 rounded-xl p-6 mb-4">
              <div className="text-2xl font-light mb-1">Windows 12 Pro</div>
              <div className="text-white/70 text-sm">Build 28000.1 · Copilot+ Edition</div>
              <div className="mt-3 text-xs text-white/60">CPU: Snapdragon X Elite · RAM: 32 GB · NPU: 45 TOPS</div>
            </div>
            {['Display','Sound','Notifications','Focus','Power','Storage','Multitasking','For developers'].map(x => (
              <div key={x} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-lg cursor-pointer">
                <span>{x}</span><span className="text-white/40">›</span>
              </div>
            ))}
          </div>
        )}
        {active === 'update' && (
          <div>
            <h1 className="text-3xl font-semibold mb-6">Windows Update</h1>
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">✓</div>
                <div>
                  <div className="font-medium">You're up to date</div>
                  <div className="text-sm text-white/60">Last checked: just now</div>
                </div>
              </div>
            </div>
            <button className="px-5 py-2 bg-indigo-500 hover:bg-indigo-400 rounded-md text-sm">Check for updates</button>
          </div>
        )}
        {active === 'copilot' && (
          <div>
            <h1 className="text-3xl font-semibold mb-6">Copilot+ AI</h1>
            <p className="text-white/70 mb-4">Manage your AI experiences powered by the on-device NPU.</p>
            {['Recall (Timeline)','Live Captions','Cocreator in Paint','Auto Super Resolution','Click to Do','Voice Access'].map(x => (
              <div key={x} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-lg">
                <span>{x}</span>
                <div className="w-11 h-6 bg-indigo-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full" />
                </div>
              </div>
            ))}
          </div>
        )}
        {!['personal','system','update','copilot'].includes(active) && (
          <div>
            <h1 className="text-3xl font-semibold mb-6 capitalize">{sections.find(s => s.id===active)?.label}</h1>
            <p className="text-white/60">Settings for this section coming soon in this concept demo.</p>
          </div>
        )}
      </main>
    </div>
  );
}
