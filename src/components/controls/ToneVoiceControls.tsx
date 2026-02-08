import { useDesignStore } from '../../store/design-store';

export function ToneVoiceControls() {
  const toneVoice = useDesignStore((s) => s.system.toneVoice);
  const updateToneVoice = useDesignStore((s) => s.updateToneVoice);

  return (
    <div className="space-y-5">
      {/* Personality */}
      <div>
        <label className="text-[11px] font-semibold text-gray-500 mb-1.5 block">Personality</label>
        <textarea
          value={toneVoice.personality}
          onChange={(e) => updateToneVoice({ personality: e.target.value })}
          rows={2}
          className="w-full text-[13px] border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all placeholder:text-gray-300"
          placeholder="e.g., Friendly and casual, like a smart friend"
        />
      </div>

      {/* Formality */}
      <div>
        <label className="text-[11px] font-semibold text-gray-500 mb-1.5 block">Formality</label>
        <div className="grid grid-cols-3 gap-1.5">
          {(['casual', 'neutral', 'formal'] as const).map((val) => {
            const active = toneVoice.formality === val;
            return (
              <button
                key={val}
                onClick={() => updateToneVoice({ formality: val })}
                className={`rounded-lg py-2 text-[12px] font-medium capitalize transition-all duration-150 ${
                  active
                    ? 'bg-blue-50 text-blue-700 ring-2 ring-blue-500/40'
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>
      </div>

      {/* Enthusiasm */}
      <div>
        <label className="text-[11px] font-semibold text-gray-500 mb-1.5 block">Energy</label>
        <div className="grid grid-cols-3 gap-1.5">
          {(['understated', 'balanced', 'energetic'] as const).map((val) => {
            const active = toneVoice.enthusiasm === val;
            return (
              <button
                key={val}
                onClick={() => updateToneVoice({ enthusiasm: val })}
                className={`rounded-lg py-2 text-[12px] font-medium capitalize transition-all duration-150 ${
                  active
                    ? 'bg-blue-50 text-blue-700 ring-2 ring-blue-500/40'
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>
      </div>

      {/* Writing examples */}
      <div className="space-y-3">
        <label className="text-[11px] font-semibold text-gray-500 block">Writing Examples</label>
        {[
          { key: 'buttonText' as const, label: 'Button', placeholder: 'e.g., Get Started' },
          { key: 'emptyState' as const, label: 'Empty state', placeholder: 'e.g., Nothing here yet...' },
          { key: 'errorMessage' as const, label: 'Error', placeholder: 'e.g., Something went wrong' },
          { key: 'successMessage' as const, label: 'Success', placeholder: 'e.g., All done!' },
        ].map((field) => (
          <div key={field.key}>
            <div className="text-[10px] font-medium text-gray-400 mb-1">{field.label}</div>
            <input
              type="text"
              value={toneVoice.examples[field.key]}
              onChange={(e) =>
                updateToneVoice({
                  examples: { ...toneVoice.examples, [field.key]: e.target.value },
                })
              }
              className="w-full text-[13px] border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all placeholder:text-gray-300"
              placeholder={field.placeholder}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
