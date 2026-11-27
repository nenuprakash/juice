const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const juiceryApi = {
  getJuices({ category = 'all', search = '', sort = 'featured' } = {}) {
    const params = new URLSearchParams({ category, search, sort });
    return request(`/juices?${params.toString()}`);
  },
  getMoods() {
    return request('/moods');
  },
  getReviews() {
    return request('/reviews');
  },
  submitReview(payload) {
    return request('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  validatePromo(code) {
    return request('/promo/validate', {
      method: 'POST',
      body: JSON.stringify({ code })
    });
  },
  placeOrder(payload) {
    return request('/orders', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  subscribeNewsletter(email) {
    return request('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  }
};
