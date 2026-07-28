import { API_BASE_URL } from '../config/env';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export function getAdminDashboard() {
  return request('/api/v1/admin/dashboard');
}

export function getAdminUsers() {
  return request('/api/v1/admin/users');
}

export function getAdminVendors() {
  return request('/api/v1/admin/vendors');
}

export function getAdminDrivers() {
  return request('/api/v1/admin/drivers');
}

export function getAdminOrders() {
  return request('/api/v1/admin/orders');
}

export function getAdminReports() {
  return request('/api/v1/admin/reports');
}
