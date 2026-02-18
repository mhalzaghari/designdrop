import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from './OnboardingLayout';
import { fontPairings } from '../../data/font-pairings';
import { typeScaleRatios } from '../../data/defaults';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Check } from 'lucide-react';

interface TypographyStepScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

export function TypographyStepScreen({ onContinue, onBack }: TypographyStepScreenProps) {
  const typography = useDesignStore((s) => s.system.typography);
  const updateTypography = useDesignStore((s) => s.updateTypography);

  const currentPairing = fontPairings.find(
    (p) => p.heading === typography.headingFont && p.body === typography.bodyFont
  );

  return (
    <OnboardingLayout step={3} totalSteps={7}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Fine-tune typography
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Adjust size, scale, and weight for the perfect feel
          </p>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-5">
          {/* Current font pairing summary */}
          <div className="bg-accent rounded-xl p-3 ring-1 ring-border">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Current fonts</div>
            <div className="text-sm text-foreground font-medium">{currentPairing?.label || 'Custom'}</div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {typography.headingFont} / {typography.bodyFont}
            </div>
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
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              <span>12px</span>
              <span>22px</span>
            </div>
          </div>

          {/* Type scale */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">Type Scale</label>
            <div className="space-y-0.5">
              {typeScaleRatios.map((r) => {
                const active = typography.scaleRatio === r.value;
                return (
                  <button
                    key={r.value}
                    onClick={() => updateTypography({ scaleRatio: r.value })}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left ${
                      active ? 'bg-blue-50/60 ring-1 ring-blue-200' : 'hover:bg-accent'
                    }`}
                  >
                    <span className={`text-sm leading-tight ${active ? 'text-foreground font-medium' : 'text-foreground/80'}`}>{r.label}</span>
                    {active && <Check className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 ml-auto" />}
                  </button>
                );
              })}
            </div>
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
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              <span>Light</span>
              <span>Black</span>
            </div>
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
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              <span>Tight</span>
              <span>Loose</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pt-5 pb-6 border-t border-gray-200 flex flex-col items-center gap-4">
          <Button onClick={onContinue} className="w-3/5" size="lg">
            Continue
          </Button>
          <Button variant="ghost" onClick={onBack}>
            Back
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
}

