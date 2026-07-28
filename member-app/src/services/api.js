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

export function getMemberProfile(memberId = 'demo-member') {
  return request(`/api/v1/member/${memberId}/profile`);
}

export function getMemberBenefits(memberId = 'demo-member') {
  return request(`/api/v1/member/${memberId}/benefits`);
}

export function getMemberComingSoon() {
  return request('/api/v1/member/coming-soon');
}

export function getFaq() {
  return request('/api/v1/support/faq');
}
