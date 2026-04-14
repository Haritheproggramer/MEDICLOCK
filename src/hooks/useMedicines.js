import { useState, useCallback, useEffect } from 'react';
import { localDB } from '../firebase';

/**
 * Hook for medicine CRUD operations with localStorage
 */
export const useMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setMedicines(localDB.getMedicines());
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addMedicine = useCallback((medicine) => {
    const newMed = localDB.addMedicine(medicine);
    setMedicines(prev => [...prev, newMed]);
    return newMed;
  }, []);

  const updateMedicine = useCallback((id, updates) => {
    const updated = localDB.updateMedicine(id, updates);
    if (updated) {
      setMedicines(prev => prev.map(m => m.id === id ? updated : m));
    }
    return updated;
  }, []);

  const deleteMedicine = useCallback((id) => {
    localDB.deleteMedicine(id);
    setMedicines(prev => prev.filter(m => m.id !== id));
  }, []);

  const addTimeSlot = useCallback((id, time) => {
    const med = medicines.find(m => m.id === id);
    if (med && !med.times.includes(time)) {
      const newTimes = [...med.times, time].sort();
      return updateMedicine(id, { times: newTimes });
    }
  }, [medicines, updateMedicine]);

  const removeTimeSlot = useCallback((id, time) => {
    const med = medicines.find(m => m.id === id);
    if (med) {
      const newTimes = med.times.filter(t => t !== time);
      return updateMedicine(id, { times: newTimes });
    }
  }, [medicines, updateMedicine]);

  return {
    medicines,
    loading,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    addTimeSlot,
    removeTimeSlot,
    refresh,
  };
};
