const STORAGE_KEY = 'dkn_user';

export function signup(name, role) {
  const trimmed = name.trim();
  if (!trimmed) {
    throw new Error('Name is required');
  }
  const user = { name: trimmed, role };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function login(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    throw new Error('Name is required');
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    throw new Error('No user stored on this device. Please sign up first.');
  }
  let stored;
  try {
    stored = JSON.parse(raw);
  } catch {
    throw new Error('Stored user data is invalid. Please sign up again.');
  }
  if (stored.name !== trimmed) {
    throw new Error('Name does not match the stored user. Try again or sign up.');
  }
  return stored;
}

export function getCurrentUser() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}
