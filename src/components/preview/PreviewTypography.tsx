export function PreviewTypography() {
  return (
    <div className="preview-section">
      <div className="preview-section-title">Typography</div>
      <div className="preview-h2" style={{ marginBottom: '8px' }}>The quick brown fox</div>
      <p className="preview-body" style={{ marginBottom: '8px' }}>
        Body text looks like this. It should be easy to read across long paragraphs
        and feel natural at any screen size.
      </p>
      <p className="preview-small">
        Small text for captions and labels &middot; <span className="preview-mono">code_snippet</span>
      </p>
    </div>
  );
}
