export function About() {
  return (
    <div className="h-full overflow-y-auto thin-scroll bg-gradient-to-br from-zinc-900 via-indigo-950 to-zinc-900 text-white">
      <div className="p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-400 to-cyan-400 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-12 h-12 text-white">
              <path fill="currentColor" d="M3 12V6.75l6-1.32v6.48L3 12m17-9v8.75l-10 .15V5.21L20 3M3 13l6 .09v6.81l-6-1.15V13m17 .25V22l-10-1.91V13.1l10 .15Z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-light">Windows <span className="font-semibold">12</span></h1>
            <p className="text-white/60">Concept Edition · Build 28000.1</p>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 mb-4">
          <h2 className="text-xl font-semibold mb-3">✨ What's New</h2>
          <ul className="space-y-2 text-sm text-white/80">
            <li>🎨 Floating, centered taskbar with adaptive widgets</li>
            <li>🤖 On-device Copilot+ AI with NPU acceleration</li>
            <li>📁 Redesigned File Explorer with semantic search</li>
            <li>🎮 DirectStorage 2.0 for instant game loads</li>
            <li>🔒 Enhanced Pluton security & passkey-first sign-in</li>
            <li>🪟 Dynamic snap layouts powered by AI</li>
            <li>🌈 Mica & Acrylic glass materials throughout</li>
            <li>♿ Voice Access, Live Captions in 50+ languages</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/5 rounded-2xl p-5">
            <h3 className="font-semibold mb-2">System</h3>
            <div className="text-sm text-white/70 space-y-1">
              <div>Edition: Windows 12 Pro</div>
              <div>Architecture: ARM64 / x64</div>
              <div>Kernel: NT 12.0</div>
              <div>Installed: Today</div>
            </div>
          </div>
          <div className="bg-white/5 rounded-2xl p-5">
            <h3 className="font-semibold mb-2">Hardware</h3>
            <div className="text-sm text-white/70 space-y-1">
              <div>Processor: Snapdragon X Elite</div>
              <div>Memory: 32 GB LPDDR5X</div>
              <div>NPU: 45 TOPS</div>
              <div>Storage: 1 TB NVMe</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-500/20 to-pink-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-2">🎯 How to use this demo</h2>
          <ul className="text-sm text-white/80 space-y-1">
            <li>• Click the Windows logo in the taskbar to open the <b>Start menu</b></li>
            <li>• Click any app to launch it in a window</li>
            <li>• <b>Drag</b> windows by their title bar, <b>resize</b> from the corner</li>
            <li>• Use the window controls: minimize, maximize, close</li>
            <li>• Click the time/date to open the <b>Notification Center</b></li>
            <li>• Click the volume/wifi area for <b>Quick Settings</b></li>
            <li>• Right-click the desktop for a context menu</li>
            <li>• Try the <b>Copilot</b> button for AI chat</li>
          </ul>
        </div>

        <div className="mt-6 text-center text-xs text-white/40">
          This is a fan-made concept and is not affiliated with Microsoft.
        </div>
      </div>
    </div>
  );
}
