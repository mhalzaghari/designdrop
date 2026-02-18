export function PreviewDialog() {
  return (
    <div className="preview-section">
      <div className="preview-section-title">Dialog</div>
      <div className="preview-dialog-backdrop">
        <div className="preview-dialog">
          <div className="preview-dialog-title">Delete project?</div>
          <div className="preview-dialog-body">
            This action cannot be undone. All data associated with this project
            will be permanently removed.
          </div>
          <div className="preview-dialog-actions">
            <button className="preview-btn preview-btn-ghost" style={{ padding: '6px 14px', fontSize: 'var(--dd-font-size-small)' }}>
              Cancel
            </button>
            <button className="preview-btn" style={{
              padding: '6px 14px',
              fontSize: 'var(--dd-font-size-small)',
              background: 'var(--dd-error)',
              color: 'white',
              boxShadow: 'var(--dd-shadow-sm)',
            }}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

