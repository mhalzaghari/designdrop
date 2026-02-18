import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from './OnboardingLayout';
import type { BorderRadiusPreset } from '../../store/types';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface BorderStepScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

const borderOptions: { value: BorderRadiusPreset; label: string; desc: string; radius: string }[] = [
  { value: 'sharp', label: 'Sharp', desc: 'No rounding, clean edges', radius: '0px' },
  { value: 'slightly-rounded', label: 'Slight', desc: 'Subtle rounding', radius: '4px' },
  { value: 'rounded', label: 'Rounded', desc: 'Friendly, modern feel', radius: '10px' },
  { value: 'pill', label: 'Pill', desc: 'Fully rounded shapes', radius: '20px' },
];

export function BorderStepScreen({ onContinue, onBack }: BorderStepScreenProps) {
  const radiusPreset = useDesignStore((s) => s.system.borders.radiusPreset);
  const updateBorders = useDesignStore((s) => s.updateBorders);

  return (
    <OnboardingLayout step={6} totalSteps={7}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Choose corner style
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Sharp feels serious, round feels friendly
          </p>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-0.5">
          {borderOptions.map((opt) => {
            const active = radiusPreset === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => updateBorders(opt.value)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left ${
                  active ? 'bg-blue-50/60 ring-1 ring-blue-200' : 'hover:bg-accent'
                }`}
              >
                {/* Shape preview */}
                <div
                  className={`w-5 h-5 flex-shrink-0 ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`}
                  style={{ borderRadius: opt.radius }}
                />
                <div className="flex-1 min-w-0">
                  <div className={`text-sm leading-tight ${active ? 'text-foreground font-medium' : 'text-foreground/80'}`}>{opt.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{opt.desc}</div>
                </div>
                {active && <Check className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />}
              </button>
            );
          })}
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

