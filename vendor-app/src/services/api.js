import { CORE_API_URL, VENDOR_API_URL } from '../config/env';

async function request(baseUrl, path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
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

export function getVendorOrders(vendorId = 'demo-vendor') {
  return request(VENDOR_API_URL, `/api/v1/vendor/${vendorId}/orders`);
}

export function updateVendorOrderStatus(orderId, nextStatus) {
  return request(VENDOR_API_URL, `/api/v1/vendor/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ nextStatus }),
  });
}

export function addMenuItem(payload) {
  return request(VENDOR_API_URL, '/api/v1/vendor/menu/add', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getHealth() {
  return request(CORE_API_URL, '/health/dependencies');
}

export function getSignedUpload() {
  return request(CORE_API_URL, '/api/v1/media/upload/sign', {
    method: 'POST',
    body: JSON.stringify({ folder: 'vendor-menu' }),
  });
}
