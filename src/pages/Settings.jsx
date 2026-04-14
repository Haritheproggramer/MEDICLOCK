import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { localDB } from '../firebase';
import { allSampleData } from '../utils/sampleData';

const Settings = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [settings, setSettings] = useState(localDB.getSettings());

  const updateSetting = (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    localDB.updateSettings(updated);

    if (key === 'language') {
      setLanguage(value);
    }
  };

  const languages = [
    { code: 'en', label: t('languageEnglish') },
    { code: 'hi', label: t('languageHindi') },
  ];

  const handleClearData = () => {
    if (window.confirm(t('settings.clearConfirm'))) {
      localDB.clearAll();
      window.location.reload();
    }
  };

  return (
    <div id="settings-page">
      <div className="page-header">
        <h1>⚙️ <span className="text-primary">{t('settings.title')}</span></h1>
        <p className="subtitle">{t('settings.subtitle')}</p>
      </div>

      {/* Appearance */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">{t('settings.appearance')}</span>
        </div>

        <div className="settings-item" style={{ marginBottom: '8px' }}>
          <div className="settings-item-left">
            <div className="settings-item-icon">
              {darkMode ? '🌙' : '☀️'}
            </div>
            <div>
              <div className="settings-item-label">{t('settings.darkMode')}</div>
              <div className="settings-item-sublabel">
                {darkMode ? t('settings.darkActive') : t('settings.lightActive')}
              </div>
            </div>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleTheme}
              id="toggle-dark-mode"
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Notifications */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">{t('settings.notifications')}</span>
        </div>

        <div className="settings-item" style={{ marginBottom: '8px' }}>
          <div className="settings-item-left">
            <div className="settings-item-icon">🔔</div>
            <div>
              <div className="settings-item-label">{t('settings.pushNotifications')}</div>
              <div className="settings-item-sublabel">{t('settings.receiveDose')}</div>
            </div>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={e => updateSetting('notifications', e.target.checked)}
              id="toggle-notifications"
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Language */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">{t('settings.language')}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {languages.map(lang => (
            <button
              key={lang.code}
              className="settings-item"
              onClick={() => updateSetting('language', lang.code)}
              style={{ marginBottom: '4px' }}
            >
              <div className="settings-item-left">
                <div className="settings-item-icon">🌐</div>
                <div className="settings-item-label">{lang.label}</div>
              </div>
              {language === lang.code && (
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Data */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">{t('settings.data')}</span>
        </div>

        <button
          className="settings-item"
          onClick={handleClearData}
          style={{ marginBottom: '8px' }}
        >
          <div className="settings-item-left">
            <div className="settings-item-icon" style={{ background: 'var(--danger-light)', color: 'var(--danger)' }}>
              🗑️
            </div>
            <div>
              <div className="settings-item-label" style={{ color: 'var(--danger)' }}>{t('settings.clearAll')}</div>
              <div className="settings-item-sublabel">{t('settings.clearDescription')}</div>
            </div>
          </div>
          <span className="settings-item-arrow">›</span>
        </button>

          <button
          className="settings-item"
          onClick={() => {
            localDB.clearAll();
            localDB.seedSampleData(allSampleData);
            window.location.reload();
          }}
        >
          <div className="settings-item-left">
            <div className="settings-item-icon" style={{ background: 'var(--info-light)', color: 'var(--info)' }}>
              🔄
            </div>
            <div>
              <div className="settings-item-label">{t('settings.resetSample')}</div>
              <div className="settings-item-sublabel">{t('settings.resetDescription')}</div>
            </div>
          </div>
          <span className="settings-item-arrow">›</span>
        </button>
      </div>

      {/* About */}
      <div
        style={{
          textAlign: 'center',
          padding: '24px',
          color: 'var(--text-muted)',
          fontSize: '0.78rem',
        }}
      >
        <p><strong>MEDICLOCK</strong> v1.0</p>
        <p>{t('settings.footerLine')}</p>
        <p style={{ marginTop: '8px' }}>© 2026 MEDICLOCK</p>
      </div>
    </div>
  );
};

export default Settings;
