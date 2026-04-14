import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const sideItems = [
  { icon: '👤', labelKey: 'side.profile', path: '/profile' },
  { icon: '📍', labelKey: 'side.pharmacy', path: '/pharmacy' },
  { icon: '📋', labelKey: 'side.history', path: '/history' },
  { icon: '📝', labelKey: 'side.symptoms', path: '/symptoms' },
  { icon: '📄', labelKey: 'side.prescriptions', path: '/prescriptions' },
];

const SideIcons = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  return (
    <aside className="side-icons" id="side-icon-panel">
      {sideItems.map(item => {
        const label = t(item.labelKey);

        return (
          <button
            key={item.path}
            className={`side-icon-btn ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
            title={label}
            aria-label={label}
            id={`side-${label.toLowerCase()}`}
          >
            <span className="side-icon-mark" aria-hidden="true">{item.icon}</span>
            <span className="side-icon-label">{label}</span>
          </button>
        );
      })}
    </aside>
  );
};

export default SideIcons;
