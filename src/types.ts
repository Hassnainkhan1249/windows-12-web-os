export type AppId =
  | 'explorer'
  | 'edge'
  | 'settings'
  | 'store'
  | 'photos'
  | 'notepad'
  | 'calculator'
  | 'terminal'
  | 'paint'
  | 'copilot'
  | 'about';

export interface AppDef {
  id: AppId;
  name: string;
  icon: string; // emoji or letter
  color1: string;
  color2: string;
  pinned?: boolean;
  recommended?: boolean;
}

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
  prev?: { x: number; y: number; width: number; height: number };
}
