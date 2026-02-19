export const INITIAL_PILOTS = [
  { pilot_id: "P001", name: "Arjun",  skills: ["Mapping","Survey"],      certifications: ["DGCA","Night Ops"], location: "Bangalore", status: "Available", current_assignment: "-",         available_from: "2026-02-05", daily_rate_inr: 1500 },
  { pilot_id: "P002", name: "Neha",   skills: ["Inspection"],             certifications: ["DGCA"],             location: "Mumbai",    status: "Assigned",  current_assignment: "Project-A",  available_from: "2026-02-12", daily_rate_inr: 3000 },
  { pilot_id: "P003", name: "Rohit",  skills: ["Inspection","Mapping"],   certifications: ["DGCA"],             location: "Mumbai",    status: "Available", current_assignment: "-",         available_from: "2026-02-05", daily_rate_inr: 1500 },
  { pilot_id: "P004", name: "Sneha",  skills: ["Survey","Thermal"],       certifications: ["DGCA","Night Ops"], location: "Bangalore", status: "On Leave",  current_assignment: "-",         available_from: "2026-02-15", daily_rate_inr: 5000 },
];

export const INITIAL_DRONES = [
  { drone_id: "D001", model: "DJI M300",     capabilities: ["LiDAR","RGB"],    status: "Available",   location: "Bangalore", current_assignment: "-", maintenance_due: "2026-03-01", weather_resistance: "IP43 (Rain)" },
  { drone_id: "D002", model: "DJI Mavic 3",  capabilities: ["RGB"],            status: "Maintenance", location: "Mumbai",    current_assignment: "-", maintenance_due: "2026-02-01", weather_resistance: "None (Clear Sky Only)" },
  { drone_id: "D003", model: "DJI Mavic 3T", capabilities: ["Thermal"],        status: "Available",   location: "Mumbai",    current_assignment: "-", maintenance_due: "2026-04-01", weather_resistance: "IP43 (Rain)" },
  { drone_id: "D004", model: "Autel Evo II", capabilities: ["Thermal","RGB"],  status: "Available",   location: "Bangalore", current_assignment: "-", maintenance_due: "2026-03-15", weather_resistance: "None (Clear Sky Only)" },
];

export const INITIAL_MISSIONS = [
  { project_id: "PRJ001", client: "Client A", location: "Bangalore", required_skills: ["Mapping"],    required_certs: ["DGCA"],             start_date: "2026-02-06", end_date: "2026-02-08", priority: "High",     mission_budget_inr: 10500, weather_forecast: "Rainy"  },
  { project_id: "PRJ002", client: "Client B", location: "Mumbai",    required_skills: ["Inspection"], required_certs: ["DGCA","Night Ops"], start_date: "2026-02-07", end_date: "2026-02-09", priority: "Urgent",   mission_budget_inr: 10500, weather_forecast: "Sunny"  },
  { project_id: "PRJ003", client: "Client C", location: "Bangalore", required_skills: ["Thermal"],    required_certs: ["DGCA"],             start_date: "2026-02-10", end_date: "2026-02-12", priority: "Standard", mission_budget_inr: 10500, weather_forecast: "Cloudy" },
];

export default function DronesPage({ drones }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Drones</div>
          <div className="page-subtitle">{drones.filter(d => d.status === 'Available').length} of {drones.length} drones available</div>
        </div>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Model</th><th>Capabilities</th><th>Status</th>
              <th>Location</th><th>Assignment</th><th>Maintenance Due</th><th>Weather Resistance</th>
            </tr>
          </thead>
          <tbody>
            {drones.map(d => (
              <tr key={d.drone_id}>
                <td>{d.drone_id}</td>
                <td>{d.model}</td>
                <td>{d.capabilities.join(', ')}</td>
                <td><span className={`badge-status badge-${d.status.toLowerCase().replace(' ', '-')}`}>{d.status}</span></td>
                <td>{d.location}</td>
                <td>{d.current_assignment}</td>
                <td>{d.maintenance_due}</td>
                <td>{d.weather_resistance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
