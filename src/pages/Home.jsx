import { useState, useEffect } from 'react';
import MedicineCard from '../components/MedicineCard';
import AddMedicineModal from '../components/AddMedicineModal';
import AlarmNotification from '../components/AlarmNotification';
import { useMedicines } from '../hooks/useMedicines';
import { useHistory } from '../hooks/useHistory';
import { useNotifications } from '../hooks/useNotifications';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { localDB } from '../firebase';
import { allSampleData } from '../utils/sampleData';
import { getNextDoseInfo } from '../utils/alarmScheduler';

const Home = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { medicines, addMedicine, deleteMedicine, updateMedicine, addTimeSlot, refresh } = useMedicines();
  const { logDose, getTodayHistory, getStats, refresh: refreshHistory } = useHistory();
  const { activeAlarm, dismissAlarm, snoozeAlarm, permission, requestPermission } = useNotifications(medicines);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editMedicine, setEditMedicine] = useState(null);

  // Seed sample data on first load
  useEffect(() => {
    const seeded = localDB.seedSampleData(allSampleData);
    if (seeded) {
      refresh();
      refreshHistory();
    }
  }, [refresh, refreshHistory]);

  const todayHistory = getTodayHistory();
  const stats = getStats();

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? t('home.greetingMorning') : hour < 17 ? t('home.greetingAfternoon') : t('home.greetingEvening');
  const dateStr = now.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const handleTaken = (medicine) => {
    // Find the next upcoming time
    const next = getNextDoseInfo(medicine.times);
    logDose(medicine.id, medicine.name, next.time, 'taken');
    refreshHistory();
  };

  const handleDelete = (medicine) => {
    if (window.confirm(`Delete ${medicine.name}?`)) {
      deleteMedicine(medicine.id);
    }
  };

  const handleEdit = (medicine) => {
    setEditMedicine(medicine);
    setShowAddModal(true);
  };

  const handleAddOrUpdate = (data) => {
    if (editMedicine) {
      updateMedicine(editMedicine.id, data);
      setEditMedicine(null);
    } else {
      addMedicine(data);
    }
  };

  const handleTimePillClick = (medicine, time, status) => {
    if (status === 'upcoming' || status === 'future') {
      logDose(medicine.id, medicine.name, time, 'taken');
      refreshHistory();
    }
  };

  const handleAlarmTaken = (medicine, time) => {
    logDose(medicine.id, medicine.name, time, 'taken');
    dismissAlarm();
    refreshHistory();
  };

  const handleAlarmSkip = (medicine, time) => {
    logDose(medicine.id, medicine.name, time, 'skipped');
    dismissAlarm();
    refreshHistory();
  };

  return (
    <div id="home-page">
      {/* Alarm notification overlay */}
      <AlarmNotification
        alarm={activeAlarm}
        onTaken={handleAlarmTaken}
        onSnooze={snoozeAlarm}
        onSkip={handleAlarmSkip}
      />

      {/* Greeting */}
      <div className="page-header">
        <p className="greeting">{greeting}, {user?.displayName || 'there'} 👋</p>
        <h1>{t('home.yourMedicines')}</h1>
        <p className="greeting-date">{dateStr}</p>
      </div>

      {/* Enable notifications prompt */}
      {permission !== 'granted' && permission !== 'unsupported' && (
        <div
          style={{
            padding: '12px 16px',
            background: 'var(--info-light)',
            border: '1px solid var(--info)',
            borderRadius: 'var(--radius)',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.85rem',
          }}
        >
          <span>🔔 {t('home.notificationsPrompt')}</span>
          <button
            className="btn btn-primary btn-sm"
            onClick={requestPermission}
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
          >
            {t('home.enable')}
          </button>
        </div>
      )}

      {/* Today's Stats */}
      <div className="stat-grid">
        <div className="stat-card animate-in">
          <div className="stat-value">{stats.taken}</div>
          <div className="stat-label">{t('home.takenToday')}</div>
        </div>
        <div className="stat-card animate-in">
          <div className="stat-value" style={{ color: stats.adherence >= 80 ? 'var(--success)' : 'var(--danger)' }}>
            {stats.adherence}%
          </div>
          <div className="stat-label">{t('home.adherence')}</div>
        </div>
      </div>

      {/* Section header */}
      <div className="section-header">
        <span className="section-title">{t('home.schedule')}</span>
        <span className="section-link">{medicines.length} {t('home.medicines')}</span>
      </div>

      {/* Medicine cards */}
      {medicines.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💊</div>
          <p>{t('home.empty')}</p>
        </div>
      ) : (
        medicines.map(med => (
          <MedicineCard
            key={med.id}
            medicine={med}
            todayHistory={todayHistory.filter(h => h.medicineId === med.id)}
            onTaken={handleTaken}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onAddTime={addTimeSlot}
            onTimePillClick={handleTimePillClick}
          />
        ))
      )}

      {/* FAB */}
      <button
        className="fab"
        onClick={() => { setEditMedicine(null); setShowAddModal(true); }}
        title={t('home.addMedicine')}
        id="fab-add-medicine"
      >
        +
      </button>

      {/* Modal */}
      <AddMedicineModal
        isOpen={showAddModal}
        onClose={() => { setShowAddModal(false); setEditMedicine(null); }}
        onAdd={handleAddOrUpdate}
        editMedicine={editMedicine}
      />
    </div>
  );
};

export default Home;
