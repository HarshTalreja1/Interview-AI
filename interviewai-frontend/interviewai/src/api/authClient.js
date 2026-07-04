// ---------------------------------------------------------------------------
// Auth API client.
//
// backend contract:
//
//   POST {base}/auth/register   { name, email, password } -> { user, token }
//   POST {base}/auth/login      { email, password }        -> { user, token }
//   GET  {base}/auth/me         (Authorization: Bearer token) -> { user }
//   POST {base}/auth/logout     (Authorization: Bearer token) -> { ok: true }
//
// `user` shape: { id, name, email, createdAt }
//
// 
// ---------------------------------------------------------------------------

import { getUsers, saveUsers, uid, setToken, clearToken, getToken } from './mockDb.js';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Request failed (${res.status}): ${text || res.statusText}`);
  }
  return res.json();
}

function mockDelay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function publicUser(u) {
  const { password, ...rest } = u;
  return rest;
}

export async function register({ name, email, password }) {

  const result = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  setToken(result.token);
  return result;
}

export async function login({ email, password }) {

  const result = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setToken(result.token);
  return result;
}

export async function fetchCurrentUser() {
  const token = getToken();
  if (!token) return null;

 
  try {
    const { user } = await request('/auth/me');
    return user;
  } catch {
    clearToken();
    return null;
  }
}

export async function logout() {
  try {
    await request('/auth/logout', {
      method: 'POST',
    });
  } finally {
    clearToken();
  }
}
