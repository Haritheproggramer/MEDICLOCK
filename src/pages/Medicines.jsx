import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MedicineCard from '../components/MedicineCard';
import AddMedicineModal from '../components/AddMedicineModal';
import { useMedicines } from '../hooks/useMedicines';
import { useHistory } from '../hooks/useHistory';
import { predictRefill, getRefillUrgency } from '../utils/refillPredictor';
import { getNextDoseInfo } from '../utils/alarmScheduler';

const Medicines = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { medicines, addMedicine, deleteMedicine, updateMedicine, addTimeSlot } = useMedicines();
  const { logDose, getTodayHistory, refresh: refreshHistory } = useHistory();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editMedicine, setEditMedicine] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, refill

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('action') === 'add') {
      setEditMedicine(null);
      setShowAddModal(true);
      params.delete('action');
      const nextSearch = params.toString();
      navigate(`${location.pathname}${nextSearch ? `?${nextSearch}` : ''}`, { replace: true });
    }
  }, [location.pathname, location.search, navigate]);

  const todayHistory = getTodayHistory();

  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'refill') {
      const refill = predictRefill(med);
      return matchesSearch && refill.needsRefill;
    }
    if (filter === 'active') {
      const now = new Date();
      const end = med.endDate ? new Date(med.endDate) : new Date('2099-12-31');
      return matchesSearch && end >= now;
    }
    return matchesSearch;
  });

  const handleTaken = (medicine) => {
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

  return (
    <div id="medicines-page">
      <div className="page-header">
        <h1>💊 <span className="text-primary">Medicines</span></h1>
        <p className="subtitle">Manage your medications</p>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search medicines..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          id="search-medicines"
        />
      </div>

      {/* Filter tabs */}
      <div className="tabs">
        {['all', 'active', 'refill'].map(f => (
          <button
            key={f}
            className={`tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f === 'active' ? 'Active' : '⚠ Refill'}
          </button>
        ))}
      </div>

      {/* Medicine list */}
      {filteredMedicines.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <p>{search ? 'No medicines match your search.' : 'No medicines found.'}</p>
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            + Add Medicine
          </button>
        </div>
      ) : (
        filteredMedicines.map(med => (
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
        title="Add Medicine"
        id="fab-add-medicine-page"
      >
        +
      </button>

      <AddMedicineModal
        isOpen={showAddModal}
        onClose={() => { setShowAddModal(false); setEditMedicine(null); }}
        onAdd={handleAddOrUpdate}
        editMedicine={editMedicine}
      />
    </div>
  );
};

export default Medicines;
