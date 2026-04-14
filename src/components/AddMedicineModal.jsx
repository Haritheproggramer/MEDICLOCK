import { useState } from 'react';

const defaultIcons = ['💊', '💉', '🌞', '🤧', '🩹', '🩺', '🧴', '💧'];

const AddMedicineModal = ({ isOpen, onClose, onAdd, editMedicine = null }) => {
  const [form, setForm] = useState(
    editMedicine || {
      name: '',
      dosage: '',
      times: ['08:00'],
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      quantity: '',
      notes: '',
      icon: '💊',
    }
  );

  const [newTime, setNewTime] = useState('12:00');

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const addTimeSlot = () => {
    if (newTime && !form.times.includes(newTime)) {
      handleChange('times', [...form.times, newTime].sort());
    }
  };

  const removeTimeSlot = (time) => {
    handleChange('times', form.times.filter(t => t !== time));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAdd({
      ...form,
      quantity: form.quantity ? parseInt(form.quantity) : null,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} id="add-medicine-modal">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <h2>{editMedicine ? 'Edit Medicine' : 'Add Medicine'}</h2>

        <form onSubmit={handleSubmit}>
          {/* Icon selector */}
          <div className="form-group">
            <label>Icon</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {defaultIcons.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => handleChange('icon', icon)}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius)',
                    border: form.icon === icon ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                    background: form.icon === icon ? 'var(--primary-light)' : 'var(--bg)',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className="form-group">
            <label>Medicine Name *</label>
            <input
              type="text"
              placeholder="e.g., Paracetamol"
              value={form.name}
              onChange={e => handleChange('name', e.target.value)}
              required
              id="input-medicine-name"
            />
          </div>

          {/* Dosage */}
          <div className="form-group">
            <label>Dosage</label>
            <input
              type="text"
              placeholder="e.g., 500mg"
              value={form.dosage}
              onChange={e => handleChange('dosage', e.target.value)}
              id="input-dosage"
            />
          </div>

          {/* Time slots */}
          <div className="form-group">
            <label>Time Slots</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
              {form.times.map(time => (
                <div
                  key={time}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'var(--primary-light)',
                    border: '1px solid var(--primary)',
                    fontSize: '0.85rem',
                    color: 'var(--primary)',
                    fontWeight: 500,
                  }}
                >
                  {time}
                  <button
                    type="button"
                    onClick={() => removeTimeSlot(time)}
                    style={{ color: 'var(--danger)', fontWeight: 'bold', marginLeft: '4px' }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="time"
                value={newTime}
                onChange={e => setNewTime(e.target.value)}
                style={{ flex: 1 }}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={addTimeSlot}>
                + Add
              </button>
            </div>
          </div>

          {/* Dates */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={form.startDate}
                onChange={e => handleChange('startDate', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={form.endDate}
                onChange={e => handleChange('endDate', e.target.value)}
              />
            </div>
          </div>

          {/* Quantity */}
          <div className="form-group">
            <label>Total Pills / Quantity</label>
            <input
              type="number"
              placeholder="e.g., 30"
              value={form.quantity}
              onChange={e => handleChange('quantity', e.target.value)}
              min="0"
              id="input-quantity"
            />
          </div>

          {/* Notes */}
          <div className="form-group">
            <label>Notes</label>
            <textarea
              placeholder="e.g., Take after meals"
              value={form.notes}
              onChange={e => handleChange('notes', e.target.value)}
              rows={2}
              style={{ resize: 'vertical' }}
              id="input-notes"
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <button type="button" className="btn btn-secondary btn-full" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-full" id="btn-save-medicine">
              {editMedicine ? 'Update' : 'Add Medicine'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMedicineModal;
