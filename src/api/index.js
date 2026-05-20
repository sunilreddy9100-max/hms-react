// ─────────────────────────────────────────────────────────────
//  API client — connects React to your Spring Boot backend
//  Backend: https://hospital-management-system-production-477c.up.railway.app
//
//  Exact routes from your controllers:
//    PatientController     → /patient/save  /patient/all  /patient/delete/{id}  /patient/update  /patient/search/{name}
//    DoctorController      → /doctor/save   /doctor/all   /doctor/delete/{id}
//    AppointmentController → /appointment/save  /appointment/all  /appointment/delete/{id}
//    DashboardController   → /dashboard/stats
// ─────────────────────────────────────────────────────────────

const BASE_URL = 'https://hospital-management-system-production-477c.up.railway.app';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }
  // DELETE endpoints return plain text, not JSON
  const contentType = res.headers.get('content-type') || '';
  return contentType.includes('application/json') ? res.json() : res.text();
}

// ── Dashboard ──────────────────────────────────────────────────
// GET /dashboard/stats → { patients: 120, doctors: 25, appointments: 60 }
export const getStats = () => request('/dashboard/stats');

// ── Patients ───────────────────────────────────────────────────
// GET  /patient/all            → Patient[]
// POST /patient/save           → Patient   body: { name, age, disease, phone }
// PUT  /patient/update         → Patient   body: { id, name, age, disease, phone }
// DELETE /patient/delete/{id}  → "Patient Deleted Successfully"
// GET  /patient/search/{name}  → Patient[]
export const getPatients    = ()     => request('/patient/all');
export const createPatient  = (data) => request('/patient/save',       { method: 'POST',   body: JSON.stringify(data) });
export const updatePatient  = (data) => request('/patient/update',     { method: 'PUT',    body: JSON.stringify(data) });
export const deletePatient  = (id)   => request(`/patient/delete/${id}`, { method: 'DELETE' });
export const searchPatients = (name) => request(`/patient/search/${name}`);

// ── Doctors ────────────────────────────────────────────────────
// GET  /doctor/all            → Doctor[]
// POST /doctor/save           → Doctor    body: { name, specialization, phone }
// DELETE /doctor/delete/{id}  → "Doctor Deleted Successfully"
export const getDoctors   = ()     => request('/doctor/all');
export const createDoctor = (data) => request('/doctor/save',        { method: 'POST',   body: JSON.stringify(data) });
export const deleteDoctor = (id)   => request(`/doctor/delete/${id}`, { method: 'DELETE' });

// ── Appointments ───────────────────────────────────────────────
// GET  /appointment/all            → Appointment[]
// POST /appointment/save           → Appointment  body: { patientName, doctorName, appointmentDate, appointmentTime }
// DELETE /appointment/delete/{id}  → "Appointment Deleted Successfully"
export const getAppointments    = ()     => request('/appointment/all');
export const createAppointment  = (data) => request('/appointment/save',        { method: 'POST',   body: JSON.stringify(data) });
export const deleteAppointment  = (id)   => request(`/appointment/delete/${id}`, { method: 'DELETE' });
