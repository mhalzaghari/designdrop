export function PreviewForms() {
  return (
    <div className="preview-section">
      <div className="preview-section-title">Forms</div>

      {/* Row 1: Name + Email */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div>
          <label className="preview-label">Full Name</label>
          <input className="preview-input" placeholder="Jane Smith" readOnly />
        </div>
        <div>
          <label className="preview-label">Email</label>
          <input className="preview-input" placeholder="jane@example.com" readOnly />
        </div>
      </div>

      {/* Row 2: Select + Input */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div>
          <label className="preview-label">Role</label>
          <select className="preview-select" defaultValue="designer">
            <option value="designer">Designer</option>
            <option value="developer">Developer</option>
            <option value="pm">Product Manager</option>
          </select>
        </div>
        <div>
          <label className="preview-label">Team</label>
          <input className="preview-input" placeholder="e.g. Growth" readOnly />
        </div>
      </div>

      {/* Row 3: Textarea */}
      <div style={{ marginBottom: '16px' }}>
        <label className="preview-label">Bio</label>
        <textarea className="preview-textarea" placeholder="Tell us about yourself..." readOnly />
      </div>

      {/* Row 4: Checkboxes + Toggles */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="preview-checkbox-row">
            <div className="preview-checkbox preview-checkbox-checked">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="preview-checkbox-label">Email notifications</span>
          </div>
          <div className="preview-checkbox-row">
            <div className="preview-checkbox" />
            <span className="preview-checkbox-label">SMS alerts</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="preview-checkbox-row">
            <div className="preview-toggle preview-toggle-on">
              <div className="preview-toggle-knob" />
            </div>
            <span className="preview-checkbox-label">Dark mode</span>
          </div>
          <div className="preview-checkbox-row">
            <div className="preview-toggle">
              <div className="preview-toggle-knob" />
            </div>
            <span className="preview-checkbox-label">Compact view</span>
          </div>
        </div>
      </div>
    </div>
  );
}
