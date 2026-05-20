export default function Sidebar({ current, onNavigate, onLogout }) {
  const navItems = [
    { id: 'dashboard',    label: 'Dashboard',    icon: '⊞' },
    { id: 'patients',     label: 'Patients',     icon: '👥' },
    { id: 'doctors',      label: 'Doctors',      icon: '🩺' },
    { id: 'appointments', label: 'Appointments', icon: '📅' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">🏥</div>
        HMS
      </div>

      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-item ${current === item.id ? 'active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}

      <div className="sidebar-spacer" />

      <button className="nav-item logout" onClick={onLogout}>
        <span className="nav-icon">🚪</span>
        Logout
      </button>
    </aside>
  );
}
