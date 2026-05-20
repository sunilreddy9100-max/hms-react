import { useEffect, useState } from 'react';
import { getStats } from '../api';

export default function Dashboard({ onNavigate }) {
  const [stats, setStats]   = useState({ patients: 0, doctors: 0, appointments: 0 });
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    getStats()
      .then(data => {
        setStats({
          patients:     data.patients     || 0,
          doctors:      data.doctors      || 0,
          appointments: data.appointments || 0,
        });
        setStatus('connected');
      })
      .catch(() => setStatus('error'));
  }, []);

  const cards = [
    { label: 'Total Patients',     value: stats.patients,     icon: '👥', color: 'blue',  page: 'patients' },
    { label: 'Total Doctors',      value: stats.doctors,      icon: '🩺', color: 'teal',  page: 'doctors' },
    { label: 'Total Appointments', value: stats.appointments, icon: '📅', color: 'amber', page: 'appointments' },
  ];

  return (
    <div>
      <div className="stats-grid">
        {cards.map(c => (
          <div
            key={c.label}
            className="stat-card"
            style={{ cursor: 'pointer' }}
            onClick={() => onNavigate(c.page)}
          >
            <div className={`stat-icon ${c.color}`}>{c.icon}</div>
            <div className="stat-label">{c.label}</div>
            <div className="stat-value">{c.value}</div>
            <div className="stat-sub">View all →</div>
          </div>
        ))}
      </div>

      <div className="card mb-6">
        <div className="card-header">
          <span className="card-title">Quick Actions</span>
        </div>
        <div className="card-body">
          <div className="quick-actions">
            <button className="btn btn-primary" onClick={() => onNavigate('patients')}>➕ Add Patient</button>
            <button className="btn"             onClick={() => onNavigate('doctors')}>➕ Add Doctor</button>
            <button className="btn"             onClick={() => onNavigate('appointments')}>📅 Book Appointment</button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">Backend Status</span></div>
        <div className="card-body flex items-center gap-2">
          <span className={`status-dot ${status === 'connected' ? 'green' : status === 'error' ? 'red' : 'gray'}`} />
          <span style={{ fontSize: 13, color: 'var(--gray-400)' }}>
            {status === 'connected' && '✅ Connected — Spring Boot on Railway'}
            {status === 'error'     && '❌ Cannot reach backend — check CORS config'}
            {status === 'checking'  && 'Checking connection…'}
          </span>
        </div>
      </div>
    </div>
  );
}
