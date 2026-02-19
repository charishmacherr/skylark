import { missionDays } from './utils.js';

export default function AssignmentsPage({ pilots, drones, missions, assignments }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Assignments</div>
          <div className="page-subtitle">{assignments.length} active · {missions.length - assignments.length} unassigned</div>
        </div>
      </div>
      <div className="assignments-grid">
        {missions.map(m => {
          const asgn  = assignments.find(a => a.project_id === m.project_id);
          const pilot = asgn ? pilots.find(p => p.pilot_id === asgn.pilot_id) : null;
          const drone = asgn ? drones.find(d => d.drone_id === asgn.drone_id) : null;
          const days  = missionDays(m);
          const cost  = pilot ? pilot.daily_rate_inr * days : null;

          return (
            <div className="assign-card" key={m.project_id}>
              <div className="assign-card-header">
                <span className="assign-project-id">{m.project_id}</span>
                <span className={`badge-status ${
                  m.priority === 'Urgent' ? 'badge-maintenance' :
                  m.priority === 'High'   ? 'badge-on-leave' : 'badge-available'
                }`}>{m.priority}</span>
              </div>
              <div className="assign-client">{m.client} · {m.location}</div>
              <div style={{ margin:'10px 0', height:1, background:'#1a2d52' }} />
              <div className="assign-detail">📅 <span>{m.start_date} → {m.end_date}</span> ({days} days)</div>
              <div className="assign-detail">🌤 <span>{m.weather_forecast}</span></div>
              <div className="assign-detail">🎯 Skills: <span>{m.required_skills.join(', ')}</span></div>
              <div className="assign-detail">📜 Certs: <span>{m.required_certs.join(', ')}</span></div>
              <div className="assign-detail">💰 Budget: <span>₹{m.mission_budget_inr.toLocaleString()}</span></div>
              <div style={{ margin:'10px 0', height:1, background:'#1a2d52' }} />
              {asgn ? (
                <>
                  <div className="assign-detail">👤 Pilot: <span>{pilot?.name || asgn.pilot_id}</span></div>
                  <div className="assign-detail">🚁 Drone: <span>{drone?.model || asgn.drone_id || '—'}</span></div>
                  {cost && (
                    <div className="assign-detail">
                      💸 Pilot Cost: <span style={{ color: cost > m.mission_budget_inr ? '#f87171' : '#34d399' }}>
                        ₹{cost.toLocaleString()} {cost > m.mission_budget_inr ? '⚠ Over budget' : '✓'}
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <div className="assign-empty">No assignment yet — ask SkyAI to assign</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
