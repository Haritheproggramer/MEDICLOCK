import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { medicineInfoData } from '../utils/medicineInfoData';

const MedicineInfo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const scanRef = useRef(null);
  const [query, setQuery] = useState('');
  const [scanNotice, setScanNotice] = useState('');

  const medicines = useMemo(() => {
    if (!query.trim()) return medicineInfoData;

    return medicineInfoData.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('scan') === '1') {
      setTimeout(() => {
        scanRef.current?.click();
      }, 100);
      params.delete('scan');
      const nextSearch = params.toString();
      navigate(`${location.pathname}${nextSearch ? `?${nextSearch}` : ''}`, { replace: true });
    }
  }, [location.pathname, location.search, navigate]);

  const handleScanUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const scannedGuess = medicineInfoData.find(item =>
      file.name.toLowerCase().includes(item.name.toLowerCase())
    );

    if (scannedGuess) {
      setQuery(scannedGuess.name);
      setScanNotice(`Detected: ${scannedGuess.name}`);
      return;
    }

    setScanNotice('Scan uploaded. Use search to find medicine details.');
  };

  return (
    <div id="medicine-info-page">
      <div className="page-header">
        <h1>📚 <span className="text-primary">Medicine Info</span></h1>
        <p className="subtitle">Search medicine basics: uses, dosage, precautions</p>
      </div>

      <div className="medicine-info-toolbar">
        <div className="search-bar" style={{ marginBottom: 0 }}>
          <span className="search-icon">🔎</span>
          <input
            type="text"
            placeholder="Search medicine name..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            id="search-medicine-info"
          />
        </div>

        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => scanRef.current?.click()}
          id="btn-scan-medicine"
        >
          📷 Scan Medicine
        </button>

        <input
          ref={scanRef}
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: 'none' }}
          onChange={handleScanUpload}
        />
      </div>

      {scanNotice && (
        <p className="scan-notice" role="status">{scanNotice}</p>
      )}

      {medicines.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <p>No matching medicine found in local info set.</p>
        </div>
      ) : (
        <div className="medicine-info-grid">
          {medicines.map(medicine => (
            <article key={medicine.id} className="medicine-info-card animate-in">
              <h3>{medicine.name}</h3>
              <p><strong>Uses:</strong> {medicine.uses}</p>
              <p><strong>Dosage:</strong> {medicine.dosage}</p>
              <p><strong>Precautions:</strong> {medicine.precautions}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default MedicineInfo;
