import { NavLink, useLocation } from 'react-router-dom';

const sidebarItems = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/medicines', icon: '💊', label: 'Medicines' },
  { path: '/history', icon: '📋', label: 'History' },
  { path: '/symptoms', icon: '📝', label: 'Symptoms' },
  { path: '/prescriptions', icon: '📄', label: 'Prescriptions' },
  { path: '/medicine-info', icon: '📚', label: 'Medicine Info' },
  { path: '/chatbot', icon: '🤖', label: 'Chatbot' },
  { path: '/profile', icon: '👤', label: 'Profile' },
];

const SidebarNav = () => {
  const location = useLocation();

  return (
    <aside className="desktop-sidebar" id="desktop-sidebar">
      <div className="desktop-sidebar-brand">
        <img src="/pill.svg" alt="MEDICLOCK" />
        <div>
          <p className="desktop-sidebar-title">MEDICLOCK</p>
          <p className="desktop-sidebar-subtitle">Care Dashboard</p>
        </div>
      </div>

      <nav className="desktop-sidebar-nav">
        {sidebarItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={`desktop-nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="desktop-nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default SidebarNav;
