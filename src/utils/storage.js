const AUTH_KEY = 'educaseLoggedIn';
const USER_KEY = 'educaseUser';

// Centralized localStorage helpers keep page components focused on UI behavior.
export function setAuthState(isLoggedIn) {
  localStorage.setItem(AUTH_KEY, isLoggedIn ? 'true' : 'false');
}

export function getAuthState() {
  return localStorage.getItem(AUTH_KEY) === 'true';
}

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser() {
  try {
    const rawUser = localStorage.getItem(USER_KEY);
    return rawUser ? JSON.parse(rawUser) : {};
  } catch {
    return {};
  }
}

export function clearSession() {
  setAuthState(false);
}
