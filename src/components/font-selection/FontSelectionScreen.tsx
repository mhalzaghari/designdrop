import { useState, useEffect } from 'react';
import { fontPairings } from '../../data/font-pairings';
import { loadFonts } from '../../lib/font-loader';
import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from '../onboarding/OnboardingLayout';
import { CompactFontOption } from '../onboarding/CompactFontOption';
import { Button } from '@/components/ui/button';

const INITIAL_SHOW = 8;

interface FontSelectionScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

export function FontSelectionScreen({ onContinue, onBack }: FontSelectionScreenProps) {
  const typography = useDesignStore((s) => s.system.typography);
  const updateTypography = useDesignStore((s) => s.updateTypography);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const match = fontPairings.find(
      (p) => p.heading === typography.headingFont && p.body === typography.bodyFont
    );
    return match?.id ?? null;
  });
  const [showAll, setShowAll] = useState(false);

  // Pre-load all fonts so preview text renders correctly
  useEffect(() => {
    const allFonts = fontPairings.flatMap((p) => [p.heading, p.body]);
    loadFonts([...new Set(allFonts)]);
  }, []);

  const handleSelect = (pairingId: string) => {
    const pairing = fontPairings.find((p) => p.id === pairingId);
    if (!pairing) return;

    setSelectedId(pairingId);
    updateTypography({
      headingFont: pairing.heading,
      bodyFont: pairing.body,
      monoFont: pairing.mono,
    });
  };

  const visiblePairings = showAll ? fontPairings : fontPairings.slice(0, INITIAL_SHOW);

  return (
    <OnboardingLayout step={2} totalSteps={7}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Choose your fonts
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Fonts set the tone — pick a pairing that feels right
          </p>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-0.5">
          {visiblePairings.map((pairing) => (
            <CompactFontOption
              key={pairing.id}
              pairing={pairing}
              isSelected={selectedId === pairing.id}
              onSelect={handleSelect}
            />
          ))}

          {/* Show All Toggle */}
          {fontPairings.length > INITIAL_SHOW && !showAll && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => setShowAll(true)}
            >
              Show all {fontPairings.length} pairings
            </Button>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pt-5 pb-6 border-t border-gray-200 flex flex-col items-center gap-4">
          <Button
            onClick={onContinue}
            disabled={!selectedId}
            className="w-3/5"
            size="lg"
          >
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

