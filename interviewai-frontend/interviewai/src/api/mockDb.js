// ---------------------------------------------------------------------------
// A tiny localStorage-backed "database" used only while MOCK_MODE is on.
// It exists purely so register/login/interview-history feel real across
// page reloads during frontend development. None of this is secure and
// none of it should be mistaken for how the real backend should work -
// see authClient.js and api/client.js for the real HTTP contract each
// of these mock functions stands in for.
// ---------------------------------------------------------------------------

const USERS_KEY = 'interviewai:users';
const SESSIONS_KEY = 'interviewai:sessions';
const TOKEN_KEY = 'interviewai:token';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// ----- users -----------------------------------------------------------

export function getUsers() {
  return read(USERS_KEY, []);
}

export function saveUsers(users) {
  write(USERS_KEY, users);
}

// ----- interview sessions -----------------------------------------------

export function getSessions() {
  return read(SESSIONS_KEY, []);
}

export function saveSessions(sessions) {
  write(SESSIONS_KEY, sessions);
}

export function getSessionsForUser(userId) {
  return getSessions()
    .filter((s) => s.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function upsertSession(session) {
  const sessions = getSessions();
  const idx = sessions.findIndex((s) => s.id === session.id);
  if (idx >= 0) sessions[idx] = session;
  else sessions.unshift(session);
  saveSessions(sessions);
  return session;
}

export function getSession(id) {
  return getSessions().find((s) => s.id === id) || null;
}

// ----- auth token (mock) -------------------------------------------------

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}
