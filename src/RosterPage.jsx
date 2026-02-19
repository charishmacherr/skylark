function StatusBadge({ status }) {
  const cls = {
    'Available':   'badge-available',
    'Assigned':    'badge-assigned',
    'On Leave':    'badge-on-leave',
    'Unavailable': 'badge-unavailable',
  }[status] || 'badge-on-leave';
  return <span className={`badge-status ${cls}`}>{status}</span>;
}

export default function RosterPage({ pilots }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Pilot Roster</div>
          <div className="page-subtitle">{pilots.filter(p => p.status === 'Available').length} of {pilots.length} pilots available</div>
        </div>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Skills</th><th>Certifications</th>
              <th>Location</th><th>Status</th><th>Assignment</th>
              <th>Available From</th><th>Daily Rate</th>
            </tr>
          </thead>
          <tbody>
            {pilots.map(p => (
              <tr key={p.pilot_id}>
                <td className="amber">{p.pilot_id}</td>
                <td style={{ fontWeight:600 }}>{p.name}</td>
                <td className="muted">{p.skills.join(', ')}</td>
                <td className="muted">{p.certifications.join(', ')}</td>
                <td className="muted">{p.location}</td>
                <td><StatusBadge status={p.status} /></td>
                <td className="mono">{p.current_assignment}</td>
                <td className="mono">{p.available_from}</td>
                <td className="green">₹{p.daily_rate_inr.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
