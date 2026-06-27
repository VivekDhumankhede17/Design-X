import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { TShirtIcon, ShirtIcon, SandoIcon } from '../components/GarmentIcons';
import './PrintMode.css';

const GARMENTS = [
  { name: 'T-Shirt', icon: <TShirtIcon size={40} color="#d4a574" /> },
  { name: 'Shirt', icon: <ShirtIcon size={40} color="#d4a574" /> },
  { name: 'Sando', icon: <SandoIcon size={40} color="#d4a574" /> },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const PLACEMENTS = ['Front', 'Back', 'Sleeve'];

function PrintMode({ user }) {
  const navigate = useNavigate();
  const [garment, setGarment] = useState(null);
  const [size, setSize] = useState('M');
  const [placement, setPlacement] = useState('Front');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  const validatePrint = () => {
    if (!garment) {
      setPopupMessage('Please select a garment type first.');
      setShowPopup(true);
      return;
    }
    if (!uploadedFile) {
      setPopupMessage('Please upload a logo/design to print.');
      setShowPopup(true);
      return;
    }
    if (garment === 'Sando' && placement === 'Sleeve') {
      setPopupMessage('Not Possible — Sandos do not have sleeves for printing.');
      setShowPopup(true);
      return;
    }

    setPopupMessage('');
    alert(`✅ Print order submitted!\n\nGarment: ${garment}\nSize: ${size}\nPlacement: ${placement}\nDesign: ${uploadedFile}`);
    navigate('/dashboard');
  };

  return (
    <div className="print-page">
      <Navbar user={user} onLogout={() => navigate('/login')} />

      <div className="print-content">
        <div className="page-header">
          <h1>Print Mode</h1>
          <p>Print your logo or design on garments — quick and simple</p>
        </div>

        <div className="print-layout">
          {/* Left: Configuration */}
          <div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Select Garment</h3>
            <div className="garment-grid">
              {GARMENTS.map(g => (
                <div
                  key={g.name}
                  className={`garment-card glass-card ${garment === g.name ? 'selected' : ''}`}
                  onClick={() => setGarment(g.name)}
                >
                  <div className="garment-icon">{g.icon}</div>
                  <div className="garment-name">{g.name}</div>
                </div>
              ))}
            </div>

            <h3 style={{ color: 'var(--text-primary)', margin: '24px 0 16px' }}>Select Size</h3>
            <div className="sizes-row" style={{ justifyContent: 'flex-start' }}>
              {SIZES.map(s => (
                <button
                  key={s}
                  className={`size-btn ${size === s ? 'selected' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>

            <h3 style={{ color: 'var(--text-primary)', margin: '24px 0 16px' }}>Upload Logo / Design</h3>
            <div className="print-upload" onClick={() => document.getElementById('print-file-input')?.click()}>
              <div className="print-upload-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d4a574" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                </svg>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>Click to upload your design</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>PNG, JPG, SVG</p>
              <input
                type="file"
                id="print-file-input"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
            </div>

            {uploadedFile && (
              <div className="print-uploaded">
                <span>✅</span>
                <span style={{ color: 'var(--success)' }}>{uploadedFile}</span>
              </div>
            )}

            <h3 style={{ color: 'var(--text-primary)', margin: '24px 0 16px' }}>Placement</h3>
            <div className="placement-selector">
              {PLACEMENTS.map(p => (
                <button
                  key={p}
                  className={`placement-btn ${placement === p ? 'selected' : ''}`}
                  onClick={() => setPlacement(p)}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '32px' }}
              onClick={validatePrint}
            >
              Submit Print Order
            </button>
          </div>

          {/* Right: Preview */}
          <div className="print-preview">
            <h3 style={{ color: 'var(--text-primary)' }}>Preview</h3>
            <div className="preview-garment">
              <div className="garment-shape" style={{ opacity: garment ? 0.8 : 0.15 }}>
                {garment === 'T-Shirt' ? <TShirtIcon size={180} color={garment ? '#d4a574' : '#ffffff'} /> :
                 garment === 'Shirt' ? <ShirtIcon size={180} color={garment ? '#d4a574' : '#ffffff'} /> :
                 garment === 'Sando' ? <SandoIcon size={180} color={garment ? '#d4a574' : '#ffffff'} /> :
                 <TShirtIcon size={180} color="#ffffff" />}
              </div>
              {uploadedFile && (
                <div className={`preview-logo ${placement.toLowerCase()}`}>
                  📷 {uploadedFile.substring(0, 10)}...
                </div>
              )}
            </div>
            <div className="glass-card" style={{ padding: '16px', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Garment</span>
                <span>{garment || '—'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Size</span>
                <span>{size}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Placement</span>
                <span>{placement}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Design</span>
                <span>{uploadedFile || '—'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Not Possible Popup */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>⚠️</div>
            <h3 style={{ marginBottom: '12px' }}>Not Possible</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{popupMessage}</p>
            <button className="btn btn-primary" onClick={() => setShowPopup(false)}>
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PrintMode;
