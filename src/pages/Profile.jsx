import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useHistory } from '../hooks/useHistory';
import { useMedicines } from '../hooks/useMedicines';
import { localDB } from '../firebase';

const Profile = () => {
  const { user, logout } = useAuth();
  const { getStats } = useHistory();
  const { medicines } = useMedicines();
  const navigate = useNavigate();
  const profile = localDB.getProfile();
  const stats = getStats();

  const menuItems = [
    { icon: '⚙️', label: 'Settings', sublabel: 'Theme, notifications, language', path: '/settings' },
    { icon: '📄', label: 'Prescriptions', sublabel: 'View uploaded prescriptions', path: '/prescriptions' },
    { icon: '📝', label: 'Symptom Tracker', sublabel: 'Log your daily symptoms', path: '/symptoms' },
    { icon: '📍', label: 'Nearest Pharmacy', sublabel: 'Find pharmacies near you', path: '/pharmacy' },
    { icon: '📋', label: 'History', sublabel: 'View dose history', path: '/history' },
    { icon: '🆘', label: 'Emergency Contacts', sublabel: 'Manage SOS contacts', path: '/sos' },
  ];

  return (
    <div id="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          {(profile.name || user?.displayName || 'U')[0].toUpperCase()}
        </div>
        <h2>{profile.name || user?.displayName || 'User'}</h2>
        <p className="text-secondary" style={{ fontSize: '0.85rem' }}>{user?.email}</p>
      </div>

      {/* Quick Stats */}
      <div className="stat-grid" style={{ marginBottom: '24px' }}>
        <div className="stat-card">
          <div className="stat-value">{medicines.length}</div>
          <div className="stat-label">Medicines</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: stats.adherence >= 80 ? 'var(--success)' : 'var(--danger)' }}>
            {stats.adherence}%
          </div>
          <div className="stat-label">Today's Adherence</div>
        </div>
      </div>

      {/* Menu */}
      <div className="settings-list" style={{ gap: '8px', display: 'flex', flexDirection: 'column' }}>
        {menuItems.map(item => (
          <button
            key={item.path}
            className="settings-item"
            onClick={() => navigate(item.path)}
          >
            <div className="settings-item-left">
              <div className="settings-item-icon">{item.icon}</div>
              <div>
                <div className="settings-item-label">{item.label}</div>
                <div className="settings-item-sublabel">{item.sublabel}</div>
              </div>
            </div>
            <span className="settings-item-arrow">›</span>
          </button>
        ))}
      </div>

      {/* Logout */}
      <button
        className="btn btn-secondary btn-full"
        onClick={() => { logout(); navigate('/login'); }}
        style={{ marginTop: '24px', color: 'var(--danger)' }}
        id="btn-logout"
      >
        Sign Out
      </button>

      <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        MEDICLOCK v1.0 • Made with ❤️
      </p>
    </div>
  );
};

export default Profile;
