import { useState } from 'react';
import { vibes } from '../../data/vibes';
import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from '../onboarding/OnboardingLayout';
import { CompactVibeCard } from '../onboarding/CompactTemplateCard';
import { Button } from '@/components/ui/button';

interface VibeSelectionScreenProps {
  onContinue: () => void;
}

export function VibeSelectionScreen({ onContinue }: VibeSelectionScreenProps) {
  const selectVibe = useDesignStore((s) => s.selectVibe);
  const [selectedVibeId, setSelectedVibeId] = useState<string | null>(null);

  const handleVibeSelect = (vibeId: string) => {
    setSelectedVibeId(vibeId);
    selectVibe(vibeId);
  };

  return (
    <OnboardingLayout step={1} totalSteps={7}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Pick your vibe
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Choose a mood — you'll fine-tune everything next
          </p>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-3">
          {vibes.map((vibe) => (
            <CompactVibeCard
              key={vibe.id}
              vibe={vibe}
              isSelected={selectedVibeId === vibe.id}
              onSelect={handleVibeSelect}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 pt-5 pb-6 border-t border-gray-200 flex flex-col items-center">
          <Button
            onClick={onContinue}
            disabled={!selectedVibeId}
            className="w-3/5"
            size="lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
}
