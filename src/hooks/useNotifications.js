import { useEffect, useRef, useCallback, useState } from 'react';
import { requestNotificationPermission, scheduleNotification } from '../utils/alarmScheduler';

/**
 * Hook for managing notifications/alarms
 */
export const useNotifications = (medicines) => {
  const [permission, setPermission] = useState('default');
  const [activeAlarm, setActiveAlarm] = useState(null);
  const timerRefs = useRef([]);

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    const result = await requestNotificationPermission();
    setPermission(result);
    return result;
  }, []);

  const scheduleAll = useCallback(() => {
    // Clear existing timers
    timerRefs.current.forEach(id => clearTimeout(id));
    timerRefs.current = [];

    if (permission !== 'granted') return;

    medicines.forEach(med => {
      med.times.forEach(time => {
        const timerId = scheduleNotification(med, time, (medicine, timeStr) => {
          setActiveAlarm({ medicine, time: timeStr });
        });
        if (timerId) timerRefs.current.push(timerId);
      });
    });
  }, [medicines, permission]);

  useEffect(() => {
    scheduleAll();
    return () => {
      timerRefs.current.forEach(id => clearTimeout(id));
    };
  }, [scheduleAll]);

  const dismissAlarm = useCallback(() => {
    setActiveAlarm(null);
  }, []);

  const snoozeAlarm = useCallback((minutes = 5) => {
    const alarm = activeAlarm;
    setActiveAlarm(null);

    if (alarm) {
      const timerId = setTimeout(() => {
        setActiveAlarm(alarm);
      }, minutes * 60 * 1000);
      timerRefs.current.push(timerId);
    }
  }, [activeAlarm]);

  return {
    permission,
    activeAlarm,
    requestPermission,
    dismissAlarm,
    snoozeAlarm,
    scheduleAll,
  };
};
