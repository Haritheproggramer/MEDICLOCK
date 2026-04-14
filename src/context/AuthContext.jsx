import { createContext, useContext, useState, useEffect } from 'react';
import { localDB } from '../firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved session (localStorage fallback)
    const savedUser = localStorage.getItem('mediclock_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // invalid data
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // localStorage fallback - accept any credentials for demo
    const userData = {
      uid: 'local_user_' + Date.now(),
      email,
      displayName: email.split('@')[0],
      isLocal: true,
    };
    setUser(userData);
    localStorage.setItem('mediclock_user', JSON.stringify(userData));
    return userData;
  };

  const signup = (email, password, name) => {
    const userData = {
      uid: 'local_user_' + Date.now(),
      email,
      displayName: name || email.split('@')[0],
      isLocal: true,
    };
    setUser(userData);
    localStorage.setItem('mediclock_user', JSON.stringify(userData));
    localDB.updateProfile({ name: userData.displayName, email });
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mediclock_user');
  };

  const skipLogin = () => {
    const userData = {
      uid: 'guest_user',
      email: 'guest@mediclock.app',
      displayName: 'Guest User',
      isLocal: true,
      isGuest: true,
    };
    setUser(userData);
    localStorage.setItem('mediclock_user', JSON.stringify(userData));
    return userData;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, skipLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
