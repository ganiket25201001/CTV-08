import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_EMAIL = 'admin@futurepath.com';
const DEFAULT_PASSWORD = 'futurepath2035';
const DEFAULT_USER = {
  id: 1,
  name: 'Admin',
  email: DEFAULT_EMAIL,
  avatar: '',
  bio: '',
  phone: '',
  location: '',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('futurepath_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    if (email === DEFAULT_EMAIL && password === DEFAULT_PASSWORD) {
      const stored = localStorage.getItem('futurepath_user');
      const userData = stored ? JSON.parse(stored) : { ...DEFAULT_USER };
      setUser(userData);
      localStorage.setItem('futurepath_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('futurepath_user');
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('futurepath_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
