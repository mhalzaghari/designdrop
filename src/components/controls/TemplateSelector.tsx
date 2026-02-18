import { useDesignStore } from '../../store/design-store';
import { vibes } from '../../data/vibes';

export function VibeSelector() {
  const vibeId = useDesignStore((s) => s.system.vibeId);
  const selectVibe = useDesignStore((s) => s.selectVibe);

  return (
    <div className="grid grid-cols-1 gap-1">
      {vibes.map((v) => {
        const active = vibeId === v.id;
        return (
          <button
            key={v.id}
            onClick={() => selectVibe(v.id)}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left transition-all duration-150 ${
              active
                ? 'bg-blue-50 ring-2 ring-blue-500/40'
                : 'hover:bg-gray-50'
            }`}
          >
            <span className="text-base">{v.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className={`text-[12px] font-semibold ${active ? 'text-blue-700' : 'text-gray-800'}`}>
                {v.name}
              </div>
              <div className="text-[10px] text-gray-400 leading-snug truncate">{v.description}</div>
            </div>
            {active && (
              <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}
