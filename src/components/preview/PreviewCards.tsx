import { useDesignStore } from '../../store/design-store';

export function PreviewCards() {
  const toneVoice = useDesignStore((s) => s.system.toneVoice);

  return (
    <div className="preview-section">
      <div className="preview-section-title">Components</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Feature card */}
        <div className="preview-card">
          <div className="preview-h4" style={{ marginBottom: '6px' }}>Dashboard</div>
          <p className="preview-small" style={{ marginBottom: '14px' }}>
            Track your key metrics in one place.
          </p>
          <button className="preview-btn preview-btn-primary" style={{ width: '100%' }}>
            {toneVoice.examples.buttonText}
          </button>
        </div>

        {/* Stats card */}
        <div className="preview-card">
          <p className="preview-small" style={{ marginBottom: '2px' }}>Revenue</p>
          <div className="preview-h3" style={{ marginBottom: '6px' }}>$48,352</div>
          <span className="preview-badge preview-badge-success">+12.5%</span>
        </div>
      </div>

      {/* Alerts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
        <div className="preview-alert preview-alert-success">
          {toneVoice.examples.successMessage}
        </div>
        <div className="preview-alert preview-alert-error">
          {toneVoice.examples.errorMessage}
        </div>
      </div>
    </div>
  );
}
