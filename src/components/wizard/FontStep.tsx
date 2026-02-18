import { useDesignStore } from '../../store/design-store';
import { fontPairings } from '../../data/font-pairings';
import { loadFonts } from '../../lib/font-loader';
import { useEffect } from 'react';

export function FontStep() {
  const typography = useDesignStore((s) => s.system.typography);
  const updateTypography = useDesignStore((s) => s.updateTypography);

  // Pre-load all pairing fonts so the preview text renders correctly
  useEffect(() => {
    const allFonts = fontPairings.flatMap((p) => [p.heading, p.body]);
    loadFonts([...new Set(allFonts)]);
  }, []);

  const currentPairingId = fontPairings.find(
    (p) => p.heading === typography.headingFont && p.body === typography.bodyFont
  )?.id;

  const handleSelect = (pairingId: string) => {
    const pairing = fontPairings.find((p) => p.id === pairingId);
    if (pairing) {
      updateTypography({
        headingFont: pairing.heading,
        bodyFont: pairing.body,
        monoFont: pairing.mono,
      });
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">
          Choose your fonts
        </h2>
        <p className="text-sm text-gray-500">
          Pick a font pairing — you can fine-tune sizes later
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {fontPairings.map((pairing) => {
          const isSelected = currentPairingId === pairing.id;
          return (
            <button
              key={pairing.id}
              onClick={() => handleSelect(pairing.id)}
              className={`
                relative w-full text-left rounded-lg transition-all duration-200 flex flex-col
                bg-white border p-5
                ${
                  isSelected
                    ? 'border-blue-600 shadow-lg ring-1 ring-blue-600'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }
              `}
            >
              {/* Selected check */}
              {isSelected && (
                <div className="absolute top-3 right-3">
                  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Pairing label */}
              <span className="text-xs font-medium text-gray-400 mb-3">
                {pairing.label}
              </span>

              {/* Font preview */}
              <span
                className="text-xl font-bold text-gray-900 leading-tight mb-1"
                style={{ fontFamily: `'${pairing.heading}', sans-serif` }}
              >
                Heading
              </span>
              <span
                className="text-sm text-gray-600 leading-relaxed"
                style={{ fontFamily: `'${pairing.body}', sans-serif` }}
              >
                Body text looks like this.
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

