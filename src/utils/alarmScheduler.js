// Alarm scheduler utility

/**
 * Get the next upcoming time from a list of time strings
 * Returns { time, isUpcoming, minutesUntil }
 */
export const getNextDoseInfo = (times) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let closest = null;
  let closestDiff = Infinity;

  for (const timeStr of times) {
    const [h, m] = timeStr.split(':').map(Number);
    const timeMinutes = h * 60 + m;
    let diff = timeMinutes - currentMinutes;

    if (diff < 0) diff += 1440; // next day

    if (diff < closestDiff) {
      closestDiff = diff;
      closest = timeStr;
    }
  }

  return {
    time: closest,
    minutesUntil: closestDiff,
    isUpcoming: closestDiff <= 30,
    isSoon: closestDiff <= 60,
  };
};

/**
 * Classify a time slot relative to now
 * Returns: 'upcoming', 'past', 'future'
 */
export const getTimeStatus = (timeStr, historyForToday = []) => {
  const now = new Date();
  const [h, m] = timeStr.split(':').map(Number);
  const timeMinutes = h * 60 + m;
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Check if this time was already logged today
  const logged = historyForToday.find(entry => entry.scheduledTime === timeStr);
  if (logged) return logged.status; // 'taken', 'missed', 'skipped'

  const diff = timeMinutes - currentMinutes;
  if (diff >= -5 && diff <= 15) return 'upcoming';
  if (diff < -5) return 'missed'; // past and not logged
  return 'future';
};

/**
 * Schedule a browser notification
 */
export const scheduleNotification = (medicine, timeStr, callback) => {
  if (!('Notification' in window)) return null;

  const now = new Date();
  const [h, m] = timeStr.split(':').map(Number);
  const target = new Date(now);
  target.setHours(h, m, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  const delay = target - now;

  const timerId = setTimeout(() => {
    if (Notification.permission === 'granted') {
      const notif = new Notification(`💊 Time for ${medicine.name}`, {
        body: `${medicine.dosage} – ${timeStr}`,
        icon: '/pill.svg',
        tag: `med-${medicine.id}-${timeStr}`,
        requireInteraction: true,
      });

      notif.onclick = () => {
        window.focus();
        if (callback) callback(medicine, timeStr, 'taken');
        notif.close();
      };
    }
    if (callback) callback(medicine, timeStr);
  }, Math.min(delay, 2147483647)); // cap at max setTimeout value

  return timerId;
};

/**
 * Request notification permission
 */
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) return 'unsupported';

  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';

  const result = await Notification.requestPermission();
  return result;
};

/**
 * Format time string for display (e.g., "08:00" → "8:00 AM")
 */
export const formatTime12h = (timeStr) => {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`;
};
