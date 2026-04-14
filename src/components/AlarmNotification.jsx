import { formatTime12h } from '../utils/alarmScheduler';

/**
 * In-app alarm notification overlay
 * Shows when a dose is due with Taken/Snooze/Skip options
 */
const AlarmNotification = ({ alarm, onTaken, onSnooze, onSkip }) => {
  if (!alarm) return null;

  const { medicine, time } = alarm;

  return (
    <div className="notification-overlay" id="alarm-notification">
      <div className="notification-card">
        <div className="notification-header">
          <span style={{ fontSize: '1.5rem' }}>{medicine.icon || '💊'}</span>
          <div>
            <div style={{ fontWeight: 600, fontFamily: 'var(--font-primary)' }}>
              Time for {medicine.name}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {medicine.dosage} • {formatTime12h(time)}
            </div>
          </div>
        </div>
        <div className="notification-actions">
          <button
            className="btn btn-success btn-sm"
            onClick={() => onTaken(medicine, time)}
            style={{ flex: 1 }}
            id="btn-alarm-taken"
          >
            ✓ Taken
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => onSnooze(5)}
            style={{ flex: 1 }}
            id="btn-alarm-snooze"
          >
            ⏳ Snooze
          </button>
          <button
            className="btn btn-sm"
            onClick={() => onSkip(medicine, time)}
            style={{ flex: 1, background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
            id="btn-alarm-skip"
          >
            ✗ Skip
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlarmNotification;
