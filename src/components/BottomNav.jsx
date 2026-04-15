import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const navItems = [
  { path: '/', icon: '🏠', labelKey: 'nav.home' },
  { path: '/medicines', icon: '💊', labelKey: 'nav.medicines' },
  { path: '/history', icon: '📋', labelKey: 'nav.history' },
  { path: '/sos', icon: 'SOS', labelKey: 'nav.sos', isSOS: true },
  { path: '/profile', icon: '👤', labelKey: 'nav.profile' },
];

const quickActions = [
  { id: 'add-medicine', label: 'Add Medicine', icon: '💊', path: '/medicines?action=add' },
  { id: 'upload-prescription', label: 'Upload Prescription', icon: '📄', path: '/prescriptions?action=add' },
  { id: 'add-symptoms', label: 'Add Symptoms', icon: '📝', path: '/symptoms' },
  { id: 'scan-medicine', label: 'Scan Medicine', icon: '📷', path: '/medicine-info?scan=1' },
  { id: 'medicine-info', label: 'Read About Medicines', icon: '📚', path: '/medicine-info' },
  { id: 'chatbot', label: 'Ask Chatbot', icon: '🤖', path: '/chatbot' },
];

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const [sheetOpen, setSheetOpen] = useState(false);

  const leftItems = navItems.slice(0, 3);
  const rightItems = navItems.slice(3);

  const handleQuickAction = (action) => {
    setSheetOpen(false);

    if (action.id === 'scan-medicine') {
      navigate('/medicine-info?scan=1');
      return;
    }

    navigate(action.path);
  };

  return (
    <>
      <nav className="bottom-nav" id="bottom-navigation">
        {leftItems.map(item => {
          const isActive = location.pathname === item.path;
          const label = t(item.labelKey);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''} ${item.isSOS ? 'sos-nav' : ''}`}
              id={`nav-${label.toLowerCase()}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{label}</span>
            </NavLink>
          );
        })}

        <button
          className={`nav-item nav-item-center ${sheetOpen ? 'active' : ''}`}
          type="button"
          onClick={() => setSheetOpen(prev => !prev)}
          aria-label="Open quick actions"
          id="nav-quick-actions"
        >
          <span className="nav-plus-btn">+</span>
        </button>

        {rightItems.map(item => {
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

      {sheetOpen && (
        <div className="quick-sheet-overlay" onClick={() => setSheetOpen(false)}>
          <section className="quick-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-handle" />
            <h3>Quick Actions</h3>
            <div className="quick-sheet-grid">
              {quickActions.map(action => (
                <button
                  key={action.id}
                  className="quick-action-btn"
                  type="button"
                  onClick={() => handleQuickAction(action)}
                >
                  <span className="quick-action-icon">{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
};

export default BottomNav;
