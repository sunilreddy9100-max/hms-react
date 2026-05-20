import { useEffect, useState } from 'react';
import DataTable from '../components/DataTable';
import { getAppointments, createAppointment, deleteAppointment, getDoctors } from '../api';

// Spring Boot Appointment entity fields:
// patientName, doctorName, appointmentDate, appointmentTime
const EMPTY_FORM = { patientName: '', doctorName: '', appointmentDate: '', appointmentTime: '' };

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors]           = useState([]);
  const [form, setForm]                 = useState(EMPTY_FORM);
  const [open, setOpen]                 = useState(false);
  const [loading, setLoading]           = useState(true);
  const [saving, setSaving]             = useState(false);

  useEffect(() => {
    Promise.all([getAppointments(), getDoctors()])
      .then(([a, d]) => {
        setAppointments(Array.isArray(a) ? a : []);
        setDoctors(Array.isArray(d) ? d : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    if (!form.patientName || !form.doctorName || !form.appointmentDate || !form.appointmentTime) {
      alert('Please fill all fields.');
      return;
    }
    setSaving(true);
    try {
      const created = await createAppointment(form);
      setAppointments(a => [...a, created]);
      setForm(EMPTY_FORM);
      setOpen(false);
    } catch (e) {
      alert('Failed to book appointment: ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await deleteAppointment(id);
      setAppointments(a => a.filter(x => x.id !== id));
    } catch (e) {
      alert('Failed to delete: ' + e.message);
    }
  };

  const columns = [
    { key: 'id',              label: 'ID',      render: v => `#${v}` },
    { key: 'patientName',     label: 'Patient' },
    { key: 'doctorName',      label: 'Doctor' },
    { key: 'appointmentDate', label: 'Date' },
    { key: 'appointmentTime', label: 'Time' },
  ];

  return (
    <div>
      <div className="card mb-6">
        <div className="card-header">
          <span className="card-title">Book Appointment</span>
          <button className="btn btn-ghost" onClick={() => setOpen(o => !o)}>
            {open ? '✕ Close' : '📅 New Appointment'}
          </button>
        </div>
        <div className={`form-panel ${open ? 'open' : ''}`}>
          <div className="form-grid">
            <div className="form-group">
              <label>Patient Name</label>
              <input name="patientName" value={form.patientName} onChange={handleChange} placeholder="e.g. Priya Sharma" />
            </div>
            <div className="form-group">
              <label>Doctor</label>
              {doctors.length > 0
                ? (
                  <select name="doctorName" value={form.doctorName} onChange={handleChange}>
                    <option value="">Select a doctor…</option>
                    {doctors.map(d => (
                      <option key={d.id} value={d.name}>{d.name} — {d.specialization}</option>
                    ))}
                  </select>
                )
                : <input name="doctorName" value={form.doctorName} onChange={handleChange} placeholder="e.g. Dr. Ramesh Kumar" />
              }
            </div>
            <div className="form-group">
              <label>Date</label>
              <input name="appointmentDate" type="date" value={form.appointmentDate} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input name="appointmentTime" type="time" value={form.appointmentTime} onChange={handleChange} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Booking…' : '💾 Book Appointment'}
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">All Appointments ({appointments.length})</span>
        </div>
        {loading
          ? <div className="loading">Loading appointments…</div>
          : <DataTable columns={columns} rows={appointments} onDelete={handleDelete} emptyIcon="📅" emptyText="No appointments yet." />
        }
      </div>
    </div>
  );
}
