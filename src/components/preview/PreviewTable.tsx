export function PreviewTable() {
  return (
    <div className="preview-section">
      <div className="preview-section-title">Data</div>
      <div className="preview-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="preview-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Activity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sarah Chen</td>
              <td className="preview-table-muted">Designer</td>
              <td><span className="preview-badge preview-badge-success">Active</span></td>
              <td style={{ textAlign: 'right' }} className="preview-table-muted">2 min ago</td>
            </tr>
            <tr>
              <td>James Rivera</td>
              <td className="preview-table-muted">Developer</td>
              <td><span className="preview-badge preview-badge-success">Active</span></td>
              <td style={{ textAlign: 'right' }} className="preview-table-muted">14 min ago</td>
            </tr>
            <tr>
              <td>Aisha Patel</td>
              <td className="preview-table-muted">PM</td>
              <td><span className="preview-badge preview-badge-warning">Away</span></td>
              <td style={{ textAlign: 'right' }} className="preview-table-muted">1 hr ago</td>
            </tr>
            <tr>
              <td>Marcus Lee</td>
              <td className="preview-table-muted">Developer</td>
              <td><span className="preview-badge preview-badge-error">Offline</span></td>
              <td style={{ textAlign: 'right' }} className="preview-table-muted">3 hrs ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

