import { useDesignStore } from '../../store/design-store';
import { fontPairings } from '../../data/font-pairings';
import { typeScaleRatios } from '../../data/defaults';

export function TypographyControls() {
  const typography = useDesignStore((s) => s.system.typography);
  const updateTypography = useDesignStore((s) => s.updateTypography);

  const currentPairing = fontPairings.find(
    (p) => p.heading === typography.headingFont && p.body === typography.bodyFont
  );

  return (
    <div className="space-y-5">
      {/* Font pairing */}
      <div>
        <label className="text-[11px] font-semibold text-gray-500 mb-1.5 block">Font Pairing</label>
        <select
          value={currentPairing?.id || 'custom'}
          onChange={(e) => {
            const pairing = fontPairings.find((p) => p.id === e.target.value);
            if (pairing) {
              updateTypography({
                headingFont: pairing.heading,
                bodyFont: pairing.body,
                monoFont: pairing.mono,
              });
            }
          }}
          className="w-full text-[13px] border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
        >
          {fontPairings.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
          {!currentPairing && <option value="custom">Custom</option>}
        </select>
      </div>

      {/* Base size */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[11px] font-semibold text-gray-500">Base Size</label>
          <span className="text-[11px] font-mono text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
            {typography.baseSize}px
          </span>
        </div>
        <input
          type="range"
          min={12}
          max={22}
          value={typography.baseSize}
          onChange={(e) => updateTypography({ baseSize: Number(e.target.value) })}
          className="w-full accent-blue-500 h-1.5"
        />
      </div>

      {/* Scale ratio */}
      <div>
        <label className="text-[11px] font-semibold text-gray-500 mb-1.5 block">Type Scale</label>
        <select
          value={typography.scaleRatio}
          onChange={(e) => updateTypography({ scaleRatio: Number(e.target.value) })}
          className="w-full text-[13px] border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
        >
          {typeScaleRatios.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {/* Heading weight */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[11px] font-semibold text-gray-500">Heading Weight</label>
          <span className="text-[11px] font-mono text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
            {typography.headingWeight}
          </span>
        </div>
        <input
          type="range"
          min={400}
          max={900}
          step={100}
          value={typography.headingWeight}
          onChange={(e) => updateTypography({ headingWeight: Number(e.target.value) })}
          className="w-full accent-blue-500 h-1.5"
        />
      </div>

      {/* Line height */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[11px] font-semibold text-gray-500">Line Height</label>
          <span className="text-[11px] font-mono text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
            {typography.lineHeight}
          </span>
        </div>
        <input
          type="range"
          min={1.2}
          max={2.0}
          step={0.1}
          value={typography.lineHeight}
          onChange={(e) => updateTypography({ lineHeight: Number(e.target.value) })}
          className="w-full accent-blue-500 h-1.5"
        />
      </div>
    </div>
  );
}
