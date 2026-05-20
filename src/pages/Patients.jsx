import { useEffect, useState } from 'react';
import DataTable from '../components/DataTable';
import { getPatients, createPatient, updatePatient, deletePatient, searchPatients } from '../api';

const EMPTY_FORM = { name: '', age: '', disease: '', phone: '' };

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null); // null = adding, number = editing
  const [open, setOpen]         = useState(false);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching]     = useState(false);

  useEffect(() => {
    getPatients()
      .then(data => setPatients(Array.isArray(data) ? data : []))
      .catch(() => setPatients([]))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  // ── Search ──────────────────────────────────────────────────
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      // Empty search → reload all
      setLoading(true);
      getPatients()
        .then(data => setPatients(Array.isArray(data) ? data : []))
        .catch(() => setPatients([]))
        .finally(() => setLoading(false));
      return;
    }
    setSearching(true);
    try {
      const results = await searchPatients(searchQuery.trim());
      setPatients(Array.isArray(results) ? results : []);
    } catch {
      alert('Search failed. Try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
    if (e.key === 'Escape') handleClearSearch();
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setLoading(true);
    getPatients()
      .then(data => setPatients(Array.isArray(data) ? data : []))
      .catch(() => setPatients([]))
      .finally(() => setLoading(false));
  };

  // ── Add ─────────────────────────────────────────────────────
  const openAddForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setOpen(true);
  };

  // ── Edit ─────────────────────────────────────────────────────
  const handleEdit = (patient) => {
    setEditingId(patient.id);
    setForm({
      name:    patient.name,
      age:     String(patient.age),
      disease: patient.disease,
      phone:   patient.phone,
    });
    setOpen(true);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Save (add or update) ──────────────────────────────────────
  const handleSave = async () => {
    if (!form.name || !form.age || !form.disease || !form.phone) {
      alert('Please fill all fields.');
      return;
    }
    setSaving(true);
    try {
      if (editingId !== null) {
        // UPDATE — PUT /patient/update  body must include id
        const updated = await updatePatient({ id: editingId, ...form, age: Number(form.age) });
        setPatients(p => p.map(x => x.id === editingId ? updated : x));
      } else {
        // CREATE — POST /patient/save
        const created = await createPatient({ ...form, age: Number(form.age) });
        setPatients(p => [...p, created]);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      setOpen(false);
    } catch (e) {
      alert('Failed to save patient: ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setOpen(false);
  };

  // ── Delete ────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    try {
      await deletePatient(id);
      setPatients(p => p.filter(x => x.id !== id));
    } catch (e) {
      alert('Failed to delete: ' + e.message);
    }
  };

  const columns = [
    { key: 'id',      label: 'ID',        render: v => `#${v}` },
    { key: 'name',    label: 'Name' },
    { key: 'age',     label: 'Age' },
    { key: 'disease', label: 'Condition' },
    { key: 'phone',   label: 'Phone' },
  ];

  return (
    <div>
      {/* ── Add / Edit Form ── */}
      <div className="card mb-6">
        <div className="card-header">
          <span className="card-title">
            {open ? (editingId ? '✏️ Edit Patient' : '➕ New Patient') : 'Patient Management'}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            {open
              ? <button className="btn" onClick={handleCancel}>✕ Cancel</button>
              : <button className="btn btn-ghost" onClick={openAddForm}>➕ New Patient</button>
            }
          </div>
        </div>

        <div className={`form-panel ${open ? 'open' : ''}`}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Priya Sharma" />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="e.g. 34" />
            </div>
            <div className="form-group">
              <label>Disease / Condition</label>
              <input name="disease" value={form.disease} onChange={handleChange} placeholder="e.g. Hypertension" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +91 9876543210" />
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : editingId ? '💾 Update Patient' : '💾 Save Patient'}
          </button>
        </div>
      </div>

      {/* ── Search + Table ── */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Patient Records ({patients.length})</span>
          {/* Search bar */}
          <div className="search-bar">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search by name…"
              className="search-input"
            />
            {searchQuery && (
              <button className="btn" onClick={handleClearSearch} title="Clear">✕</button>
            )}
            <button className="btn btn-primary" onClick={handleSearch} disabled={searching}>
              {searching ? '…' : '🔍 Search'}
            </button>
          </div>
        </div>

        {loading
          ? <div className="loading">Loading patients…</div>
          : <DataTable
              columns={columns}
              rows={patients}
              onDelete={handleDelete}
              onEdit={handleEdit}
              emptyIcon="👥"
              emptyText="No patients found."
            />
        }
      </div>
    </div>
  );
}
