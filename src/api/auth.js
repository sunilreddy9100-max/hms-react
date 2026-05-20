export const loginAdmin = (username, password) =>
  fetch('https://hospital-management-system-production-477c.up.railway.app/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  }).then(res => res.text());