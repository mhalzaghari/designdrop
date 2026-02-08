import { useDesignStore } from '../../store/design-store';

export function PreviewButtons() {
  const toneVoice = useDesignStore((s) => s.system.toneVoice);

  return (
    <div className="preview-section">
      <div className="preview-section-title">Buttons</div>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="preview-btn preview-btn-primary">
          {toneVoice.examples.buttonText}
        </button>
        <button className="preview-btn preview-btn-secondary">
          Learn More
        </button>
        <button className="preview-btn preview-btn-ghost">
          Cancel
        </button>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
        <span className="preview-badge preview-badge-success">Active</span>
        <span className="preview-badge preview-badge-warning">Pending</span>
        <span className="preview-badge preview-badge-error">Failed</span>
        <span className="preview-badge preview-badge-info">Info</span>
      </div>
    </div>
  );
}
