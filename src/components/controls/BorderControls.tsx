import { useDesignStore } from '../../store/design-store';
import type { BorderRadiusPreset } from '../../store/types';
import { Button } from '@/components/ui/button';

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
          <Button
            key={opt.value}
            variant={active ? 'secondary' : 'ghost'}
            size="sm"
            className={`justify-start gap-2 ${active ? 'bg-blue-50 text-blue-700 hover:bg-blue-50' : ''}`}
            onClick={() => updateBorders(opt.value)}
          >
            <div
              className={`w-3.5 h-3.5 flex-shrink-0 ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`}
              style={{ borderRadius: opt.radius }}
            />
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}
