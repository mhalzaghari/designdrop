import { useDesignStore } from '../../store/design-store';
import type { ShadowIntensity } from '../../store/types';

const shadowOptions: { value: ShadowIntensity; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'subtle', label: 'Subtle' },
  { value: 'medium', label: 'Medium' },
  { value: 'dramatic', label: 'Bold' },
];

export function ShadowControls() {
  const intensity = useDesignStore((s) => s.system.shadows.intensity);
  const updateShadows = useDesignStore((s) => s.updateShadows);

  return (
    <div className="grid grid-cols-2 gap-1.5">
      {shadowOptions.map((opt) => {
        const active = intensity === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => updateShadows(opt.value)}
            className={`rounded-xl py-2.5 text-[13px] font-medium text-center transition-all duration-150 ${
              active
                ? 'bg-blue-50 text-blue-700 ring-2 ring-blue-500/30'
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
