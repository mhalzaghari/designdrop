import { useState, useRef, useEffect } from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';
import { useDesignStore } from '../../store/design-store';
import { OnboardingLayout } from './OnboardingLayout';
import { getTextColorForBg } from '../../lib/color-utils';
import type { ColorPalette } from '../../store/types';
import { Button } from '@/components/ui/button';

interface ColorStepScreenProps {
  onContinue: () => void;
  onBack: () => void;
}

type ColorFocus = 'brand' | 'neutrals' | 'semantic';

const colorSubSteps: { title: string; subtitle: string; focus: ColorFocus; items: { label: string; key: keyof ColorPalette }[] }[] = [
  {
    title: 'Brand colors',
    subtitle: 'Your primary identity — CTAs, links, and accents',
    focus: 'brand',
    items: [
      { label: 'Primary', key: 'primary' },
      { label: 'Secondary', key: 'secondary' },
      { label: 'Accent', key: 'accent' },
    ],
  },
  {
    title: 'Backgrounds & text',
    subtitle: 'The backbone — backgrounds, text, and borders',
    focus: 'neutrals',
    items: [
      { label: 'Background', key: 'background' },
      { label: 'Surface', key: 'surface' },
      { label: 'Text', key: 'text' },
      { label: 'Border', key: 'border' },
    ],
  },
  {
    title: 'Semantic colors',
    subtitle: 'Feedback cues — success, warnings, and errors',
    focus: 'semantic',
    items: [
      { label: 'Success', key: 'success' },
      { label: 'Warning', key: 'warning' },
      { label: 'Error', key: 'error' },
      { label: 'Info', key: 'info' },
    ],
  },
];

function Swatch({ label, value, isActive, onSelect }: { label: string; value: string; isActive: boolean; onSelect: () => void }) {
  const textColor = getTextColorForBg(value);
  return (
    <button
      onClick={onSelect}
      className={`flex flex-col items-center gap-2 group transition-all duration-150 ${isActive ? 'scale-105' : ''}`}
    >
      <div
        className={`w-12 h-12 rounded-xl shadow-sm transition-all duration-150 ring-1 ring-black/10 ${
          isActive
            ? 'ring-2 ring-blue-500 ring-offset-2'
            : 'group-hover:ring-2 group-hover:ring-gray-300 group-hover:ring-offset-1'
        }`}
        style={{ backgroundColor: value }}
      >
        <div
          className="w-full h-full rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: textColor }}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z" />
          </svg>
        </div>
      </div>
      <span className="text-[11px] font-medium text-gray-500 leading-tight text-center">{label}</span>
    </button>
  );
}

