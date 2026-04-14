import { useMemo, useState } from 'react';
import { useSwipe } from '../hooks/useSwipe';
import TimePill from './TimePill';
import { getTimeStatus, getNextDoseInfo } from '../utils/alarmScheduler';
import { predictRefill, getRefillUrgency } from '../utils/refillPredictor';

/**
 * Swipeable medicine card matching the hand-drawn prototype
 * → Swipe right = Mark as Taken
 * ← Swipe left = Delete/Edit
 */
const MedicineCard = ({
  medicine,
  todayHistory = [],
  onTaken,
  onDelete,
  onEdit,
  onAddTime,
  onTimePillClick,
}) => {
  const [showAddTime, setShowAddTime] = useState(false);
  const [newTime, setNewTime] = useState('12:00');

  const { swipeOffset, swipeDirection, handlers } = useSwipe({
    onSwipeRight: () => onTaken && onTaken(medicine),
    onSwipeLeft: () => onDelete && onDelete(medicine),
    threshold: 80,
  });

  const nextDose = useMemo(
    () => getNextDoseInfo(medicine.times),
    [medicine.times]
  );

  const refill = useMemo(
    () => predictRefill(medicine),
    [medicine]
  );

  const refillUrgency = getRefillUrgency(refill.daysLeft);
  const isUpcoming = nextDose.isUpcoming;

  const handleAddTime = () => {
    if (onAddTime && newTime) {
      onAddTime(medicine.id, newTime);
      setShowAddTime(false);
    }
  };

  return (
    <div
      className={`medicine-card animate-in ${isUpcoming ? 'upcoming' : ''} ${
        swipeDirection === 'right' ? 'swiping-right' : ''
      } ${swipeDirection === 'left' ? 'swiping-left' : ''}`}
      id={`card-${medicine.id}`}
      {...handlers}
    >
      {/* Swipe backgrounds */}
      <div className={`swipe-bg left ${swipeDirection === 'left' ? 'visible' : ''}`}>
        🗑️
      </div>
      <div className={`swipe-bg right ${swipeDirection === 'right' ? 'visible' : ''}`}>
        ✓
      </div>

      {/* Card inner (moves with swipe) */}
      <div
        className="medicine-card-inner"
        style={{ transform: `translateX(${swipeOffset * 0.3}px)` }}
      >
        {/* Header */}
        <div className="medicine-card-header">
          <div className="medicine-icon">{medicine.icon || '💊'}</div>
          <div className="medicine-info">
            <div className="medicine-name">{medicine.name}</div>
            <div className="medicine-dosage">{medicine.dosage}</div>
          </div>
          <button
            className="medicine-more"
            onClick={() => onEdit && onEdit(medicine)}
            title="Edit"
          >
            ⋮
          </button>
        </div>

        {/* Time pills */}
        <div className="time-pills">
          {medicine.times.map(time => {
            const status = getTimeStatus(time, todayHistory);
            return (
              <TimePill
                key={time}
                time={time}
                status={status}
                onClick={(t, s) => onTimePillClick && onTimePillClick(medicine, t, s)}
              />
            );
          })}

          {/* Add time button */}
          {showAddTime ? (
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <input
                type="time"
                value={newTime}
                onChange={e => setNewTime(e.target.value)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '999px',
                  border: '1.5px solid var(--primary)',
                  fontSize: '0.82rem',
                  width: '100px',
                }}
              />
              <button
                className="time-pill upcoming"
                onClick={handleAddTime}
                style={{ padding: '4px 10px' }}
              >
                ✓
              </button>
              <button
                className="time-pill"
                onClick={() => setShowAddTime(false)}
                style={{ padding: '4px 10px' }}
              >
                ✗
              </button>
            </div>
          ) : (
            <button
              className="time-pill add"
              onClick={() => setShowAddTime(true)}
              title="Add time slot"
            >
              +
            </button>
          )}
        </div>

        {/* Refill warning */}
        {refillUrgency !== 'none' && (
          <div
            style={{
              marginTop: '8px',
              fontSize: '0.75rem',
              color: refillUrgency === 'critical' ? 'var(--danger)' : 'var(--warning)',
              fontWeight: 500,
            }}
          >
            ⚠ {refill.remaining} pills left ({refill.daysLeft} days)
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineCard;
