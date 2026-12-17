import { useEffect, useState, useCallback } from 'react';
import type { AppId, WindowState } from './types';
import { getApp } from './apps';
import { Taskbar } from './components/Taskbar';
import { StartMenu } from './components/StartMenu';
import { Window } from './components/Window';
import { Desktop } from './components/Desktop';
import { LockScreen, BootScreen } from './components/LockScreen';
import { QuickSettings, NotificationCenter, Widgets } from './components/ActionCenter';

import { Calculator } from './components/apps/Calculator';
import { Notepad } from './components/apps/Notepad';
import { Terminal } from './components/apps/Terminal';
import { Paint } from './components/apps/Paint';
import { Edge } from './components/apps/Edge';
import { Settings } from './components/apps/Settings';
import { Explorer } from './components/apps/Explorer';
import { Copilot } from './components/apps/Copilot';
import { Photos } from './components/apps/Photos';
import { Store } from './components/apps/Store';
import { About } from './components/apps/About';

type Phase = 'boot' | 'lock' | 'desktop';

const defaultSize: Record<AppId, { w: number; h: number }> = {
  explorer: { w: 900, h: 580 },
  edge: { w: 1000, h: 640 },
  settings: { w: 960, h: 620 },
  store: { w: 900, h: 600 },
  photos: { w: 900, h: 600 },
  notepad: { w: 700, h: 500 },
  calculator: { w: 360, h: 520 },
  terminal: { w: 760, h: 480 },
  paint: { w: 900, h: 600 },
  copilot: { w: 460, h: 640 },
  about: { w: 720, h: 620 },
};

export default function App() {
  const [phase, setPhase] = useState<Phase>('boot');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zCounter, setZCounter] = useState(10);
  const [time, setTime] = useState(new Date());

  const [showStart, setShowStart] = useState(false);
  const [showQuick, setShowQuick] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showWidgets, setShowWidgets] = useState(false);

  // Boot sequence
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('lock'), 2200);
    return () => clearTimeout(t1);
  }, []);

  // Clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const closeAllPopovers = () => {
    setShowStart(false); setShowQuick(false); setShowNotif(false); setShowWidgets(false);
  };

  const launch = useCallback((appId: AppId) => {
    const existing = windows.find(w => w.appId === appId);
    if (existing) {
      setWindows(ws => ws.map(w => w.id === existing.id ? { ...w, minimized: false, zIndex: zCounter + 1 } : w));
      setActiveId(existing.id);
      setZCounter(z => z + 1);
      return;
    }
    const app = getApp(appId)!;
    const size = defaultSize[appId];
    const id = `${appId}-${Date.now()}`;
    const w: WindowState = {
      id, appId, title: app.name,
      x: 80 + (windows.length * 30) % 200,
      y: 60 + (windows.length * 30) % 120,
      width: size.w, height: size.h,
      minimized: false, maximized: false, zIndex: zCounter + 1,
    };
    setWindows(ws => [...ws, w]);
    setActiveId(id);
    setZCounter(z => z + 1);
  }, [windows, zCounter]);

  const focus = (id: string) => {
    setActiveId(id);
    setWindows(ws => ws.map(w => w.id === id ? { ...w, zIndex: zCounter + 1, minimized: false } : w));
    setZCounter(z => z + 1);
  };
  const close = (id: string) => setWindows(ws => ws.filter(w => w.id !== id));
  const minimize = (id: string) => setWindows(ws => ws.map(w => w.id === id ? { ...w, minimized: true } : w));
  const maximize = (id: string) => setWindows(ws => ws.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w));
  const move = (id: string, x: number, y: number) => setWindows(ws => ws.map(w => w.id === id ? { ...w, x, y } : w));
  const resize = (id: string, width: number, height: number) => setWindows(ws => ws.map(w => w.id === id ? { ...w, width, height } : w));

  const taskbarClick = (appId: AppId) => {
    const w = windows.find(x => x.appId === appId);
    if (!w) return launch(appId);
    if (w.minimized || activeId !== w.id) focus(w.id);
    else minimize(w.id);
  };

  const handlePower = (action: 'sleep' | 'restart' | 'shutdown') => {
    setShowStart(false);
    if (action === 'sleep') setPhase('lock');
    else if (action === 'restart') {
      setPhase('boot'); setWindows([]);
      setTimeout(() => setPhase('lock'), 2200);
    } else {
      setPhase('boot'); setWindows([]);
    }
  };

  const renderApp = (appId: AppId) => {
    switch (appId) {
      case 'calculator': return <Calculator />;
      case 'notepad': return <Notepad />;
      case 'terminal': return <Terminal />;
      case 'paint': return <Paint />;
      case 'edge': return <Edge />;
      case 'settings': return <Settings theme={theme} setTheme={setTheme} />;
      case 'explorer': return <Explorer />;
      case 'copilot': return <Copilot />;
      case 'photos': return <Photos />;
      case 'store': return <Store />;
      case 'about': return <About />;
    }
  };

  if (phase === 'boot') return <BootScreen />;
  if (phase === 'lock') return <LockScreen onUnlock={() => setPhase('desktop')} />;

  const wallpaperClass = theme === 'dark' ? 'wallpaper' : 'wallpaper-light';

  return (
    <div className={`fixed inset-0 ${wallpaperClass} overflow-hidden`}>
      {/* Desktop layer */}
      <Desktop onLaunch={launch} />

      {/* Windows */}
      {windows.map(w => (
        <Window
          key={w.id}
          win={w}
          onFocus={() => focus(w.id)}
          onClose={() => close(w.id)}
          onMinimize={() => minimize(w.id)}
          onMaximize={() => maximize(w.id)}
          onMove={(x, y) => move(w.id, x, y)}
          onResize={(width, height) => resize(w.id, width, height)}
        >
          {renderApp(w.appId)}
        </Window>
      ))}

      {/* Popovers */}
      {showStart && <StartMenu onLaunch={launch} onClose={() => setShowStart(false)} onPower={handlePower} />}
      {showQuick && <QuickSettings onClose={() => setShowQuick(false)} />}
      {showNotif && <NotificationCenter onClose={() => setShowNotif(false)} time={time} />}
      {showWidgets && <Widgets onClose={() => setShowWidgets(false)} />}

      {/* Taskbar */}
      <Taskbar
        onStartClick={() => { closeAllPopovers(); setShowStart(true); }}
        onAppClick={taskbarClick}
        windows={windows}
        activeId={activeId}
        onWidgetsClick={() => { closeAllPopovers(); setShowWidgets(true); }}
        onCopilotClick={() => { closeAllPopovers(); launch('copilot'); }}
        onSearchClick={() => { closeAllPopovers(); setShowStart(true); }}
        time={time}
        onTrayClick={() => { closeAllPopovers(); setShowQuick(true); }}
        onNotifClick={() => { closeAllPopovers(); setShowNotif(true); }}
      />
    </div>
  );
}
