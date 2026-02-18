export function PreviewAvatars() {
  const people = [
    { initials: 'SC', bg: 'var(--dd-primary)' },
    { initials: 'JR', bg: 'var(--dd-secondary)' },
    { initials: 'AP', bg: 'var(--dd-accent)' },
    { initials: 'ML', bg: 'var(--dd-success)' },
    { initials: '+3', bg: 'var(--dd-text-muted)' },
  ];

  return (
    <div className="preview-section">
      <div className="preview-section-title">Avatars</div>

      {/* Avatar group */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
        <div className="preview-avatar-group">
          {people.map((p, i) => (
            <div
              key={i}
              className="preview-avatar"
              style={{ background: p.bg }}
            >
              {p.initials}
            </div>
          ))}
        </div>
        <span className="preview-small">8 team members</span>
      </div>

      {/* User list items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          { initials: 'SC', name: 'Sarah Chen', role: 'Lead Designer', bg: 'var(--dd-primary)' },
          { initials: 'JR', name: 'James Rivera', role: 'Senior Developer', bg: 'var(--dd-secondary)' },
          { initials: 'AP', name: 'Aisha Patel', role: 'Product Manager', bg: 'var(--dd-accent)' },
        ].map((user, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="preview-avatar" style={{ background: user.bg, width: 32, height: 32, fontSize: '11px' }}>
              {user.initials}
            </div>
            <div>
              <div className="preview-body" style={{ fontWeight: 600, fontSize: 'var(--dd-font-size-body)' }}>{user.name}</div>
              <div className="preview-small">{user.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

