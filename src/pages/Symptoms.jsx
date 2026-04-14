import { useState, useEffect } from 'react';
import { localDB } from '../firebase';

const commonSymptoms = [
  'Headache', 'Nausea', 'Dizziness', 'Fatigue', 'Fever',
  'Cough', 'Body Ache', 'Insomnia', 'Appetite Loss', 'Drowsiness',
  'Stomach Pain', 'Rash', 'Anxiety', 'Joint Pain',
];

const severityLevels = [
  { value: 'low', label: 'Mild', color: 'var(--warning)' },
  { value: 'medium', label: 'Moderate', color: 'var(--primary)' },
  { value: 'high', label: 'Severe', color: 'var(--danger)' },
];

const Symptoms = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [text, setText] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [severity, setSeverity] = useState('low');

  useEffect(() => {
    setSymptoms(localDB.getSymptoms());
  }, []);

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleAdd = () => {
    if (!text.trim() && selectedTags.length === 0) return;

    const sym = localDB.addSymptom({
      text: text.trim(),
      tags: selectedTags,
      severity,
    });
    setSymptoms(prev => [sym, ...prev]);
    setText('');
    setSelectedTags([]);
    setSeverity('low');
  };

  const handleDelete = (id) => {
    localDB.deleteSymptom(id);
    setSymptoms(prev => prev.filter(s => s.id !== id));
  };

  const sevStyle = severityLevels.find(s => s.value === severity);

  return (
    <div id="symptoms-page">
      <div className="page-header">
        <h1>📝 <span className="text-primary">Symptom Tracker</span></h1>
        <p className="subtitle">Log how you're feeling today</p>
      </div>

      {/* Add Symptom */}
      <div
        style={{
          padding: '16px',
          background: 'var(--surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          marginBottom: '20px',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        {/* Common symptom tags */}
        <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
          Quick Select
        </label>
        <div className="symptom-tags" style={{ marginBottom: '12px' }}>
          {commonSymptoms.map(tag => (
            <button
              key={tag}
              className={`symptom-tag ${selectedTags.includes(tag) ? 'selected' : ''}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Notes */}
        <div className="form-group">
          <label>Additional Notes</label>
          <textarea
            placeholder="Describe how you're feeling..."
            value={text}
            onChange={e => setText(e.target.value)}
            rows={2}
            style={{ resize: 'vertical' }}
          />
        </div>

        {/* Severity */}
        <div className="form-group">
          <label>Severity</label>
          <div className="tabs">
            {severityLevels.map(s => (
              <button
                key={s.value}
                className={`tab ${severity === s.value ? 'active' : ''}`}
                onClick={() => setSeverity(s.value)}
                style={severity === s.value ? { color: s.color } : {}}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <button
          className="btn btn-primary btn-full"
          onClick={handleAdd}
          id="btn-add-symptom"
        >
          + Log Symptom
        </button>
      </div>

      {/* Symptom Log */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">Recent Logs</span>
          <span className="section-link">{symptoms.length} entries</span>
        </div>

        {symptoms.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p>No symptoms logged yet.</p>
          </div>
        ) : (
          symptoms.map(sym => {
            const sev = severityLevels.find(s => s.value === sym.severity) || severityLevels[0];
            return (
              <div
                key={sym.id}
                className="animate-in"
                style={{
                  padding: '14px 16px',
                  background: 'var(--surface)',
                  borderRadius: 'var(--radius)',
                  border: '1px solid var(--border-light)',
                  marginBottom: '8px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                      {new Date(sym.date).toLocaleString('en-US', {
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                      <span style={{ marginLeft: '8px', color: sev.color, fontWeight: 500 }}>
                        • {sev.label}
                      </span>
                    </div>
                    {sym.text && <p style={{ fontSize: '0.9rem', marginBottom: '6px' }}>{sym.text}</p>}
                    {sym.tags && sym.tags.length > 0 && (
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {sym.tags.map(tag => (
                          <span
                            key={tag}
                            style={{
                              padding: '2px 10px',
                              borderRadius: 'var(--radius-pill)',
                              background: 'var(--primary-light)',
                              color: 'var(--primary)',
                              fontSize: '0.75rem',
                              fontWeight: 500,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(sym.id)}
                    style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Symptoms;
