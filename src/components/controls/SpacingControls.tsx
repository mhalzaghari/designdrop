import { useDesignStore } from '../../store/design-store';
import type { SpacingDensity } from '../../store/types';

const densityOptions: { value: SpacingDensity; label: string }[] = [
  { value: 'tight', label: 'Tight' },
  { value: 'default', label: 'Default' },
  { value: 'relaxed', label: 'Relaxed' },
];

export function SpacingControls() {
  const density = useDesignStore((s) => s.system.spacing.density);
  const updateSpacing = useDesignStore((s) => s.updateSpacing);

  return (
    <div className="space-y-1.5">
      {densityOptions.map((opt) => {
        const active = density === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => updateSpacing(opt.value)}
            className={`w-full rounded-xl py-2.5 text-[13px] font-medium text-center transition-all duration-150 ${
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
