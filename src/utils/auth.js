const CORRECT_PASSWORD = 'generator123';
const AUTH_KEY = '__qz_auth_state__';

// Hide from inspection tools
const getStorageKey = () => {
  const keys = ['__state__', '__auth__', '__session__'];
  return keys[Math.floor(Math.random() * keys.length)];
};

export const authenticate = (password) => {
  if (password === CORRECT_PASSWORD) {
    // Store in a hidden way
    try {
      const storageKey = getStorageKey();
      sessionStorage.setItem(storageKey, btoa(JSON.stringify({ auth: true, ts: Date.now() })));
      return true;
    } catch (e) {
      return true; // Still auth even if storage fails
    }
  }
  return false;
};

export const isAuthenticated = () => {
  try {
    const keys = Object.keys(sessionStorage);
    for (let key of keys) {
      try {
        const data = JSON.parse(atob(sessionStorage.getItem(key)));
        if (data && data.auth) return true;
      } catch (e) {
        // Continue
      }
    }
    return false;
  } catch (e) {
    return false;
  }
};

export const logout = () => {
  try {
    sessionStorage.clear();
  } catch (e) {
    // Ignore
  }
};
