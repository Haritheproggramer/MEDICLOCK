import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { localDB } from '../firebase';

const Prescriptions = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [prescriptions, setPrescriptions] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ doctorName: '', notes: '', imageUrl: null });

  useEffect(() => {
    setPrescriptions(localDB.getPrescriptions());
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('action') === 'add') {
      setShowAdd(true);
      params.delete('action');
      const nextSearch = params.toString();
      navigate(`${location.pathname}${nextSearch ? `?${nextSearch}` : ''}`, { replace: true });
    }
  }, [location.pathname, location.search, navigate]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Convert to base64 for localStorage storage
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm(prev => ({ ...prev, imageUrl: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    if (!form.doctorName.trim() && !form.notes.trim()) return;
    const p = localDB.addPrescription(form);
    setPrescriptions(prev => [p, ...prev]);
    setForm({ doctorName: '', notes: '', imageUrl: null });
    setShowAdd(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this prescription?')) {
      localDB.deletePrescription(id);
      setPrescriptions(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div id="prescriptions-page">
      <div className="page-header">
        <h1>📄 <span className="text-primary">Prescriptions</span></h1>
        <p className="subtitle">Store and manage your prescriptions</p>
      </div>

      {/* Add button */}
      <button
        className="btn btn-primary btn-full"
        onClick={() => setShowAdd(!showAdd)}
        style={{ marginBottom: '20px' }}
        id="btn-add-prescription"
      >
        + Add Prescription
      </button>

      {/* Add Form */}
      {showAdd && (
        <div
          className="animate-in"
          style={{
            padding: '16px',
            background: 'var(--surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            marginBottom: '20px',
          }}
        >
          <div className="form-group">
            <label>Doctor Name</label>
            <input
              placeholder="Dr. Name"
              value={form.doctorName}
              onChange={e => setForm(prev => ({ ...prev, doctorName: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea
              placeholder="Add notes about this prescription..."
              value={form.notes}
              onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
              rows={2}
            />
          </div>
          <div className="form-group">
            <label>Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{
                padding: '10px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius)',
              }}
            />
          </div>
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="Preview"
              style={{
                width: '100%',
                maxHeight: '200px',
                objectFit: 'cover',
                borderRadius: 'var(--radius)',
                marginBottom: '12px',
              }}
            />
          )}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={handleAdd}>Save</button>
          </div>
        </div>
      )}

      {/* Prescription cards */}
      {prescriptions.length === 0 && !showAdd ? (
        <div className="empty-state">
          <div className="empty-icon">📄</div>
          <p>No prescriptions uploaded yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '12px' }}>
          {prescriptions.map(p => (
            <div key={p.id} className="prescription-card animate-in">
              {p.imageUrl ? (
                <img
                  src={p.imageUrl}
                  alt="Prescription"
                  className="prescription-card-image"
                  style={{ objectFit: 'cover', height: '160px', width: '100%' }}
                />
              ) : (
                <div className="prescription-card-image">📄</div>
              )}
              <div className="prescription-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem' }}>{p.doctorName || 'Untitled'}</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {p.notes}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {new Date(p.uploadedAt).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(p.id)}
                    style={{ color: 'var(--danger)', fontSize: '0.9rem' }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Prescriptions;
