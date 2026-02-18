import { useDesignStore } from '../../store/design-store';
import { PreviewPanel } from './PreviewPanel';
import { FontStep } from '../wizard/FontStep';

const TOTAL_STEPS = 1; // We'll increase this as we add more steps

export function WizardShell() {
  const wizardStep = useDesignStore((s) => s.wizardStep);
  const setStep = useDesignStore((s) => s.setStep);

  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Left: back */}
          <button
            onClick={() => setStep('vibe')}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          {/* Center: branding */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">D</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">DesignDrop</span>
          </div>

          {/* Right: step count */}
          <span className="text-xs text-gray-400">
            {wizardStep} / {TOTAL_STEPS}
          </span>
        </div>
      </div>

      {/* Step content */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {wizardStep === 1 && <FontStep />}

        {/* Continue button */}
        <div className="mt-8 flex justify-center">
          <button
            className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Live preview */}
      <PreviewPanel />
    </div>
  );
}

