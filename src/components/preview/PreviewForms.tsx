export function PreviewForms() {
  return (
    <div className="preview-section">
      <div className="preview-section-title">Forms</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <label className="preview-label">Name</label>
          <input className="preview-input" placeholder="Jane Smith" readOnly />
        </div>
        <div>
          <label className="preview-label">Email</label>
          <input className="preview-input" placeholder="jane@example.com" readOnly />
        </div>
      </div>
    </div>
  );
}
