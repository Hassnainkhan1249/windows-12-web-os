import { useRef, useEffect } from 'react';
import type { WindowState } from '../types';
import { getApp } from '../apps';
import { AppIcon } from './AppIcon';

interface Props {
  win: WindowState;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
  children: React.ReactNode;
}

export function Window({ win, onFocus, onClose, onMinimize, onMaximize, onMove, onResize, children }: Props) {
  const app = getApp(win.appId)!;
  const dragData = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null);
  const resizeData = useRef<{ startX: number; startY: number; ow: number; oh: number } | null>(null);

  const onTitleDown = (e: React.PointerEvent) => {
    if (win.maximized) return;
    onFocus();
    dragData.current = { startX: e.clientX, startY: e.clientY, ox: win.x, oy: win.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onTitleMove = (e: React.PointerEvent) => {
    if (!dragData.current) return;
    const dx = e.clientX - dragData.current.startX;
    const dy = e.clientY - dragData.current.startY;
    onMove(dragData.current.ox + dx, Math.max(0, dragData.current.oy + dy));
  };
  const onTitleUp = () => { dragData.current = null; };

  const onResizeDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    onFocus();
    resizeData.current = { startX: e.clientX, startY: e.clientY, ow: win.width, oh: win.height };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onResizeMove = (e: React.PointerEvent) => {
    if (!resizeData.current) return;
    const dx = e.clientX - resizeData.current.startX;
    const dy = e.clientY - resizeData.current.startY;
    onResize(Math.max(360, resizeData.current.ow + dx), Math.max(240, resizeData.current.oh + dy));
  };
  const onResizeUp = () => { resizeData.current = null; };

  useEffect(() => {
    // ensure no drag state if becomes maximized
    if (win.maximized) dragData.current = null;
  }, [win.maximized]);

  if (win.minimized) return null;

  const style: React.CSSProperties = win.maximized
    ? { left: 0, top: 0, width: '100vw', height: 'calc(100vh - 64px)', borderRadius: 0 }
    : { left: win.x, top: win.y, width: win.width, height: win.height };

  return (
    <div
      onMouseDown={onFocus}
      className="absolute anim-rise win-shadow rounded-lg overflow-hidden flex flex-col"
      style={{ ...style, zIndex: win.zIndex }}
    >
      <div
        onPointerDown={onTitleDown}
        onPointerMove={onTitleMove}
        onPointerUp={onTitleUp}
        onDoubleClick={onMaximize}
        className="flex items-center h-9 bg-zinc-800/95 backdrop-blur text-white text-xs cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-2 px-3">
          <AppIcon app={app} size={18} />
          <span>{win.title}</span>
        </div>
        <div className="ml-auto flex h-full">
          <button onClick={(e) => { e.stopPropagation(); onMinimize(); }} className="w-11 hover:bg-white/10 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10"><line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1"/></svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); onMaximize(); }} className="w-11 hover:bg-white/10 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10"><rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor" strokeWidth="1" fill="none"/></svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="w-11 hover:bg-red-500 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10"><line x1="0" y1="0" x2="10" y2="10" stroke="currentColor" strokeWidth="1"/><line x1="10" y1="0" x2="0" y2="10" stroke="currentColor" strokeWidth="1"/></svg>
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden bg-zinc-900 relative">
        {children}
      </div>
      {!win.maximized && (
        <div
          onPointerDown={onResizeDown}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeUp}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize"
          style={{ background: 'linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.2) 50%)' }}
        />
      )}
    </div>
  );
}
