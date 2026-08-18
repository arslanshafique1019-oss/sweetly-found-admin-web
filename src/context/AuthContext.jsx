import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'sf_admin_users';
const SESSION_KEY = 'sf_admin_session';

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'AD';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore corrupted session
    }
    setLoading(false);
  }, []);

  function persistSession(sessionUser) {
    setUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  }

  async function signup({ fullName, email, password, role = 'Platform Admin' }) {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error('An account with this email already exists. Please log in instead.');
    }

    const newUser = {
      id: crypto.randomUUID(),
      fullName: fullName.trim(),
      email: normalizedEmail,
      password, // demo-only mock auth; never store plain-text passwords in production
      role,
      initials: initials(fullName),
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const { password: _pw, ...safeUser } = newUser;
    persistSession(safeUser);
    return safeUser;
  }

  async function login({ email, password, remember = true }) {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();
    let match = users.find((u) => u.email === normalizedEmail);

    if (match) {
      // Existing account: password must match.
      if (match.password !== password) {
        throw new Error('Invalid email or password. Please try again.');
      }
    } else {
      // No account for this email yet — provision one automatically so
      // logging in "just works" without a separate signup step first.
      const derivedName = normalizedEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

      match = {
        id: crypto.randomUUID(),
        fullName: derivedName || 'Admin',
        email: normalizedEmail,
        password,
        role: 'Platform Admin',
        initials: initials(derivedName || 'Admin'),
        createdAt: new Date().toISOString(),
      };
      users.push(match);
      saveUsers(users);
    }

    const { password: _pw, ...safeUser } = match;
    if (remember) {
      persistSession(safeUser);
    } else {
      setUser(safeUser);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    }
    return safeUser;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  function hasAccount() {
    return loadUsers().length > 0;
  }

  const value = { user, loading, signup, login, logout, hasAccount };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
