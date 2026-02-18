import { useDesignStore } from '../../store/design-store';
import type { ShadowIntensity } from '../../store/types';
import { Button } from '@/components/ui/button';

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
          <Button
            key={opt.value}
            variant={active ? 'secondary' : 'ghost'}
            size="sm"
            className={`justify-center ${active ? 'bg-blue-50 text-blue-700 hover:bg-blue-50' : ''}`}
            onClick={() => updateShadows(opt.value)}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}
