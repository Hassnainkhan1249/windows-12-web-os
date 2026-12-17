import { useState } from 'react';

export function QuickSettings({ onClose }: { onClose: () => void }) {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);
  const [airplane, setAirplane] = useState(false);
  const [night, setNight] = useState(false);
  const [vol, setVol] = useState(60);
  const [bri, setBri] = useState(80);

  const Tile = ({ on, label, icon, onClick }: any) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 p-3 rounded-xl transition ${on ? 'bg-indigo-500 text-white' : 'bg-white/10 hover:bg-white/15 text-white'}`}>
      <span className="text-xl">{icon}</span>
      <span className="text-[10px]">{label}</span>
    </button>
  );

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed bottom-20 right-4 w-80 glass rounded-2xl p-4 z-50 anim-rise text-white">
        <div className="grid grid-cols-3 gap-2 mb-4">
          <Tile on={wifi} icon="📶" label="Wi-Fi" onClick={() => setWifi(!wifi)} />
          <Tile on={bt} icon="🅱️" label="Bluetooth" onClick={() => setBt(!bt)} />
          <Tile on={airplane} icon="✈️" label="Airplane" onClick={() => setAirplane(!airplane)} />
          <Tile on={false} icon="🔋" label="Battery" onClick={() => {}} />
          <Tile on={night} icon="🌙" label="Night light" onClick={() => setNight(!night)} />
          <Tile on={false} icon="🎯" label="Focus" onClick={() => {}} />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span>🔊</span>
            <input type="range" value={vol} onChange={(e) => setVol(+e.target.value)} className="flex-1 accent-indigo-400" />
            <span className="text-xs w-8 text-right">{vol}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>☀️</span>
            <input type="range" value={bri} onChange={(e) => setBri(+e.target.value)} className="flex-1 accent-indigo-400" />
            <span className="text-xs w-8 text-right">{bri}</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400" />
            <span>You</span>
          </div>
          <button className="hover:text-indigo-300">⚙️</button>
        </div>
      </div>
    </>
  );
}

export function NotificationCenter({ onClose, time }: { onClose: () => void; time: Date }) {
  const notifs = [
    { app: 'Outlook', icon: '📧', title: 'New email from team', body: 'Project Phoenix kickoff at 3 PM today', time: '5m ago' },
    { app: 'Teams', icon: '👥', title: 'Sarah mentioned you', body: 'Can you review the latest design?', time: '12m ago' },
    { app: 'Windows Update', icon: '⬆️', title: 'Update ready', body: 'Restart to install KB5028000', time: '1h ago' },
    { app: 'Spotify', icon: '🎵', title: 'New release', body: 'Your favorite artist dropped a new album', time: '3h ago' },
  ];
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed bottom-20 right-4 w-96 glass rounded-2xl p-4 z-50 anim-rise text-white max-h-[80vh] flex flex-col">
        <div className="text-center mb-3">
          <div className="text-4xl font-light">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
          <div className="text-sm text-white/60">{time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        </div>
        {/* Calendar mini */}
        <div className="bg-white/5 rounded-xl p-3 mb-3">
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-white/50 mb-1">
            {['S','M','T','W','T','F','S'].map((d,i) => <div key={i}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {Array.from({ length: 28 }, (_, i) => i + 1).map(d => (
              <div key={d} className={`py-1 rounded ${d === time.getDate() ? 'bg-indigo-500' : 'hover:bg-white/10'}`}>{d}</div>
            ))}
          </div>
        </div>
        <div className="text-xs text-white/60 mb-2">Notifications</div>
        <div className="flex-1 overflow-y-auto thin-scroll space-y-2">
          {notifs.map((n, i) => (
            <div key={i} className="bg-white/5 hover:bg-white/10 rounded-xl p-3 cursor-pointer">
              <div className="flex items-center gap-2 text-xs text-white/60 mb-1">
                <span>{n.icon}</span><span>{n.app}</span><span className="ml-auto">{n.time}</span>
              </div>
              <div className="text-sm font-medium">{n.title}</div>
              <div className="text-xs text-white/70">{n.body}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Widgets({ onClose }: { onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed bottom-20 left-4 w-96 glass rounded-2xl p-4 z-50 anim-rise text-white max-h-[80vh] overflow-y-auto thin-scroll">
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-white/70">San Francisco</div>
                <div className="text-4xl font-light">68°</div>
                <div className="text-xs text-white/70">Partly cloudy</div>
              </div>
              <div className="text-5xl">⛅</div>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-xs text-white/60 mb-1">📈 Stocks</div>
            <div className="text-sm font-medium">MSFT</div>
            <div className="text-lg text-emerald-400">+2.4%</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-xs text-white/60 mb-1">📰 News</div>
            <div className="text-sm">Windows 12 unveiled today</div>
          </div>
          <div className="col-span-2 bg-white/10 rounded-xl p-3">
            <div className="text-xs text-white/60 mb-1">📅 Calendar</div>
            <div className="text-sm font-medium">No events today</div>
            <div className="text-xs text-white/50 mt-1">You're all clear ☀️</div>
          </div>
          <div className="col-span-2 bg-white/10 rounded-xl p-3">
            <div className="text-xs text-white/60 mb-1">✅ To-do</div>
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2"><input type="checkbox" /> Review pull requests</div>
              <div className="flex items-center gap-2"><input type="checkbox" defaultChecked /> <span className="line-through text-white/50">Send report</span></div>
              <div className="flex items-center gap-2"><input type="checkbox" /> Plan weekend</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
