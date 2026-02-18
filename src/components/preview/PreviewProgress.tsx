export function PreviewProgress() {
  const bars = [
    { label: 'Design', value: '85%', width: '85%', color: 'var(--dd-primary)' },
    { label: 'Development', value: '62%', width: '62%', color: 'var(--dd-success)' },
    { label: 'Testing', value: '30%', width: '30%', color: 'var(--dd-warning)' },
  ];

  return (
    <div className="preview-section">
      <div className="preview-section-title">Progress</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {bars.map((bar, i) => (
          <div key={i}>
            <div className="preview-progress-label">
              <span className="preview-body" style={{ fontWeight: 600, fontSize: 'var(--dd-font-size-small)' }}>
                {bar.label}
              </span>
              <span className="preview-small">{bar.value}</span>
            </div>
            <div className="preview-progress-track">
              <div
                className="preview-progress-fill"
                style={{ width: bar.width, background: bar.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

