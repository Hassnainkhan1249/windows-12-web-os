import { APPS } from '../apps';
import type { AppId, WindowState } from '../types';
import { AppIcon } from './AppIcon';

interface Props {
  onStartClick: () => void;
  onAppClick: (id: AppId) => void;
  windows: WindowState[];
  activeId: string | null;
  onWidgetsClick: () => void;
  onCopilotClick: () => void;
  onSearchClick: () => void;
  time: Date;
  onTrayClick: () => void;
  onNotifClick: () => void;
}

export function Taskbar({ onStartClick, onAppClick, windows, activeId, onWidgetsClick, onCopilotClick, onSearchClick, time, onTrayClick, onNotifClick }: Props) {
  const pinned = APPS.filter(a => a.pinned);
  const isOpen = (id: AppId) => windows.some(w => w.appId === id);
  const isActive = (id: AppId) => windows.some(w => w.appId === id && w.id === activeId && !w.minimized);

  return (
    <div className="fixed bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-2 py-1.5 glass rounded-2xl shadow-2xl">
      <button onClick={onWidgetsClick} className="w-11 h-11 rounded-lg hover:bg-white/10 flex items-center justify-center text-xl" title="Widgets">🌤️</button>
      <button onClick={onSearchClick} className="w-11 h-11 rounded-lg hover:bg-white/10 flex items-center justify-center text-lg" title="Search">🔍</button>

      <button onClick={onStartClick} className="w-11 h-11 rounded-lg hover:bg-white/10 flex items-center justify-center" title="Start">
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <defs>
            <linearGradient id="winlogo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa"/>
              <stop offset="100%" stopColor="#a78bfa"/>
            </linearGradient>
          </defs>
          <path fill="url(#winlogo)" d="M3 12V6.75l6-1.32v6.48L3 12m17-9v8.75l-10 .15V5.21L20 3M3 13l6 .09v6.81l-6-1.15V13m17 .25V22l-10-1.91V13.1l10 .15Z"/>
        </svg>
      </button>

      <div className="w-px h-8 bg-white/10 mx-1" />

      {pinned.map(app => (
        <button
          key={app.id}
          onClick={() => onAppClick(app.id)}
          className="w-11 h-11 rounded-lg hover:bg-white/10 flex items-center justify-center relative group"
          title={app.name}
        >
          <AppIcon app={app} size={26} />
          {isOpen(app.id) && (
            <div className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all ${isActive(app.id) ? 'w-5 bg-indigo-400' : 'w-2 bg-white/60'}`} />
          )}
        </button>
      ))}

      <div className="w-px h-8 bg-white/10 mx-1" />

      <button onClick={onCopilotClick} className="w-11 h-11 rounded-lg hover:bg-white/10 flex items-center justify-center text-lg" title="Copilot">
        <span className="bg-gradient-to-br from-violet-400 to-pink-400 bg-clip-text text-transparent">✨</span>
      </button>

      <div className="w-px h-8 bg-white/10 mx-1" />

      <button onClick={onTrayClick} className="px-2 h-11 rounded-lg hover:bg-white/10 flex items-center gap-1.5 text-white text-xs" title="Quick settings">
        <span>📶</span><span>🔊</span><span>🔋</span>
      </button>
      <button onClick={onNotifClick} className="px-2 h-11 rounded-lg hover:bg-white/10 flex flex-col items-end justify-center text-white text-[11px] leading-tight" title="Notifications">
        <div>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        <div>{time.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' })}</div>
      </button>
    </div>
  );
}
