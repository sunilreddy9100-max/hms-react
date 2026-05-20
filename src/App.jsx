import { useState } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import './App.css';

export default function App() {
  // Check localStorage so login persists on page refresh
  const [loggedIn, setLoggedIn] = useState(
    () => localStorage.getItem('hms_logged_in') === 'true'
  );
  const [page, setPage] = useState('dashboard');

  const handleLogin = () => setLoggedIn(true);

  const handleLogout = () => {
    localStorage.removeItem('hms_logged_in');
    setLoggedIn(false);
    setPage('dashboard');
  };

  // Show login screen if not authenticated
  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const pages = {
    dashboard:    <Dashboard onNavigate={setPage} />,
    patients:     <Patients />,
    doctors:      <Doctors />,
    appointments: <Appointments />,
  };

  const titles = {
    dashboard:    'Dashboard',
    patients:     'Patient Management',
    doctors:      'Doctor Management',
    appointments: 'Appointments',
  };

  return (
    <div className="app">
      <Sidebar current={page} onNavigate={setPage} onLogout={handleLogout} />
      <div className="main">
        <div className="topbar">
          <h1 className="page-title">{titles[page]}</h1>
          <span className="api-badge">🔗 Railway Backend</span>
        </div>
        <div className="content">{pages[page]}</div>
      </div>
    </div>
  );
}
