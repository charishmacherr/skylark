import { useState, useCallback } from 'react';
import { INITIAL_PILOTS, INITIAL_DRONES, INITIAL_MISSIONS } from './data.js';
import { detectConflicts, missionDays } from './utils.js';
import Dashboard       from './Dashboard.jsx';
import RosterPage      from './RosterPage.jsx';
import DronesPage      from './DronesPage.jsx';
import AssignmentsPage from './AssignmentsPage.jsx';
import ConflictsPage   from './ConflictsPage.jsx';
import ChatPage        from './ChatPage.jsx';

const NAV = [
  { id: 'dashboard',   label: 'Dashboard',   icon: '📊' },
  { id: 'roster',      label: 'Roster',      icon: '👥' },
  { id: 'drones',      label: 'Drones',      icon: '🚁' },
  { id: 'assignments', label: 'Assignments', icon: '📋' },
  { id: 'conflicts',   label: 'Conflicts',   icon: '⚠️' },
  { id: 'chat',        label: 'AI Chat',     icon: '🤖' },
];

export default function App() {
  const [page, setPage]               = useState('dashboard');
  const [pilots, setPilots]           = useState(INITIAL_PILOTS);
  const [drones, setDrones]           = useState(INITIAL_DRONES);
  const [missions]                    = useState(INITIAL_MISSIONS);
  const [assignments, setAssignments] = useState([]);

  const conflicts = detectConflicts(pilots, drones, missions, assignments);

  const updatePilot = useCallback((pilot_id, field, value) => {
    setPilots(prev => prev.map(p => p.pilot_id === pilot_id ? { ...p, [field]: value } : p));
  }, []);

  const updateDrone = useCallback((drone_id, field, value) => {
    setDrones(prev => prev.map(d => d.drone_id === drone_id ? { ...d, [field]: value } : d));
  }, []);

  const addAssignment = useCallback((pilot_id, drone_id, project_id) => {
    setAssignments(prev => {
      const filtered = prev.filter(a => a.project_id !== project_id);
      return [...filtered, { pilot_id, drone_id, project_id }];
    });
    setPilots(prev => prev.map(p =>
      p.pilot_id === pilot_id ? { ...p, status: 'Assigned', current_assignment: project_id } : p
    ));
    if (drone_id) {
      setDrones(prev => prev.map(d =>
        d.drone_id === drone_id ? { ...d, status: 'Deployed', current_assignment: project_id } : d
      ));
    }
  }, []);

  const removeAssignment = useCallback((project_id) => {
    setAssignments(prev => {
      const removed = prev.find(a => a.project_id === project_id);
      if (removed) {
        setPilots(p => p.map(pilot =>
          pilot.pilot_id === removed.pilot_id
            ? { ...pilot, status: 'Available', current_assignment: '-' } : pilot
        ));
        if (removed.drone_id) {
          setDrones(d => d.map(drone =>
            drone.drone_id === removed.drone_id
              ? { ...drone, status: 'Available', current_assignment: '-' } : drone
          ));
        }
      }
      return prev.filter(a => a.project_id !== project_id);
    });
  }, []);

  const dispatchAction = useCallback((action) => {
    if (!action) return;
    const { type, payload } = action;
    if (type === 'UPDATE_PILOT')      updatePilot(payload.pilot_id, payload.field, payload.value);
    if (type === 'UPDATE_DRONE')      updateDrone(payload.drone_id, payload.field, payload.value);
    if (type === 'ADD_ASSIGNMENT')    addAssignment(payload.pilot_id, payload.drone_id, payload.project_id);
    if (type === 'REMOVE_ASSIGNMENT') removeAssignment(payload.project_id);
  }, [updatePilot, updateDrone, addAssignment, removeAssignment]);

  const shared = { pilots, drones, missions, assignments, conflicts, dispatchAction, missionDays };
  const availPilots = pilots.filter(p => p.status === 'Available').length;
  const availDrones = drones.filter(d => d.status === 'Available').length;
  const errCount    = conflicts.filter(c => c.severity === 'error').length;

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh' }}>
      <header className="app-header">
        <div className="app-logo">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <circle cx="13" cy="13" r="13" fill="#fbbf24" fillOpacity="0.15"/>
            <path d="M13 4L19 10H16V18H10V10H7L13 4Z" fill="#fbbf24"/>
            <circle cx="5"  cy="20" r="2.5" fill="#fbbf24" fillOpacity="0.5"/>
            <circle cx="21" cy="20" r="2.5" fill="#fbbf24" fillOpacity="0.5"/>
            <circle cx="13" cy="23" r="2.5" fill="#fbbf24" fillOpacity="0.5"/>
          </svg>
          <span className="logo-text">Skylark <span>Ops</span></span>
          <span className="logo-badge">AI Coordinator</span>
        </div>
        <div className="header-stats">
          <div className="stat">Pilots Available <span className="stat-val green">{availPilots}/{pilots.length}</span></div>
          <div className="stat">Drones Available <span className="stat-val blue">{availDrones}/{drones.length}</span></div>
          <div className="stat">Missions <span className="stat-val amber">{missions.length}</span></div>
          {errCount > 0 && <div className="stat">Conflicts <span className="stat-val red">{errCount}</span></div>}
        </div>
      </header>

      <div className="app-body">
        <nav className="sidebar">
          <div className="sidebar-nav">
            {NAV.map(n => (
              <button
                key={n.id}
                className={`nav-item ${page === n.id ? 'active' : ''}`}
                onClick={() => setPage(n.id)}
              >
                <span>{n.icon}</span>
                <span>{n.label}</span>
                {n.id === 'conflicts'   && conflicts.length   > 0 && <span className="badge">{conflicts.length}</span>}
                {n.id === 'assignments' && assignments.length > 0 && <span className="badge">{assignments.length}</span>}
              </button>
            ))}
          </div>
        </nav>

        <main className="main-content">
          {page === 'dashboard'   && <Dashboard       {...shared} />}
          {page === 'roster'      && <RosterPage      {...shared} />}
          {page === 'drones'      && <DronesPage      {...shared} />}
          {page === 'assignments' && <AssignmentsPage {...shared} />}
          {page === 'conflicts'   && <ConflictsPage   {...shared} />}
          {page === 'chat'        && <ChatPage        {...shared} />}
        </main>
      </div>
    </div>
  );
}

