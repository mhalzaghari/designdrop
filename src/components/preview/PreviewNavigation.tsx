import { useDesignStore } from '../../store/design-store';

export function PreviewNavigation() {
  const toneVoice = useDesignStore((s) => s.system.toneVoice);

  return (
    <nav className="preview-nav">
      <div className="preview-nav-logo">
        <div className="preview-nav-logo-icon">A</div>
        <span className="preview-nav-brand">Acme</span>
      </div>

      <div className="preview-nav-links">
        <span className="preview-nav-link preview-nav-link-active">Dashboard</span>
        <span className="preview-nav-link">Projects</span>
        <span className="preview-nav-link">Team</span>
        <span className="preview-nav-link" style={{ position: 'relative' }}>
          Settings
          <span className="preview-nav-accent-dot" />
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <button className="preview-btn preview-btn-secondary" style={{ padding: '6px 16px', fontSize: 'var(--dd-font-size-small)' }}>
          Sign In
        </button>
        <button className="preview-btn preview-btn-primary" style={{ padding: '6px 16px', fontSize: 'var(--dd-font-size-small)' }}>
          {toneVoice.examples.buttonText}
        </button>
      </div>
    </nav>
  );
}

