export function PreviewTabs() {
  return (
    <div className="preview-section">
      <div className="preview-section-title">Tabs</div>
      <div className="preview-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: 'var(--dd-space-3, 12px) var(--dd-space-4, 16px) 0' }}>
          <div className="preview-tabs">
            <span className="preview-tab preview-tab-active">Overview</span>
            <span className="preview-tab">Analytics</span>
            <span className="preview-tab">Reports</span>
            <span className="preview-tab">Settings</span>
          </div>
        </div>
        <div style={{ padding: 'var(--dd-space-4, 16px)' }}>
          <div className="preview-h4" style={{ marginBottom: '8px' }}>Project Overview</div>
          <p className="preview-body" style={{ lineHeight: '1.7', marginBottom: '12px' }}>
            Track progress across all active workstreams. Your team completed 12 tasks
            this week, a 20% increase from last period.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="preview-badge preview-badge-success">On Track</span>
            <span className="preview-badge preview-badge-info">Sprint 4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

