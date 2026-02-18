import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from './OnboardingLayout';
import type { ShadowIntensity } from '../../store/types';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface ShadowStepScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

const shadowOptions: { value: ShadowIntensity; label: string; desc: string; shadow: string }[] = [
  { value: 'none', label: 'None', desc: 'Flat, no shadows', shadow: 'none' },
  { value: 'subtle', label: 'Subtle', desc: 'Light, barely there', shadow: '0 1px 3px rgba(0,0,0,0.1)' },
  { value: 'medium', label: 'Medium', desc: 'Balanced depth', shadow: '0 4px 12px rgba(0,0,0,0.15)' },
  { value: 'dramatic', label: 'Bold', desc: 'Strong, pronounced', shadow: '0 8px 24px rgba(0,0,0,0.2)' },
];

export function ShadowStepScreen({ onContinue, onBack }: ShadowStepScreenProps) {
  const intensity = useDesignStore((s) => s.system.shadows.intensity);
  const updateShadows = useDesignStore((s) => s.updateShadows);

  return (
    <OnboardingLayout step={7} totalSteps={7}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Choose shadow depth
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Shadows create hierarchy — more depth, more dimension
          </p>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-0.5">
          {shadowOptions.map((opt) => {
            const active = intensity === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => updateShadows(opt.value)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left ${
                  active ? 'bg-blue-50/60 ring-1 ring-blue-200' : 'hover:bg-accent'
                }`}
              >
                {/* Shadow preview card */}
                <div
                  className="w-5 h-5 flex-shrink-0 bg-white rounded-lg border border-border"
                  style={{ boxShadow: opt.shadow }}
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
            Finish & Open Editor
          </Button>
          <Button variant="ghost" onClick={onBack}>
            Back
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
}

