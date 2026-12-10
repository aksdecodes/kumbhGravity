const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
const TOKEN_KEY = 'kumbh_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok || (payload && !payload.success)) {
    throw new Error(payload?.message || `HTTP ${response.status}`);
  }
  return payload?.data;
}

export const publicApi = {
  getGhats(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.crowdLevel && params.crowdLevel !== 'ALL') query.set('crowdLevel', params.crowdLevel);
    if (params.openOnly) query.set('openOnly', 'true');
    const qs = query.toString();
    return request(`/api/v1/public/ghats${qs ? `?${qs}` : ''}`);
  },
  getGhatSummary() {
    return request('/api/v1/public/ghats/summary');
  },
  getSchedules(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.shahiOnly) query.set('shahiOnly', 'true');
    const qs = query.toString();
    return request(`/api/v1/public/schedules${qs ? `?${qs}` : ''}`);
  },
  getAdvisories(city) {
    const qs = city && city !== 'ALL' ? `?city=${encodeURIComponent(city)}` : '';
    return request(`/api/v1/public/advisories${qs}`);
  }
};

export const authApi = {
  register(body) {
    return request('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  login(body) {
    return request('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  me() {
    return request('/api/v1/auth/me');
  }
};

export const passApi = {
  createPass(body) {
    return request('/api/v1/passes', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  getMyPasses() {
    return request('/api/v1/passes/my');
  },
  cancelPass(passCode) {
    return request(`/api/v1/passes/${encodeURIComponent(passCode)}/cancel`, {
      method: 'PATCH'
    });
  },
  lookupPass(passCode) {
    return request(`/api/v1/passes/verify/${encodeURIComponent(passCode)}`);
  },
  verifyPass(passCode) {
    return request(`/api/v1/passes/verify/${encodeURIComponent(passCode)}`, {
      method: 'PATCH'
    });
  }
};

export const medicalApi = {
  getCamps(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.campType && params.campType !== 'ALL') query.set('campType', params.campType);
    if (params.openOnly) query.set('openOnly', 'true');
    const qs = query.toString();
    return request(`/api/v1/public/medical-camps${qs ? `?${qs}` : ''}`);
  },
  updateCampStatus(code, body) {
    return request(`/api/v1/medical-camps/${encodeURIComponent(code)}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  },
  submitSos(body) {
    return request('/api/v1/public/sos', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  trackSos(ticketCode) {
    return request(`/api/v1/public/sos/${encodeURIComponent(ticketCode)}`);
  },
  getMySos() {
    return request('/api/v1/sos/my');
  },
  getStaffSos(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.status && params.status !== 'ALL') query.set('status', params.status);
    const qs = query.toString();
    return request(`/api/v1/sos${qs ? `?${qs}` : ''}`);
  },
  updateSos(ticketCode, body) {
    return request(`/api/v1/sos/${encodeURIComponent(ticketCode)}`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  },
  getLostFoundPublic(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.reportType && params.reportType !== 'ALL') query.set('reportType', params.reportType);
    if (params.status && params.status !== 'ALL') query.set('status', params.status);
    if (params.q?.trim()) query.set('q', params.q.trim());
    const qs = query.toString();
    return request(`/api/v1/public/lost-found${qs ? `?${qs}` : ''}`);
  },
  getLostFoundStaff(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.reportType && params.reportType !== 'ALL') query.set('reportType', params.reportType);
    if (params.status && params.status !== 'ALL') query.set('status', params.status);
    if (params.q?.trim()) query.set('q', params.q.trim());
    const qs = query.toString();
    return request(`/api/v1/lost-found/staff${qs ? `?${qs}` : ''}`);
  },
  submitLostFound(body) {
    return request('/api/v1/public/lost-found', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  updateLostFound(caseCode, body) {
    return request(`/api/v1/lost-found/${encodeURIComponent(caseCode)}`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  }
};

export const adminApi = {
  getCommandSummary() {
    return request('/api/v1/ops/dashboard');
  },
  updateGhatStatus(code, body) {
    return request(`/api/v1/ops/ghats/${encodeURIComponent(code)}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  },
  getAllAdvisories() {
    return request('/api/v1/admin/advisories');
  },
  publishAdvisory(body) {
    return request('/api/v1/admin/advisories', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  toggleAdvisory(id) {
    return request(`/api/v1/admin/advisories/${id}/toggle`, {
      method: 'PATCH'
    });
  },
  getUsers() {
    return request('/api/v1/admin/users');
  },
  createStaff(body) {
    return request('/api/v1/admin/users/staff', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },
  updateUserActive(id, active) {
    return request(`/api/v1/admin/users/${id}/active`, {
      method: 'PATCH',
      body: JSON.stringify({ active })
    });
  }
};

export const transportApi = {
  getParking(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.vehicleType && params.vehicleType !== 'ALL') query.set('vehicleType', params.vehicleType);
    if (params.openOnly) query.set('openOnly', 'true');
    const qs = query.toString();
    return request(`/api/v1/public/parking${qs ? `?${qs}` : ''}`);
  },
  updateParkingStatus(code, body) {
    return request(`/api/v1/transport/parking/${encodeURIComponent(code)}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  },
  getShuttles(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.activeOnly) query.set('activeOnly', 'true');
    const qs = query.toString();
    return request(`/api/v1/public/shuttles${qs ? `?${qs}` : ''}`);
  },
  updateShuttleStatus(code, body) {
    return request(`/api/v1/transport/shuttles/${encodeURIComponent(code)}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  }
};

export const accommodationApi = {
  getStays(params = {}) {
    const query = new URLSearchParams();
    if (params.city && params.city !== 'ALL') query.set('city', params.city);
    if (params.stayType && params.stayType !== 'ALL') query.set('stayType', params.stayType);
    if (params.openOnly) query.set('openOnly', 'true');
    if (params.q?.trim()) query.set('q', params.q.trim());
    const qs = query.toString();
    return request(`/api/v1/public/accommodations${qs ? `?${qs}` : ''}`);
  },
  updateStayStatus(code, body) {
    return request(`/api/v1/accommodations/${encodeURIComponent(code)}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });
  }
};
