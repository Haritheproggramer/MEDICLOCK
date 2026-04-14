import { formatTime12h } from '../utils/alarmScheduler';

/**
 * Pill-shaped time button component
 * States: upcoming (orange pulse), taken (green), missed (red), future (default gray)
 */
const TimePill = ({ time, status = 'future', onClick }) => {
  const statusIcons = {
    taken: '✓',
    missed: '✗',
    upcoming: '◉',
    skipped: '⊘',
  };

  return (
    <button
      className={`time-pill ${status}`}
      onClick={() => onClick && onClick(time, status)}
      title={`${formatTime12h(time)} – ${status}`}
      id={`pill-${time.replace(':', '')}`}
    >
      {statusIcons[status] && <span>{statusIcons[status]}</span>}
      {formatTime12h(time)}
    </button>
  );
};

export default TimePill;
