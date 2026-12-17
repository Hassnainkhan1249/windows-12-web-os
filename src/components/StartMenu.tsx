import { useState } from 'react';
import { APPS } from '../apps';
import type { AppId } from '../types';
import { AppIcon } from './AppIcon';

interface Props { onLaunch: (id: AppId) => void; onClose: () => void; onPower: (action: 'sleep' | 'restart' | 'shutdown') => void; }

export function StartMenu({ onLaunch, onClose, onPower }: Props) {
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [showPower, setShowPower] = useState(false);

  const pinned = APPS.filter(a => a.pinned);
  const recommended = APPS.filter(a => a.recommended);
  const filtered = search ? APPS.filter(a => a.name.toLowerCase().includes(search.toLowerCase())) : null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed left-1/2 -translate-x-1/2 bottom-20 w-[640px] max-w-[95vw] glass rounded-2xl text-white shadow-2xl z-50 anim-rise overflow-hidden" style={{ height: 620 }}>
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center bg-white/10 rounded-full px-4 py-2.5">
            <span className="text-white/60 mr-2">🔍</span>
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for apps, settings, files, and AI"
              className="flex-1 bg-transparent outline-none text-sm placeholder-white/40"
            />
            <span className="text-white/40 text-xs">✨</span>
          </div>
        </div>

        <div className="p-5 overflow-y-auto thin-scroll" style={{ height: 'calc(100% - 150px)' }}>
          {filtered ? (
            <div>
              <div className="text-xs text-white/60 mb-3">Search results ({filtered.length})</div>
              <div className="grid grid-cols-6 gap-2">
                {filtered.map(a => (
                  <button key={a.id} onClick={() => { onLaunch(a.id); onClose(); }} className="tile-hover flex flex-col items-center gap-2 p-3 rounded-lg">
                    <AppIcon app={a} size={36} />
                    <span className="text-xs text-center">{a.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium">Pinned</span>
                <button onClick={() => setShowAll(!showAll)} className="text-xs hover:text-indigo-300">All apps ›</button>
              </div>
              <div className="grid grid-cols-6 gap-2 mb-5">
                {(showAll ? APPS : pinned).map(a => (
                  <button key={a.id} onClick={() => { onLaunch(a.id); onClose(); }} className="tile-hover flex flex-col items-center gap-2 p-3 rounded-lg">
                    <AppIcon app={a} size={36} />
                    <span className="text-xs text-center leading-tight">{a.name}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium">Recommended</span>
                <button className="text-xs hover:text-indigo-300">More ›</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {recommended.map(a => (
                  <button key={a.id} onClick={() => { onLaunch(a.id); onClose(); }} className="tile-hover flex items-center gap-3 p-2 rounded-lg">
                    <AppIcon app={a} size={32} />
                    <div className="text-left">
                      <div className="text-xs">{a.name}</div>
                      <div className="text-[10px] text-white/50">Recently added</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-5 py-3 bg-black/30 border-t border-white/5 flex items-center">
          <button className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/10">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400" />
            <span className="text-sm">You</span>
          </button>
          <div className="ml-auto relative">
            <button onClick={() => setShowPower(!showPower)} className="w-9 h-9 rounded hover:bg-white/10 flex items-center justify-center">⏻</button>
            {showPower && (
              <div className="absolute bottom-full right-0 mb-2 glass rounded-lg p-1 w-40 anim-pop">
                <button onClick={() => onPower('sleep')} className="w-full text-left text-sm px-3 py-2 rounded hover:bg-white/10">🌙 Sleep</button>
                <button onClick={() => onPower('restart')} className="w-full text-left text-sm px-3 py-2 rounded hover:bg-white/10">🔄 Restart</button>
                <button onClick={() => onPower('shutdown')} className="w-full text-left text-sm px-3 py-2 rounded hover:bg-white/10">⏻ Shut down</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
