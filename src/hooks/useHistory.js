import { useState, useCallback, useEffect } from 'react';
import { localDB } from '../firebase';

/**
 * Hook for history tracking
 */
export const useHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setHistory(localDB.getHistory());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const logDose = useCallback((medicineId, medicineName, scheduledTime, status) => {
    const entry = localDB.addHistory({
      medicineId,
      medicineName,
      scheduledTime,
      status,
      time: new Date().toISOString(),
    });
    setHistory(prev => [entry, ...prev]);
    return entry;
  }, []);

  const getTodayHistory = useCallback(() => {
    const today = new Date().toDateString();
    return history.filter(h => new Date(h.time).toDateString() === today);
  }, [history]);

  const getHistoryByDate = useCallback((date) => {
    const targetDate = new Date(date).toDateString();
    return history.filter(h => new Date(h.time).toDateString() === targetDate);
  }, [history]);

  const getStats = useCallback(() => {
    const today = new Date().toDateString();
    const todayEntries = history.filter(h => new Date(h.time).toDateString() === today);
    const taken = todayEntries.filter(h => h.status === 'taken').length;
    const missed = todayEntries.filter(h => h.status === 'missed').length;
    const skipped = todayEntries.filter(h => h.status === 'skipped').length;
    const total = taken + missed + skipped;
    const adherence = total > 0 ? Math.round((taken / total) * 100) : 100;

    return { taken, missed, skipped, total, adherence };
  }, [history]);

  return {
    history,
    loading,
    logDose,
    getTodayHistory,
    getHistoryByDate,
    getStats,
    refresh,
  };
};
