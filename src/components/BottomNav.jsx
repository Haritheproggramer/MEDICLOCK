import { NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const navItems = [
  { path: '/', icon: '🏠', labelKey: 'nav.home' },
  { path: '/medicines', icon: '💊', labelKey: 'nav.medicines' },
  { path: '/history', icon: '📋', labelKey: 'nav.history' },
  { path: '/sos', icon: 'SOS', labelKey: 'nav.sos', isSOS: true },
  { path: '/profile', icon: '👤', labelKey: 'nav.profile' },
];

const BottomNav = () => {
  const location = useLocation();
  const { t } = useLanguage();

  return (
    <nav className="bottom-nav" id="bottom-navigation">
      {navItems.map(item => {
        const isActive = location.pathname === item.path;
        const label = t(item.labelKey);
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive ? 'active' : ''} ${item.isSOS ? 'sos-nav' : ''}`}
            id={`nav-${label.toLowerCase()}`}
          >
            <span className="nav-icon">
              {item.isSOS ? item.icon : item.icon}
            </span>
            <span>{label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default BottomNav;
