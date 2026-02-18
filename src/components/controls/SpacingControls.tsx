import { useDesignStore } from '../../store/design-store';
import type { SpacingDensity } from '../../store/types';
import { Button } from '@/components/ui/button';

const densityOptions: { value: SpacingDensity; label: string }[] = [
  { value: 'tight', label: 'Tight' },
  { value: 'default', label: 'Default' },
  { value: 'relaxed', label: 'Relaxed' },
];

export function SpacingControls() {
  const density = useDesignStore((s) => s.system.spacing.density);
  const updateSpacing = useDesignStore((s) => s.updateSpacing);

  return (
    <div className="space-y-1">
      {densityOptions.map((opt) => {
        const active = density === opt.value;
        return (
          <Button
            key={opt.value}
            variant={active ? 'secondary' : 'ghost'}
            size="sm"
            className={`w-full justify-center ${active ? 'bg-blue-50 text-blue-700 hover:bg-blue-50' : ''}`}
            onClick={() => updateSpacing(opt.value)}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}
