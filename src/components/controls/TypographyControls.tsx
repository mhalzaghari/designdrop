import { useDesignStore } from '../../store/design-store';
import { fontPairings } from '../../data/font-pairings';
import { typeScaleRatios } from '../../data/defaults';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

export function TypographyControls() {
  const typography = useDesignStore((s) => s.system.typography);
  const updateTypography = useDesignStore((s) => s.updateTypography);

  const currentPairing = fontPairings.find(
    (p) => p.heading === typography.headingFont && p.body === typography.bodyFont
  );

  return (
    <div className="space-y-4">
      {/* Font pairing */}
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Font Pairing</label>
        <Select
          value={currentPairing?.id || 'custom'}
          onValueChange={(val) => {
            const pairing = fontPairings.find((p) => p.id === val);
            if (pairing) {
              updateTypography({
                headingFont: pairing.heading,
                bodyFont: pairing.body,
                monoFont: pairing.mono,
              });
            }
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {fontPairings.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.label}
              </SelectItem>
            ))}
            {!currentPairing && <SelectItem value="custom">Custom</SelectItem>}
          </SelectContent>
        </Select>
      </div>

      {/* Base size */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-muted-foreground">Base Size</label>
          <span className="text-xs font-mono bg-accent text-accent-foreground px-1.5 py-0.5 rounded-md">{typography.baseSize}px</span>
        </div>
        <Slider
          min={12}
          max={22}
          step={1}
          value={[typography.baseSize]}
          onValueChange={([val]) => updateTypography({ baseSize: val })}
        />
      </div>

      {/* Scale ratio */}
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Type Scale</label>
        <Select
          value={String(typography.scaleRatio)}
          onValueChange={(val) => updateTypography({ scaleRatio: Number(val) })}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {typeScaleRatios.map((r) => (
              <SelectItem key={r.value} value={String(r.value)}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Heading weight */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-muted-foreground">Heading Weight</label>
          <span className="text-xs font-mono bg-accent text-accent-foreground px-1.5 py-0.5 rounded-md">{typography.headingWeight}</span>
        </div>
        <Slider
          min={400}
          max={900}
          step={100}
          value={[typography.headingWeight]}
          onValueChange={([val]) => updateTypography({ headingWeight: val })}
        />
      </div>

      {/* Line height */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-muted-foreground">Line Height</label>
          <span className="text-xs font-mono bg-accent text-accent-foreground px-1.5 py-0.5 rounded-md">{typography.lineHeight}</span>
        </div>
        <Slider
          min={1.2}
          max={2.0}
          step={0.1}
          value={[typography.lineHeight]}
          onValueChange={([val]) => updateTypography({ lineHeight: Number(val.toFixed(1)) })}
        />
      </div>
    </div>
  );
}
