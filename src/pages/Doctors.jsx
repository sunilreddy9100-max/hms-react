import { useEffect, useState } from 'react';
import DataTable from '../components/DataTable';
import { getDoctors, createDoctor, deleteDoctor } from '../api';

const EMPTY_FORM = { name: '', specialization: '', phone: '' };

export default function Doctors() {
  const [doctors, setDoctors]   = useState([]);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [open, setOpen]         = useState(false);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);

  useEffect(() => {
    getDoctors()
      .then(data => setDoctors(Array.isArray(data) ? data : []))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    if (!form.name || !form.specialization || !form.phone) {
      alert('Please fill all fields.');
      return;
    }
    setSaving(true);
    try {
      const created = await createDoctor(form);
      setDoctors(d => [...d, created]);
      setForm(EMPTY_FORM);
      setOpen(false);
    } catch {
      alert('Failed to save doctor. Check the API.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    try {
      await deleteDoctor(id);
      setDoctors(d => d.filter(x => (x.id || x._id) !== id));
    } catch {
      alert('Failed to delete. Check the API.');
    }
  };

  const columns = [
    { key: 'id',             label: 'ID',             render: (v) => `#${v ?? '—'}` },
    { key: 'name',           label: 'Name' },
    { key: 'specialization', label: 'Specialization' },
    { key: 'phone',          label: 'Phone' },
  ];

  return (
    <div>
      <div className="card mb-6">
        <div className="card-header">
          <span className="card-title">Add New Doctor</span>
          <button className="btn btn-ghost" onClick={() => setOpen(o => !o)}>
            {open ? '✕ Close' : '➕ New Doctor'}
          </button>
        </div>

        <div className={`form-panel ${open ? 'open' : ''}`}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Dr. Ramesh Kumar" />
            </div>
            <div className="form-group">
              <label>Specialization</label>
              <input name="specialization" value={form.specialization} onChange={handleChange} placeholder="e.g. Cardiology" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +91 9876543210" />
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : '💾 Save Doctor'}
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Doctor Records ({doctors.length})</span>
        </div>
        {loading
          ? <div className="loading">Loading doctors…</div>
          : <DataTable
              columns={columns}
              rows={doctors}
              onDelete={handleDelete}
              emptyIcon="🩺"
              emptyText="No doctors yet. Add one above."
            />
        }
      </div>
    </div>
  );
}
