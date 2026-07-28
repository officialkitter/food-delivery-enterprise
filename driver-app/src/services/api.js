import { API_BASE_URL } from '../config/env';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'x-language': 'en',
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

export function getHealth() {
  return request('/health/dependencies');
}

export function getDriverQueue(driverId = 'demo-driver') {
  return request(`/api/v1/driver/${driverId}/queue`);
}

export function acceptAssignment(assignmentId, driverId = 'demo-driver') {
  return request(`/api/v1/driver/assignments/${assignmentId}/accept`, {
    method: 'POST',
    body: JSON.stringify({ driverId }),
  });
}

export function completeDelivery(assignmentId, driverId = 'demo-driver') {
  return request(`/api/v1/driver/assignments/${assignmentId}/complete`, {
    method: 'POST',
    body: JSON.stringify({ driverId }),
  });
}

export function getEarnings(driverId = 'demo-driver') {
  return request(`/api/v1/driver/${driverId}/earnings`);
}
