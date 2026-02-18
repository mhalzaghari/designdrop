export function PreviewList() {
  const items = [
    {
      dot: 'var(--dd-success)',
      title: 'Deployment successful',
      desc: 'v2.4.1 deployed to production',
      time: '2 min ago',
    },
    {
      dot: 'var(--dd-primary)',
      title: 'New comment on design review',
      desc: 'Sarah left feedback on the homepage mockup',
      time: '15 min ago',
    },
    {
      dot: 'var(--dd-warning)',
      title: 'Build warning',
      desc: '3 deprecation warnings in CI pipeline',
      time: '1 hr ago',
    },
    {
      dot: 'var(--dd-error)',
      title: 'Payment failed',
      desc: 'Invoice #1042 could not be processed',
      time: '3 hrs ago',
    },
    {
      dot: 'var(--dd-info)',
      title: 'Team member joined',
      desc: 'Marcus Lee accepted the invitation',
      time: '5 hrs ago',
    },
  ];

  return (
    <div className="preview-section">
      <div className="preview-section-title">Activity Feed</div>
      <div className="preview-card" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="preview-list">
          {items.map((item, i) => (
            <div key={i} className="preview-list-item">
              <div className="preview-list-dot" style={{ background: item.dot }} />
              <div className="preview-list-content">
                <div className="preview-list-title">{item.title}</div>
                <div className="preview-list-desc">{item.desc}</div>
              </div>
              <span className="preview-list-time">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

