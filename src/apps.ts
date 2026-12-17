import type { AppDef } from './types';

export const APPS: AppDef[] = [
  { id: 'explorer', name: 'File Explorer', icon: '📁', color1: '#fbbf24', color2: '#f59e0b', pinned: true },
  { id: 'edge', name: 'Edge', icon: '🌐', color1: '#0ea5e9', color2: '#6366f1', pinned: true, recommended: true },
  { id: 'settings', name: 'Settings', icon: '⚙️', color1: '#64748b', color2: '#334155', pinned: true },
  { id: 'store', name: 'Microsoft Store', icon: '🛍️', color1: '#06b6d4', color2: '#0891b2', pinned: true },
  { id: 'photos', name: 'Photos', icon: '🖼️', color1: '#ec4899', color2: '#a855f7', pinned: true, recommended: true },
  { id: 'notepad', name: 'Notepad', icon: '📝', color1: '#3b82f6', color2: '#1d4ed8', pinned: true },
  { id: 'calculator', name: 'Calculator', icon: '🧮', color1: '#22c55e', color2: '#15803d', pinned: true },
  { id: 'terminal', name: 'Terminal', icon: '⌨️', color1: '#1f2937', color2: '#000000', pinned: true },
  { id: 'paint', name: 'Paint', icon: '🎨', color1: '#f43f5e', color2: '#e11d48', pinned: true, recommended: true },
  { id: 'copilot', name: 'Copilot', icon: '✨', color1: '#8b5cf6', color2: '#ec4899', pinned: true },
  { id: 'about', name: 'About Windows 12', icon: 'ⓘ', color1: '#0ea5e9', color2: '#3b82f6', recommended: true },
];

export const getApp = (id: string) => APPS.find(a => a.id === id);
