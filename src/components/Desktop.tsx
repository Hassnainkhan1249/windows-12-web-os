import { useState } from 'react';
import type { AppId } from '../types';
import { APPS } from '../apps';
import { AppIcon } from './AppIcon';

interface Props { onLaunch: (id: AppId) => void; }

const desktopIcons: AppId[] = ['explorer', 'edge', 'about', 'photos'];

export function Desktop({ onLaunch }: Props) {
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<AppId | null>(null);

  const onContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setCtxMenu({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="absolute inset-0" onClick={() => { setCtxMenu(null); setSelected(null); }} onContextMenu={onContextMenu}>
      <div className="grid grid-cols-1 gap-2 p-4" style={{ gridAutoRows: '90px', width: 'fit-content' }}>
        {desktopIcons.map(id => {
          const app = APPS.find(a => a.id === id)!;
          return (
            <button
              key={id}
              onClick={(e) => { e.stopPropagation(); setSelected(id); }}
              onDoubleClick={() => onLaunch(id)}
              className={`flex flex-col items-center gap-1 p-2 rounded ${selected === id ? 'bg-indigo-500/30 ring-1 ring-indigo-400/60' : 'hover:bg-white/10'}`}
              style={{ width: 80 }}
            >
              <AppIcon app={app} size={48} />
              <span className="text-xs text-white text-center leading-tight" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>{app.name}</span>
            </button>
          );
        })}
      </div>

      {ctxMenu && (
        <div
          className="fixed glass rounded-lg py-1 text-white text-sm w-56 anim-pop z-50"
          style={{ left: ctxMenu.x, top: ctxMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          {[
            { label: '👁 View', sub: true },
            { label: '↻ Sort by', sub: true },
            { label: '🔄 Refresh' },
            { divider: true },
            { label: '📋 Paste' },
            { divider: true },
            { label: '🆕 New', sub: true },
            { label: '📺 Display settings', onClick: () => onLaunch('settings') },
            { label: '🎨 Personalize', onClick: () => onLaunch('settings') },
            { label: '⌨️ Open in Terminal', onClick: () => onLaunch('terminal') },
          ].map((it: any, i) => it.divider ? (
            <div key={i} className="border-t border-white/10 my-1" />
          ) : (
            <button
              key={i}
              onClick={() => { it.onClick?.(); setCtxMenu(null); }}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-white/10"
            >
              <span>{it.label}</span>
              {it.sub && <span className="text-white/40">›</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
