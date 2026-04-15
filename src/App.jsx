import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useTheme } from './context/ThemeContext';
import { useLanguage } from './context/LanguageContext';
import BottomNav from './components/BottomNav';
import SidebarNav from './components/SidebarNav';
import ChatbotLauncher from './components/ChatbotLauncher';

// Pages
import Home from './pages/Home';
import Medicines from './pages/Medicines';
import History from './pages/History';
import SOS from './pages/SOS';
import Profile from './pages/Profile';
import Prescriptions from './pages/Prescriptions';
import Symptoms from './pages/Symptoms';
import Pharmacy from './pages/Pharmacy';
import Settings from './pages/Settings';
import Login from './pages/Login';
import MedicineInfo from './pages/MedicineInfo';
import Chatbot from './pages/Chatbot';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { t } = useLanguage();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100dvh',
        fontSize: '1.2rem',
        color: 'var(--text-muted)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px', animation: 'pillPulse 1.5s infinite' }}>💊</div>
          <p>{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const AppLayout = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 768 : false));

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`app-layout ${isDesktop ? 'desktop-layout' : 'mobile-layout'}`}>
      {isDesktop && <SidebarNav />}

      <div className="app-content-area">
        {/* Header */}
        <header className="app-header">
          <div className="logo">
            <img src="/pill.svg" alt="MEDICLOCK" />
            <span>{t('appName')}</span>
          </div>
          <div className="app-header-actions">
            <button className="header-icon-btn" title={t('notifications')} id="btn-header-notif" type="button">
              🔔
            </button>
            <button
              className="header-icon-btn"
              title={darkMode ? t('themeLight') : t('themeDark')}
              aria-label={darkMode ? t('themeLight') : t('themeDark')}
              onClick={toggleTheme}
              type="button"
              id="btn-theme-toggle"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button
              className="header-language-btn"
              title={t('languageSwitch')}
              aria-label={t('languageSwitch')}
              onClick={toggleLanguage}
              type="button"
              id="btn-language-toggle"
            >
              {language === 'en' ? 'हि' : 'EN'}
            </button>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/history" element={<History />} />
            <Route path="/sos" element={<SOS />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/symptoms" element={<Symptoms />} />
            <Route path="/pharmacy" element={<Pharmacy />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/medicine-info" element={<MedicineInfo />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {!isDesktop && <BottomNav />}
        <ChatbotLauncher isDesktop={isDesktop} />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
