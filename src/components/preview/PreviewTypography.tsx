import { useDesignStore } from '../../store/design-store';

export function PreviewTypography() {
  const toneVoice = useDesignStore((s) => s.system.toneVoice);

  return (
    <div className="preview-section">
      {/* Hero area */}
      <div style={{ marginBottom: '10px' }}>
        <span className="preview-badge preview-badge-accent">✨ New Feature</span>
      </div>
      <div className="preview-h1" style={{ marginBottom: '12px' }}>
        Build something people love
      </div>
      <p className="preview-body" style={{ marginBottom: '20px', lineHeight: '1.7', maxWidth: '520px' }}>
        Design systems that scale. Ship faster with tokens that keep your team aligned
        from prototype to production.{' '}
        <span className="preview-link-accent">See how it works →</span>
      </p>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <button className="preview-btn preview-btn-primary">
          {toneVoice.examples.buttonText}
        </button>
        <button className="preview-btn preview-btn-secondary">
          Learn More
        </button>
      </div>

      {/* Type scale showcase */}
      <div className="preview-section-title">Type Scale</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <span className="preview-small" style={{ width: '28px', flexShrink: 0, opacity: 0.5 }}>H1</span>
          <span className="preview-h1" style={{ marginBottom: 0 }}>Heading One</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <span className="preview-small" style={{ width: '28px', flexShrink: 0, opacity: 0.5 }}>H2</span>
          <span className="preview-h2" style={{ marginBottom: 0 }}>Heading Two</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <span className="preview-small" style={{ width: '28px', flexShrink: 0, opacity: 0.5 }}>H3</span>
          <span className="preview-h3" style={{ marginBottom: 0 }}>Heading Three</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <span className="preview-small" style={{ width: '28px', flexShrink: 0, opacity: 0.5 }}>H4</span>
          <span className="preview-h4" style={{ marginBottom: 0 }}>Heading Four</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <span className="preview-small" style={{ width: '28px', flexShrink: 0, opacity: 0.5 }}>P</span>
          <span className="preview-body">Body text for paragraphs and content.</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <span className="preview-small" style={{ width: '28px', flexShrink: 0, opacity: 0.5 }}>Sm</span>
          <span className="preview-small">Small text for captions &middot; <span className="preview-mono">code</span></span>
        </div>
      </div>
    </div>
  );
}
