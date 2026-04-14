import { useState, useMemo } from 'react';
import { useHistory } from '../hooks/useHistory';
import { formatTime12h } from '../utils/alarmScheduler';

const History = () => {
  const { history, getStats } = useHistory();
  const [viewMode, setViewMode] = useState('daily'); // daily, weekly
  const [selectedDate, setSelectedDate] = useState(new Date());

  const stats = getStats();

  // Generate date pills for the current week
  const datePills = useMemo(() => {
    const days = [];
    const today = new Date();
    for (let i = -3; i <= 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      days.push(d);
    }
    return days;
  }, []);

  // Filter history by selected date
  const filteredHistory = useMemo(() => {
    const targetDate = selectedDate.toDateString();
    return history.filter(h => new Date(h.time).toDateString() === targetDate);
  }, [history, selectedDate]);

  // Weekly stats
  const weeklyStats = useMemo(() => {
    if (viewMode !== 'weekly') return null;
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - 6);

    const weekHistory = history.filter(h => {
      const d = new Date(h.time);
      return d >= weekStart && d <= today;
    });

    const taken = weekHistory.filter(h => h.status === 'taken').length;
    const missed = weekHistory.filter(h => h.status === 'missed').length;
    const total = weekHistory.length;
    const adherence = total > 0 ? Math.round((taken / total) * 100) : 100;

    return { taken, missed, total, adherence };
  }, [history, viewMode]);

  const statusStyles = {
    taken: { color: 'var(--success)', label: '✓ Taken', bg: 'var(--success-light)' },
    missed: { color: 'var(--danger)', label: '✗ Missed', bg: 'var(--danger-light)' },
    skipped: { color: 'var(--text-muted)', label: '⊘ Skipped', bg: 'var(--bg-secondary)' },
  };

  return (
    <div id="history-page">
      <div className="page-header">
        <h1>📋 <span className="text-primary">History</span></h1>
        <p className="subtitle">Track your medication intake</p>
      </div>

      {/* View mode tabs */}
      <div className="tabs">
        <button className={`tab ${viewMode === 'daily' ? 'active' : ''}`} onClick={() => setViewMode('daily')}>
          Daily
        </button>
        <button className={`tab ${viewMode === 'weekly' ? 'active' : ''}`} onClick={() => setViewMode('weekly')}>
          Weekly
        </button>
      </div>

      {/* Date pills */}
      {viewMode === 'daily' && (
        <div className="date-pills">
          {datePills.map((d, i) => {
            const isActive = d.toDateString() === selectedDate.toDateString();
            const isToday = d.toDateString() === new Date().toDateString();
            return (
              <button
                key={i}
                className={`date-pill ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedDate(d)}
              >
                <span className="day-name">
                  {isToday ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <span className="day-num">{d.getDate()}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Stats overview */}
      {viewMode === 'daily' ? (
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--success)' }}>{stats.taken}</div>
            <div className="stat-label">Taken</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--danger)' }}>{stats.missed}</div>
            <div className="stat-label">Missed</div>
          </div>
        </div>
      ) : weeklyStats && (
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-value">{weeklyStats.total}</div>
            <div className="stat-label">Total Doses</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: weeklyStats.adherence >= 80 ? 'var(--success)' : 'var(--danger)' }}>
              {weeklyStats.adherence}%
            </div>
            <div className="stat-label">Adherence</div>
          </div>
        </div>
      )}

      {/* Timeline */}
      {viewMode === 'daily' && (
        <div className="section">
          <div className="section-header">
            <span className="section-title">Timeline</span>
            <span className="section-link">{filteredHistory.length} entries</span>
          </div>

          {filteredHistory.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>No history for this day.</p>
            </div>
          ) : (
            <div className="timeline">
              {filteredHistory.map(entry => {
                const style = statusStyles[entry.status] || statusStyles.taken;
                return (
                  <div key={entry.id} className="timeline-item animate-in">
                    <div className={`timeline-dot ${entry.status}`} />
                    <div className="timeline-content">
                      <div className="timeline-time">
                        {new Date(entry.time).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                        {entry.scheduledTime && ` (Scheduled: ${formatTime12h(entry.scheduledTime)})`}
                      </div>
                      <div className="timeline-medicine">{entry.medicineName}</div>
                      <div className="timeline-status" style={{ color: style.color }}>
                        {style.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Weekly heatmap-style view */}
      {viewMode === 'weekly' && (
        <div className="section">
          <div className="section-header">
            <span className="section-title">Last 7 Days</span>
          </div>
          {datePills.slice(0, 7).map((d, i) => {
            const dayHistory = history.filter(h => new Date(h.time).toDateString() === d.toDateString());
            const taken = dayHistory.filter(h => h.status === 'taken').length;
            const total = dayHistory.length;
            return (
              <div
                key={i}
                className="animate-in"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-light)',
                }}
              >
                <div style={{ width: '60px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })}
                </div>
                <div style={{ flex: 1, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-pill)', height: '8px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: total > 0 ? `${(taken / total) * 100}%` : '0%',
                      background: taken === total && total > 0 ? 'var(--success)' : 'var(--primary)',
                      borderRadius: 'var(--radius-pill)',
                      transition: 'width 0.5s ease',
                    }}
                  />
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', width: '45px', textAlign: 'right' }}>
                  {taken}/{total}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default History;
