import type { AppDef } from '../types';

export function AppIcon({ app, size = 40 }: { app: AppDef; size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-lg shadow-md"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${app.color1}, ${app.color2})`,
        fontSize: size * 0.55,
      }}
    >
      <span style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}>{app.icon}</span>
    </div>
  );
}