export function ColorStepScreen({ onContinue, onBack }: ColorStepScreenProps) {
  const colors = useDesignStore((s) => s.system.colors);
  const updateColors = useDesignStore((s) => s.updateColors);
  const [subStep, setSubStep] = useState(0);
  const [activeKey, setActiveKey] = useState<keyof ColorPalette | null>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const current = colorSubSteps[subStep];

  const handleChange = (key: keyof ColorPalette, value: string) => {
    updateColors({ [key]: value });
  };

  const handleContinue = () => {
    if (subStep < colorSubSteps.length - 1) {
      setSubStep(subStep + 1);
      setActiveKey(null);
    } else {
      onContinue();
    }
  };

  const handleBack = () => {
    if (subStep > 0) {
      setSubStep(subStep - 1);
      setActiveKey(null);
    } else {
      onBack();
    }
  };

  useEffect(() => {
    if (!activeKey) return;
    const handleClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setActiveKey(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [activeKey]);

  return (
    <OnboardingLayout step={4} totalSteps={7} colorFocus={current.focus}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-sm font-semibold text-gray-900">Adjust your colors</h2>
          <p className="text-xs text-gray-400 mt-1">
            Step {subStep + 1} of {colorSubSteps.length} — {current.subtitle.toLowerCase()}
          </p>
        </div>

        {/* Scrollable content — vertical stepper */}
        <div className="flex-1 overflow-y-auto px-5 pb-4">
          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-[13px] top-3 bottom-3 w-px bg-gray-200" />

            <div className="space-y-1">
              {colorSubSteps.map((s, i) => {
                const isCompleted = i < subStep;
                const isActive = i === subStep;
                const isUpcoming = i > subStep;

                return (
                  <div key={s.focus} className="relative">
                    {/* Step row */}
                    <div className="flex items-start gap-3">
                      {/* Step indicator */}
                      <div className={`relative z-10 w-[27px] h-[27px] rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isCompleted
                          ? 'bg-gray-900 text-white'
                          : isActive
                            ? 'bg-gray-900 text-white ring-4 ring-gray-900/10'
                            : 'bg-gray-100 text-gray-400 border border-gray-200'
                      }`}>
                        {isCompleted ? (
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                          </svg>
                        ) : (
                          <span className="text-[11px] font-bold">{i + 1}</span>
                        )}
                      </div>

                      {/* Content */}
                      <div className={`flex-1 min-w-0 transition-opacity duration-300 ${isUpcoming ? 'opacity-40' : 'opacity-100'}`}>
                        {/* Title row */}
                        <div className={`flex items-center gap-2 ${isActive ? 'mb-1' : isCompleted ? 'mb-2' : ''}`}>
                          <span className={`text-[13px] font-semibold ${isActive ? 'text-gray-900' : isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>
                            {s.title}
                          </span>
                        </div>

                        {/* Completed — show mini swatch dots */}
                        {isCompleted && (
                          <div className="flex items-center gap-1.5 pb-3">
                            {s.items.map(({ key }) => (
                              <div
                                key={key}
                                className="w-5 h-5 rounded-md ring-1 ring-black/10"
                                style={{ backgroundColor: colors[key] }}
                              />
                            ))}
                          </div>
                        )}

                        {/* Active — show subtitle + swatches + picker */}
                        {isActive && (
                          <div className="pb-4">
                            <p className="text-[12px] text-gray-400 mb-4">{s.subtitle}</p>
                            <div className="flex flex-wrap gap-4 mb-4">
                              {s.items.map(({ label, key }) => (
                                <Swatch
                                  key={key}
                                  label={label}
                                  value={colors[key]}
                                  isActive={activeKey === key}
                                  onSelect={() => setActiveKey(activeKey === key ? null : key)}
                                />
                              ))}
                            </div>

                            {activeKey && s.items.some((item) => item.key === activeKey) && (
                              <div ref={pickerRef} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-medium text-gray-700">
                                    {s.items.find((item) => item.key === activeKey)?.label}
                                  </span>
                                  <Button variant="ghost" size="icon-xs" onClick={() => setActiveKey(null)}>
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                  </Button>
                                </div>
                                <HexColorPicker
                                  color={colors[activeKey]}
                                  onChange={(c) => handleChange(activeKey, c)}
                                  style={{ width: '100%', height: '160px' }}
                                />
                                <div className="flex items-center gap-2 bg-white rounded-lg px-2.5 py-1.5 ring-1 ring-gray-200">
                                  <span className="text-[10px] text-gray-400 font-mono">#</span>
                                  <HexColorInput
                                    color={colors[activeKey]}
                                    onChange={(c) => handleChange(activeKey, c)}
                                    className="flex-1 text-xs font-mono bg-transparent border-0 focus:outline-none uppercase text-gray-700"
                                  />
                                  <div className="w-5 h-5 rounded-md ring-1 ring-black/10" style={{ backgroundColor: colors[activeKey] }} />
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Upcoming — just the title, padding for spacing */}
                        {isUpcoming && <div className="pb-3" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pt-5 pb-6 border-t border-gray-200 flex flex-col items-center gap-4">
          <Button onClick={handleContinue} className="w-3/5" size="lg">
            Continue
          </Button>
          <Button variant="ghost" onClick={handleBack}>
            Back
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
}

