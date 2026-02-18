import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from './OnboardingLayout';
import type { SpacingDensity } from '../../store/types';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface SpacingStepScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

const spacingOptions: { value: SpacingDensity; label: string; desc: string; icon: string }[] = [
  { value: 'tight', label: 'Tight', desc: 'Dense, compact layout — more content visible', icon: '▬▬▬' },
  { value: 'default', label: 'Default', desc: 'Balanced spacing — the sweet spot', icon: '▬ ▬ ▬' },
  { value: 'relaxed', label: 'Relaxed', desc: 'Generous breathing room — airy, open feel', icon: '▬  ▬  ▬' },
];

export function SpacingStepScreen({ onContinue, onBack }: SpacingStepScreenProps) {
  const density = useDesignStore((s) => s.system.spacing.density);
  const updateSpacing = useDesignStore((s) => s.updateSpacing);

  return (
    <OnboardingLayout step={5} totalSteps={7}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Choose spacing density
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Tight feels focused, relaxed feels open
          </p>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-0.5">
          {spacingOptions.map((opt) => {
            const active = density === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => updateSpacing(opt.value)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-left ${
                  active ? 'bg-blue-50/60 ring-1 ring-blue-200' : 'hover:bg-accent'
                }`}
              >
                {/* Spacing visual */}
                <div className="flex items-center flex-shrink-0 w-10 justify-center">
                  {opt.value === 'tight' && (
                    <div className="flex gap-0.5">
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                    </div>
                  )}
                  {opt.value === 'default' && (
                    <div className="flex gap-1">
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                    </div>
                  )}
                  {opt.value === 'relaxed' && (
                    <div className="flex gap-1.5">
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                      <div className={`w-2.5 h-5 rounded-sm ${active ? 'bg-blue-400' : 'bg-muted-foreground/30'}`} />
                    </div>
                  )}
                </div>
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

