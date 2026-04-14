import { createContext, useContext, useState, useEffect } from 'react';
import { localDB } from '../firebase';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('mediclock_theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;

    return Boolean(localDB.getSettings().darkMode);
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('mediclock_theme', darkMode ? 'dark' : 'light');
    localDB.updateSettings({ darkMode });
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(prev => !prev);

  const setThemeMode = mode => setDarkMode(mode === 'dark');

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
