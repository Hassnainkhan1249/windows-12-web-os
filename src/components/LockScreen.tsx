import { useEffect, useState } from 'react';

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [time, setTime] = useState(new Date());
  const [pin, setPin] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const submit = () => {
    if (pin === '1234' || pin === '') {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => { setError(false); setPin(''); }, 800);
    }
  };

  return (
    <div className="fixed inset-0 wallpaper z-[100] flex flex-col items-center justify-center text-white anim-fade"
      onClick={() => !showLogin && setShowLogin(true)}>
      {!showLogin ? (
        <div className="text-center">
          <div className="text-9xl font-extralight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
          </div>
          <div className="text-2xl font-light mt-2 opacity-90">
            {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          <div className="mt-12 text-sm opacity-70 animate-pulse">Click anywhere to sign in</div>
        </div>
      ) : (
        <div className="text-center anim-rise">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400 mx-auto mb-4 flex items-center justify-center text-5xl">👤</div>
          <div className="text-2xl mb-1">You</div>
          <div className="text-sm opacity-60 mb-6">user@windows12.local</div>
          <input
            autoFocus
            type="password"
            placeholder="PIN (try 1234 or just press Enter)"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            className={`bg-white/20 border border-white/30 rounded-md px-4 py-2 text-white text-center w-72 outline-none ${error ? 'animate-pulse border-red-400' : ''}`}
          />
          <div className="mt-4 text-xs opacity-70">
            <button onClick={submit} className="bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded">Sign in →</button>
          </div>
          <div className="mt-8 flex gap-4 justify-center text-xs opacity-70">
            <button>🌐</button><button>♿</button><button>⏻</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function BootScreen() {
  return (
    <div className="fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center text-white anim-fade">
      <svg viewBox="0 0 24 24" className="w-20 h-20 mb-8">
        <defs>
          <linearGradient id="boot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa"/>
            <stop offset="100%" stopColor="#a78bfa"/>
          </linearGradient>
        </defs>
        <path fill="url(#boot)" d="M3 12V6.75l6-1.32v6.48L3 12m17-9v8.75l-10 .15V5.21L20 3M3 13l6 .09v6.81l-6-1.15V13m17 .25V22l-10-1.91V13.1l10 .15Z"/>
      </svg>
      <div className="flex gap-1.5 mb-2">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="w-2 h-2 rounded-full bg-white/80" style={{
            animation: `pulse 1.4s ease-in-out ${i * 0.15}s infinite`,
          }} />
        ))}
      </div>
      <style>{`
        @keyframes pulse {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
      <div className="mt-8 text-sm opacity-60">Starting Windows 12...</div>
    </div>
  );
}
