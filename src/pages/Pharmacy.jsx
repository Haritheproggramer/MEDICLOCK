import { useState, useEffect } from 'react';

const Pharmacy = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        setError('Unable to get location. Please enable location services.');
        // Default to a central location (Delhi)
        setLocation({ lat: 28.6139, lng: 77.209 });
        setLoading(false);
      }
    );
  }, []);

  const mapUrl = location
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${location.lng - 0.02},${location.lat - 0.02},${location.lng + 0.02},${location.lat + 0.02}&layer=mapnik&marker=${location.lat},${location.lng}`
    : null;

  const searchPharmacyUrl = location
    ? `https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lng}#map=16/${location.lat}/${location.lng}&layers=N`
    : null;

  const googleMapsSearchUrl = location
    ? `https://www.google.com/maps/search/pharmacy/@${location.lat},${location.lng},15z`
    : null;

  return (
    <div id="pharmacy-page">
      <div className="page-header">
        <h1>📍 <span className="text-primary">Nearest Pharmacy</span></h1>
        <p className="subtitle">Find pharmacies near you</p>
      </div>

      {/* Map */}
      {loading ? (
        <div className="empty-state" style={{ minHeight: '200px' }}>
          <div className="empty-icon" style={{ animation: 'pillPulse 1.5s infinite' }}>📍</div>
          <p>Getting your location...</p>
        </div>
      ) : (
        <>
          {error && (
            <div
              style={{
                padding: '12px 16px',
                background: 'var(--warning-light)',
                borderRadius: 'var(--radius)',
                marginBottom: '16px',
                fontSize: '0.85rem',
                color: '#856404',
              }}
            >
              ⚠ {error}
            </div>
          )}

          {mapUrl && (
            <div className="map-container">
              <iframe
                title="Map"
                width="100%"
                height="100%"
                src={mapUrl}
                style={{ border: 'none' }}
              />
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
            <a
              href={googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-full"
              id="btn-google-maps-pharmacy"
            >
              🗺️ Search Pharmacies on Google Maps
            </a>

            <a
              href={searchPharmacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-full"
              id="btn-osm-pharmacy"
            >
              🌐 Open in OpenStreetMap
            </a>
          </div>

          {/* Quick pharmacy list (static for demo) */}
          <div className="section" style={{ marginTop: '24px' }}>
            <div className="section-header">
              <span className="section-title">Nearby (Demo)</span>
            </div>

            {[
              { name: 'MedPlus Pharmacy', dist: '0.5 km', time: 'Open till 10 PM' },
              { name: 'Apollo Pharmacy', dist: '1.2 km', time: 'Open 24 hrs' },
              { name: 'Wellness Forever', dist: '1.8 km', time: 'Open till 11 PM' },
            ].map((ph, i) => (
              <div
                key={i}
                className="settings-item animate-in"
                style={{ marginBottom: '8px' }}
                onClick={() => googleMapsSearchUrl && window.open(googleMapsSearchUrl, '_blank')}
              >
                <div className="settings-item-left">
                  <div className="settings-item-icon" style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
                    🏥
                  </div>
                  <div>
                    <div className="settings-item-label">{ph.name}</div>
                    <div className="settings-item-sublabel">{ph.dist} • {ph.time}</div>
                  </div>
                </div>
                <span className="settings-item-arrow">›</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Pharmacy;
