import { useState } from 'react';

const photos = [
  { id: 1, hue: 220, label: 'Sunset Mountain' },
  { id: 2, hue: 320, label: 'City Lights' },
  { id: 3, hue: 160, label: 'Forest Trail' },
  { id: 4, hue: 30, label: 'Desert Dunes' },
  { id: 5, hue: 280, label: 'Aurora' },
  { id: 6, hue: 200, label: 'Ocean Wave' },
  { id: 7, hue: 100, label: 'Spring Bloom' },
  { id: 8, hue: 0, label: 'Autumn Leaves' },
  { id: 9, hue: 240, label: 'Night Sky' },
  { id: 10, hue: 350, label: 'Cherry Blossom' },
  { id: 11, hue: 60, label: 'Sunflower Field' },
  { id: 12, hue: 180, label: 'Tropical Reef' },
];

export function Photos() {
  const [selected, setSelected] = useState<typeof photos[0] | null>(null);

  return (
    <div className="h-full flex flex-col bg-zinc-900 text-white">
      <div className="flex items-center gap-2 p-3 bg-zinc-800 border-b border-white/5">
        <h2 className="font-semibold">Photos</h2>
        <div className="flex gap-1 ml-4 text-sm">
          <button className="px-3 py-1 rounded bg-white/10">Collection</button>
          <button className="px-3 py-1 rounded hover:bg-white/10">Albums</button>
          <button className="px-3 py-1 rounded hover:bg-white/10">People</button>
          <button className="px-3 py-1 rounded hover:bg-white/10">Folders</button>
        </div>
        <button className="ml-auto px-3 py-1 text-sm rounded bg-indigo-500 hover:bg-indigo-400">✨ AI Edit</button>
      </div>
      {selected ? (
        <div className="flex-1 flex flex-col bg-black">
          <div className="flex items-center justify-between p-3 bg-zinc-900 border-b border-white/5">
            <button onClick={() => setSelected(null)} className="text-sm hover:text-indigo-300">← Back</button>
            <div className="text-sm">{selected.label}</div>
            <div className="flex gap-2 text-sm">
              <button className="px-2 hover:text-indigo-300">↻</button>
              <button className="px-2 hover:text-indigo-300">✂️</button>
              <button className="px-2 hover:text-indigo-300">⬇️</button>
              <button className="px-2 hover:text-indigo-300">🗑️</button>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full h-full max-w-3xl rounded-xl shadow-2xl"
              style={{ background: `linear-gradient(135deg, hsl(${selected.hue}, 70%, 60%), hsl(${(selected.hue+60)%360}, 70%, 40%))` }} />
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto thin-scroll p-4">
          <div className="text-xs text-white/50 mb-2">Today</div>
          <div className="grid grid-cols-4 gap-2">
            {photos.map(p => (
              <button key={p.id} onClick={() => setSelected(p)} className="aspect-square rounded-lg overflow-hidden hover:ring-2 ring-indigo-400 transition relative group"
                style={{ background: `linear-gradient(135deg, hsl(${p.hue}, 70%, 60%), hsl(${(p.hue+60)%360}, 70%, 40%))` }}>
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/70 to-transparent text-xs text-left opacity-0 group-hover:opacity-100 transition">
                  {p.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
