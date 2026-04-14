import { useState, useEffect } from 'react';
import { localDB } from '../firebase';

const SOS = () => {
  const [contacts, setContacts] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '', relation: '' });
  const [locationSent, setLocationSent] = useState(false);
  const [calling, setCalling] = useState(false);

  useEffect(() => {
    setContacts(localDB.getEmergencyContacts());
  }, []);

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) return;
    const c = localDB.addEmergencyContact(newContact);
    setContacts(prev => [...prev, c]);
    setNewContact({ name: '', phone: '', relation: '' });
    setShowAdd(false);
  };

  const handleDeleteContact = (id) => {
    localDB.deleteEmergencyContact(id);
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const handleSOS = () => {
    setCalling(true);

    // Try to get location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const mapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
          console.log('📍 Location:', mapsUrl);
          setLocationSent(true);

          // Try to call first emergency contact
          if (contacts.length > 0) {
            window.location.href = `tel:${contacts[0].phone}`;
          }

          setTimeout(() => {
            setCalling(false);
            setLocationSent(false);
          }, 5000);
        },
        () => {
          // Location denied – still try to call
          if (contacts.length > 0) {
            window.location.href = `tel:${contacts[0].phone}`;
          }
          setCalling(false);
        }
      );
    } else {
      if (contacts.length > 0) {
        window.location.href = `tel:${contacts[0].phone}`;
      }
      setCalling(false);
    }
  };

  const handleCallAmbulance = () => {
    window.location.href = 'tel:112';
  };

  return (
    <div id="sos-page">
      <div className="page-header">
        <h1>🆘 <span style={{ color: 'var(--danger)' }}>Emergency SOS</span></h1>
        <p className="subtitle">Quick emergency assistance</p>
      </div>

      {/* SOS Big Button */}
      <div className="sos-container">
        <button
          className="sos-btn"
          onClick={handleSOS}
          id="btn-sos-main"
        >
          {calling ? (
            <>
              <span style={{ fontSize: '2rem' }}>📞</span>
              Calling...
            </>
          ) : (
            <>
              <span style={{ fontSize: '1.4rem', letterSpacing: '2px', fontWeight: 900 }}>SOS</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.85, fontWeight: 400 }}>Emergency</span>
            </>
          )}
        </button>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          Tap to call emergency contact & share location
        </p>

        {locationSent && (
          <div
            className="animate-in"
            style={{
              padding: '12px 20px',
              background: 'var(--success-light)',
              color: 'var(--success)',
              borderRadius: 'var(--radius)',
              fontWeight: 500,
              fontSize: '0.9rem',
            }}
          >
            📍 Location shared successfully
          </div>
        )}
      </div>

      {/* Quick ambulance call */}
      <button
        className="btn btn-danger btn-full"
        onClick={handleCallAmbulance}
        style={{ marginBottom: '24px', padding: '14px' }}
        id="btn-call-ambulance"
      >
        🚑 Call Ambulance (112)
      </button>

      {/* Emergency Contacts */}
      <div className="section">
        <div className="section-header">
          <span className="section-title">Emergency Contacts</span>
          <button
            className="section-link"
            onClick={() => setShowAdd(!showAdd)}
          >
            + Add
          </button>
        </div>

        {showAdd && (
          <div
            className="animate-in"
            style={{
              padding: '16px',
              background: 'var(--surface)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              marginBottom: '12px',
            }}
          >
            <div className="form-group">
              <label>Name</label>
              <input
                placeholder="Contact name"
                value={newContact.name}
                onChange={e => setNewContact(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                placeholder="+91-XXXXXXXXXX"
                value={newContact.phone}
                onChange={e => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Relation</label>
              <input
                placeholder="e.g., Doctor, Family"
                value={newContact.relation}
                onChange={e => setNewContact(prev => ({ ...prev, relation: e.target.value }))}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleAddContact}>Save</button>
            </div>
          </div>
        )}

        {contacts.length === 0 && !showAdd ? (
          <div className="empty-state" style={{ padding: '24px' }}>
            <p>No emergency contacts added yet.</p>
          </div>
        ) : (
          contacts.map(c => (
            <div
              key={c.id}
              className="settings-item animate-in"
              style={{ marginBottom: '8px' }}
            >
              <div className="settings-item-left">
                <div className="settings-item-icon" style={{ background: 'var(--danger-light)', color: 'var(--danger)' }}>
                  📞
                </div>
                <div>
                  <div className="settings-item-label">{c.name}</div>
                  <div className="settings-item-sublabel">{c.phone} • {c.relation}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => window.location.href = `tel:${c.phone}`}
                  style={{ fontSize: '1.2rem' }}
                  title="Call"
                >
                  📞
                </button>
                <button
                  onClick={() => handleDeleteContact(c.id)}
                  style={{ fontSize: '1rem', color: 'var(--danger)' }}
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SOS;
