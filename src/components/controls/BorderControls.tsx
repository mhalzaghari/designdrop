import { useDesignStore } from '../../store/design-store';
import type { BorderRadiusPreset } from '../../store/types';

const borderOptions: { value: BorderRadiusPreset; label: string; radius: string }[] = [
  { value: 'sharp', label: 'Sharp', radius: '0px' },
  { value: 'slightly-rounded', label: 'Slight', radius: '4px' },
  { value: 'rounded', label: 'Round', radius: '10px' },
  { value: 'pill', label: 'Pill', radius: '20px' },
];

export function BorderControls() {
  const radiusPreset = useDesignStore((s) => s.system.borders.radiusPreset);
  const updateBorders = useDesignStore((s) => s.updateBorders);

  return (
    <div className="grid grid-cols-2 gap-1.5">
      {borderOptions.map((opt) => {
        const active = radiusPreset === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => updateBorders(opt.value)}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 transition-all duration-150 ${
              active
                ? 'bg-blue-50 ring-2 ring-blue-500/30'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div
              className={`w-5 h-5 flex-shrink-0 ${active ? 'bg-blue-300' : 'bg-gray-300'}`}
              style={{ borderRadius: opt.radius }}
            />
            <span className={`text-[12px] font-medium ${active ? 'text-blue-700' : 'text-gray-500'}`}>
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
