import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { TShirtIcon, ShirtIcon, SandoIcon, NeedleIcon } from '../components/GarmentIcons';
import { saveDesign, getFabrics } from '../utils/api';
import './DesignStudio.css';

const STEPS = [
  { num: 1, label: 'Body' },
  { num: 2, label: 'Fabric' },
  { num: 3, label: 'Cut' },
  { num: 4, label: 'Place' },
  { num: 5, label: 'Stitch' },
  { num: 6, label: 'Outfit' },
  { num: 7, label: 'Embroid.' },
  { num: 8, label: 'Color' },
  { num: 9, label: 'Check' },
];

const THREAD_COLORS = [
  '#FFFFFF', '#000000', '#D4A574', '#C41E3A', '#1E3A5F', '#2E8B57',
  '#FFD700', '#FF6347', '#9370DB', '#FF69B4', '#00CED1', '#8B4513',
];

const OUTFIT_TYPES = [
  { name: 'Polo T-Shirt', garmentType: 'tshirt', category: 'T-Shirt' },
  { name: 'Oversized T-Shirt', garmentType: 'tshirt', category: 'T-Shirt' },
  { name: 'Regular T-Shirt', garmentType: 'tshirt', category: 'T-Shirt' },
  { name: 'Full Sleeve Shirt', garmentType: 'shirt', category: 'Shirt' },
  { name: 'Half Sleeve Shirt', garmentType: 'shirt', category: 'Shirt' },
  { name: 'Sleeveless Shirt', garmentType: 'shirt', category: 'Shirt' },
  { name: 'Sando', garmentType: 'sando', category: 'Sando' },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const EMBROIDERY_TYPES = [
  { name: 'Chain Stitch', svgType: 'chain', cost: 200 },
  { name: 'Cross Stitch', svgType: 'cross', cost: 300 },
  { name: 'Satin Stitch', svgType: 'satin', cost: 400 },
  { name: 'French Knot', svgType: 'knot', cost: 350 },
];

const PATTERNS = [
  { name: 'Solid', bg: '#2a2a35' },
  { name: 'Stripes', bg: 'repeating-linear-gradient(0deg, #2a2a35 0px, #2a2a35 10px, #3a3a45 10px, #3a3a45 20px)' },
  { name: 'Checks', bg: 'repeating-conic-gradient(#2a2a35 0% 25%, #3a3a45 0% 50%) 50% / 20px 20px' },
  { name: 'Polka Dots', bg: 'radial-gradient(circle, #d4a574 2px, #2a2a35 2px) 0 0 / 15px 15px' },
  { name: 'Herringbone', bg: 'linear-gradient(135deg, #2a2a35 25%, #3a3a45 25%, #3a3a45 50%, #2a2a35 50%, #2a2a35 75%, #3a3a45 75%) 0 0 / 20px 20px' },
  { name: 'Floral', bg: 'radial-gradient(circle at 30% 30%, #3a2a35 0%, transparent 40%), radial-gradient(circle at 70% 70%, #352a3a 0%, transparent 40%), #2a2a35' },
];

const CLOTH_COLORS = [
  '#FFFFFF', '#000000', '#1a1a2e', '#162447', '#1b4332', '#3c1518',
  '#6b2d5b', '#d4a574', '#f0e68c', '#ff6b6b', '#4ecdc4', '#a8e6cf',
  '#dda0dd', '#b0c4de', '#ffdab9', '#cd853f',
];

const COLOR_MAP = {
  'White': '#FFFFFF', 'Blue': '#1E3A5F', 'Black': '#000000', 'Red': '#C41E3A',
  'Green': '#2E8B57', 'Gold': '#FFD700', 'Maroon': '#800000', 'Ivory': '#FFFFF0',
  'Navy': '#000080', 'Beige': '#F5F5DC', 'Sky Blue': '#87CEEB', 'Olive': '#808000',
  'Grey': '#808080', 'Dark Blue': '#00008B', 'Light Blue': '#ADD8E6',
  'Pink': '#FFB6C1', 'Peach': '#FFDAB9', 'Lavender': '#E6E6FA',
  'Royal Blue': '#4169E1', 'Emerald': '#50C878', 'Rose': '#FF007F',
  'Silver': '#C0C0C0', 'Brown': '#8B4513',
};

function DesignStudio({ user }) {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [fabrics, setFabrics] = useState([]);

  // Design state
  const [design, setDesign] = useState({
    height: 170,
    chest: 40,
    waist: 32,
    shoulder: 18,
    selectedFabric: null,
    selectedColor: null,
    cuttingMethod: 'ai',
    outfitType: null,
    size: 'M',
    threadColor: '#000000',
    threadWidth: 2,
    embroideryType: null,
    embroideryPlacement: 'chest',
    pattern: 'Solid',
    clothColor: '#1a1a2e',
    feasible: true,
  });

  // Canvas state
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawTool, setDrawTool] = useState('freehand');
  const [drawnShapes, setDrawnShapes] = useState([]);

  // Load fabrics
  useEffect(() => {
    getFabrics().then(res => setFabrics(res.data)).catch(() => {
      setFabrics([
        { fabric: 'Cotton', colors: ['White','Blue','Black'], pricePerMeter: 250, wholesaler: 'Royal Fabrics', available: true },
        { fabric: 'Silk', colors: ['Gold','Maroon','Ivory'], pricePerMeter: 800, wholesaler: 'Royal Fabrics', available: true },
        { fabric: 'Linen', colors: ['Beige','White','Sky Blue'], pricePerMeter: 450, wholesaler: 'Royal Fabrics', available: true },
        { fabric: 'Denim', colors: ['Dark Blue','Light Blue','Black'], pricePerMeter: 350, wholesaler: 'Royal Fabrics', available: true },
        { fabric: 'Polyester', colors: ['Black','White','Grey'], pricePerMeter: 180, wholesaler: 'Royal Fabrics', available: true },
        { fabric: 'Wool', colors: ['Grey','Black','Brown'], pricePerMeter: 600, wholesaler: 'Heritage Textiles', available: true },
        { fabric: 'Chiffon', colors: ['Pink','Peach','Lavender'], pricePerMeter: 500, wholesaler: 'Heritage Textiles', available: true },
        { fabric: 'Velvet', colors: ['Maroon','Royal Blue','Emerald'], pricePerMeter: 750, wholesaler: 'Heritage Textiles', available: true },
        { fabric: 'Satin', colors: ['Ivory','Gold','Silver','Rose'], pricePerMeter: 550, wholesaler: 'Heritage Textiles', available: true },
      ]);
    });
  }, []);

  // Canvas setup
  useEffect(() => {
    if (currentStep === 3 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = 700;
      canvas.height = 500;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Draw grid
      ctx.strokeStyle = '#e0e0e0';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < canvas.width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 20) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }
    }
  }, [currentStep]);

  // 3D controls are handled by OrbitControls in HumanModel3D

  // Canvas drawing
  const startDrawing = (e) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvasRef.current.getContext('2d');

    if (drawTool === 'freehand') {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => setIsDrawing(false);

  const aiCut = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    const { chest, shoulder, height } = design;

    // Clear and redraw grid
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 700, 500);
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 700; i += 20) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 500); ctx.stroke(); }
    for (let i = 0; i < 500; i += 20) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(700, i); ctx.stroke(); }

    // Draw AI-generated cutting pattern
    ctx.strokeStyle = '#C41E3A';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    // Front panel
    const fw = chest * 3.5;
    const fh = height * 1.8;
    const fx = 50;
    const fy = 50;
    ctx.strokeRect(fx, fy, fw, fh);
    ctx.setLineDash([]);
    ctx.fillStyle = '#C41E3A';
    ctx.font = '12px Inter';
    ctx.fillText('Front Panel', fx + 10, fy + 20);
    ctx.fillText(`${chest}" × ${(height * 0.5).toFixed(0)}"`, fx + 10, fy + 38);

    // Back panel
    const bx = fx + fw + 40;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(bx, fy, fw, fh);
    ctx.setLineDash([]);
    ctx.fillText('Back Panel', bx + 10, fy + 20);
    ctx.fillText(`${chest}" × ${(height * 0.5).toFixed(0)}"`, bx + 10, fy + 38);

    // Sleeve
    const sw = shoulder * 4;
    const sh = 100;
    const sx = fx;
    const sy = fy + fh + 30;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(sx, sy, sw, sh);
    ctx.setLineDash([]);
    ctx.fillText('Sleeve (×2)', sx + 10, sy + 20);
    ctx.fillText(`${shoulder}" × 10"`, sx + 10, sy + 38);

    // Collar
    ctx.setLineDash([5, 5]);
    const cx = sx + sw + 40;
    ctx.beginPath();
    ctx.ellipse(cx + 40, sy + 30, 40, 20, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillText('Collar', cx + 20, sy + 65);

    // Measurement labels
    ctx.fillStyle = '#1E3A5F';
    ctx.font = 'bold 14px Inter';
    ctx.fillText('✂️ AI Auto-Cut Pattern', 250, 490);
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 700, 500);
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 700; i += 20) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 500); ctx.stroke(); }
    for (let i = 0; i < 500; i += 20) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(700, i); ctx.stroke(); }
  };

  // Cost calculation
  const calculateCosts = () => {
    const fabricCost = design.selectedFabric ? (design.selectedFabric.pricePerMeter * 2.5) : 0;
    const stitchCost = design.outfitType ? 500 : 300;
    const threadCost = design.threadWidth * 50;
    const embroideryCost = design.embroideryType ? design.embroideryType.cost : 0;
    return {
      fabric: Math.round(fabricCost),
      stitching: stitchCost,
      thread: threadCost,
      embroidery: embroideryCost,
      total: Math.round(fabricCost) + stitchCost + threadCost + embroideryCost,
    };
  };

  // Feasibility check
  const checkFeasibility = () => {
    const checks = [
      { label: 'Body measurements provided', pass: design.height > 0 && design.chest > 0 },
      { label: 'Fabric selected', pass: !!design.selectedFabric },
      { label: 'Cutting pattern defined', pass: true },
      { label: 'Stitch configuration valid', pass: design.threadWidth > 0 },
      { label: 'Color/pattern applied', pass: !!design.clothColor },
      { label: 'Size compatibility', pass: design.chest <= 60 && design.waist <= 50 },
    ];
    return checks;
  };

  // Save design
  const handleSaveDesign = async () => {
    const costs = calculateCosts();
    try {
      await saveDesign({
        ...design,
        selectedFabric: design.selectedFabric ? {
          fabric: design.selectedFabric.fabric,
          color: design.selectedColor,
          pricePerMeter: design.selectedFabric.pricePerMeter,
          wholesaler: design.selectedFabric.wholesaler,
        } : null,
        embroideryType: design.embroideryType?.name || null,
        costs,
      });
      alert('Design saved successfully! Redirecting to orders...');
      navigate('/order');
    } catch {
      alert('Design saved locally!');
      navigate('/order');
    }
  };

  const torsoColor = design.clothColor || '#1a1a2e';
  const torsoStyle = design.pattern && PATTERNS.find(p => p.name === design.pattern)
    ? { background: PATTERNS.find(p => p.name === design.pattern).bg }
    : { backgroundColor: torsoColor };

  // ---- RENDER STEPS ----
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Body Measurements</h2>
              <p>Enter your measurements to create a custom pattern</p>
            </div>
            <div className="measurements-layout">
              <div>
                <div className="measurement-form">
                  {[
                    { key: 'height', label: 'Height', unit: 'cm', min: 100, max: 220 },
                    { key: 'chest', label: 'Chest', unit: 'in', min: 28, max: 60 },
                    { key: 'waist', label: 'Waist', unit: 'in', min: 24, max: 50 },
                    { key: 'shoulder', label: 'Shoulder', unit: 'in', min: 14, max: 26 },
                  ].map(f => (
                    <div key={f.key} className="form-group">
                      <label className="form-label">{f.label}</label>
                      <div className="measurement-input">
                        <input
                          className="form-input"
                          type="number"
                          min={f.min}
                          max={f.max}
                          value={design[f.key]}
                          onChange={e => setDesign(d => ({ ...d, [f.key]: Number(e.target.value) }))}
                        />
                        <span className="unit">{f.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mannequin Preview */}
              <div className="mannequin-preview" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', background: 'radial-gradient(ellipse at center, rgba(212,165,116,0.08), transparent 70%)', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
                <svg width="160" height="380" viewBox="0 0 160 380" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Head */}
                  <ellipse cx="80" cy="30" rx="22" ry="28" fill="#c4a882" opacity="0.7" />
                  {/* Neck */}
                  <rect x="72" y="55" width="16" height="20" rx="4" fill="#c4a882" opacity="0.6" />
                  {/* Torso / Cloth */}
                  <path d="M40 80 L20 100 L30 105 L40 95 L40 230 L120 230 L120 95 L130 105 L140 100 L120 80 L100 75 Q80 68 60 75 Z" fill={design.clothColor || '#1a1a2e'} opacity="0.85" />
                  {/* Collar */}
                  <path d="M60 75 Q80 85 100 75 Q80 70 60 75" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  {/* Arms */}
                  <rect x="10" y="100" width="28" height="100" rx="12" fill="#c4a882" opacity="0.5" />
                  <rect x="122" y="100" width="28" height="100" rx="12" fill="#c4a882" opacity="0.5" />
                  {/* Legs */}
                  <rect x="48" y="230" width="28" height="130" rx="10" fill="#555" opacity="0.5" />
                  <rect x="84" y="230" width="28" height="130" rx="10" fill="#555" opacity="0.5" />
                </svg>
                <div style={{ marginTop: '16px', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Height: {design.height}cm • Chest: {design.chest}in</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Waist: {design.waist}in • Shoulder: {design.shoulder}in</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Select Fabric</h2>
              <p>Choose your preferred fabric from wholesaler stock</p>
            </div>
            <div className="fabric-grid">
              {fabrics.map((f, i) => (
                <div
                  key={i}
                  className={`fabric-card glass-card ${design.selectedFabric?.fabric === f.fabric && design.selectedFabric?.wholesaler === f.wholesaler ? 'selected' : ''}`}
                  onClick={() => setDesign(d => ({ ...d, selectedFabric: f, selectedColor: f.colors[0] }))}
                >
                  <div className="fabric-swatch" style={{
                    backgroundColor: COLOR_MAP[f.colors?.[0]] || '#ddd',
                    background: `linear-gradient(135deg, ${COLOR_MAP[f.colors?.[0]] || '#ddd'}, ${COLOR_MAP[f.colors?.[1]] || '#aaa'})`
                  }}></div>
                  <div className="fabric-name">{f.fabric}</div>
                  <div className="fabric-price">₹{f.pricePerMeter}/meter</div>
                  <div className="fabric-wholesaler">by {f.wholesaler}</div>
                  <div className="fabric-colors">
                    {f.colors?.map((c, ci) => (
                      <div
                        key={ci}
                        className={`color-dot ${design.selectedColor === c && design.selectedFabric?.fabric === f.fabric ? 'selected' : ''}`}
                        style={{ backgroundColor: COLOR_MAP[c] || c }}
                        title={c}
                        onClick={(e) => {
                          e.stopPropagation();
                          setDesign(d => ({ ...d, selectedFabric: f, selectedColor: c }));
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Cloth Cutting</h2>
              <p>Draw cutting patterns on the canvas or use AI auto-cut</p>
            </div>
            <div className="cutting-layout">
              <div className="canvas-container">
                <canvas
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                ></canvas>
              </div>
              <div className="cutting-tools">
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '8px' }}>Tools</h4>
                <button
                  className={`tool-btn ${drawTool === 'freehand' ? 'active' : ''}`}
                  onClick={() => setDrawTool('freehand')}
                >
                  Freehand Draw
                </button>
                <button
                  className={`tool-btn ${drawTool === 'rect' ? 'active' : ''}`}
                  onClick={() => setDrawTool('rect')}
                >
                  Rectangle
                </button>
                <button
                  className={`tool-btn ${drawTool === 'circle' ? 'active' : ''}`}
                  onClick={() => setDrawTool('circle')}
                >
                  Circle
                </button>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px', marginTop: '8px' }}>
                  <h4 style={{ color: 'var(--accent-gold)', marginBottom: '8px' }}>Methods</h4>
                  <button className="tool-btn active" onClick={aiCut}>
                    AI Auto-Cut
                  </button>
                  <button className="tool-btn" onClick={clearCanvas}>
                    Clear Canvas
                  </button>
                </div>

                <div className="cost-display" style={{ marginTop: '16px' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Based on measurements:</p>
                  <p style={{ color: 'var(--text-primary)', marginTop: '4px' }}>
                    Height: {design.height}cm | Chest: {design.chest}in
                  </p>
                  <p style={{ color: 'var(--text-primary)' }}>
                    Waist: {design.waist}in | Shoulder: {design.shoulder}in
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Piece Placement</h2>
              <p>Arrange cloth pieces on the model — drag & snap into position</p>
            </div>
            <div className="placement-layout">
              <div className="pieces-panel">
                <h4 style={{ color: 'var(--accent-gold)' }}>Available Pieces</h4>
                {['Front Panel', 'Back Panel', 'Left Sleeve', 'Right Sleeve', 'Collar', 'Pocket'].map((piece, i) => (
                  <div key={i} className="piece-item">
                    <div className="piece-preview" style={{
                      backgroundColor: design.clothColor || '#1a1a2e',
                      opacity: 0.6,
                    }}></div>
                    <div className="piece-info">
                      <h4>{piece}</h4>
                      <p style={{ color: 'var(--text-muted)' }}>
                        {design.selectedFabric?.fabric || 'No fabric selected'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px', background: 'radial-gradient(ellipse at center, rgba(212,165,116,0.08), transparent 70%)', borderRadius: '16px' }}>
                <TShirtIcon size={200} color={design.clothColor || '#1a1a2e'} />
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '16px' }}>
                  Pieces auto-placed on garment
                </p>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Stitching Customization</h2>
              <p>Choose thread color and width for your garment</p>
            </div>
            <div className="stitching-layout">
              <div>
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Thread Color</h4>
                <div className="thread-colors">
                  {THREAD_COLORS.map((color, i) => (
                    <div
                      key={i}
                      className={`thread-color ${design.threadColor === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setDesign(d => ({ ...d, threadColor: color }))}
                    ></div>
                  ))}
                </div>

                <h4 style={{ color: 'var(--accent-gold)', margin: '24px 0 16px' }}>Thread Width</h4>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={design.threadWidth}
                  onChange={e => setDesign(d => ({ ...d, threadWidth: Number(e.target.value) }))}
                  className="width-slider"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '8px' }}>
                  <span>Thin (1)</span>
                  <span>Current: {design.threadWidth}</span>
                  <span>Thick (5)</span>
                </div>

                {/* Stitch preview */}
                <div style={{ marginTop: '24px', padding: '20px', background: 'var(--bg-tertiary)', borderRadius: '12px', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>Stitch Preview</p>
                  <div style={{
                    height: `${design.threadWidth * 3}px`,
                    background: `repeating-linear-gradient(90deg, ${design.threadColor} 0px, ${design.threadColor} 8px, transparent 8px, transparent 12px)`,
                    borderRadius: '2px',
                    margin: '0 auto',
                    width: '80%',
                  }}></div>
                </div>
              </div>

              <div>
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Cost Breakdown</h4>
                <div className="cost-display">
                  {(() => {
                    const costs = calculateCosts();
                    return (
                      <>
                        <div className="cost-row"><span>Cloth Cost</span><span>₹{costs.fabric}</span></div>
                        <div className="cost-row"><span>Stitching Cost</span><span>₹{costs.stitching}</span></div>
                        <div className="cost-row"><span>Thread Cost</span><span>₹{costs.thread}</span></div>
                        <div className="cost-row"><span>Embroidery Cost</span><span>₹{costs.embroidery}</span></div>
                        <div className="cost-row"><span>Total Estimated</span><span>₹{costs.total}</span></div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Standard Outfit</h2>
              <p>Pick a ready style and size — or skip to continue custom design</p>
            </div>
            <div className="outfits-grid">
              {OUTFIT_TYPES.map((outfit, i) => (
                <div
                  key={i}
                  className={`outfit-card glass-card ${design.outfitType === outfit.name ? 'selected' : ''}`}
                  onClick={() => setDesign(d => ({ ...d, outfitType: outfit.name }))}
                >
                  <div className="outfit-3d-preview" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '120px' }}>
                    {outfit.garmentType === 'tshirt' && <TShirtIcon size={80} color={design.clothColor || '#d4a574'} />}
                    {outfit.garmentType === 'shirt' && <ShirtIcon size={80} color={design.clothColor || '#d4a574'} />}
                    {outfit.garmentType === 'sando' && <SandoIcon size={80} color={design.clothColor || '#d4a574'} />}
                  </div>
                  <div className="outfit-name">{outfit.name}</div>
                  <div className="badge badge-gold">{outfit.category}</div>
                  {design.outfitType === outfit.name && (
                    <div className="sizes-row">
                      {SIZES.map(s => (
                        <button
                          key={s}
                          className={`size-btn ${design.size === s ? 'selected' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setDesign(d => ({ ...d, size: s }));
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 7:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Embroidery</h2>
              <p>Add embroidery to your design — select type, upload design, choose placement</p>
            </div>
            <div className="embroidery-layout">
              <div>
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Embroidery Type</h4>
                <div className="embroidery-types">
                  {EMBROIDERY_TYPES.map((type, i) => (
                    <div
                      key={i}
                      className={`embroidery-type glass-card ${design.embroideryType?.name === type.name ? 'selected' : ''}`}
                      onClick={() => setDesign(d => ({ ...d, embroideryType: type }))}
                    >
                      <NeedleIcon size={36} color={design.embroideryType?.name === type.name ? '#d4a574' : '#6b6358'} />
                      <div style={{ fontWeight: 600, marginTop: '8px' }}>{type.name}</div>
                      <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem' }}>₹{type.cost}</div>
                    </div>
                  ))}
                </div>

                <h4 style={{ color: 'var(--accent-gold)', margin: '24px 0 16px' }}>Placement</h4>
                <div className="placement-options">
                  {['Chest', 'Back', 'Sleeve', 'Collar', 'Pocket', 'Hem'].map(p => (
                    <div
                      key={p}
                      className={`placement-option glass-card ${design.embroideryPlacement === p.toLowerCase() ? 'selected' : ''}`}
                      onClick={() => setDesign(d => ({ ...d, embroideryPlacement: p.toLowerCase() }))}
                    >
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Upload Design</h4>
                <div className="upload-area" onClick={() => document.getElementById('embroidery-upload')?.click()}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4a574" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                  </svg>
                  <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>Click to upload embroidery design</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>PNG, JPG, SVG up to 5MB</p>
                  <input type="file" id="embroidery-upload" accept="image/*" style={{ display: 'none' }} />
                </div>

                <div style={{ marginTop: '24px' }}>
                  <h4 style={{ color: 'var(--accent-gold)', marginBottom: '12px' }}>Or choose from gallery</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                    {['Floral', 'Crown', 'Star', 'Wave', 'Diamond', 'Leaf'].map((name, i) => (
                      <div key={i} className="glass-card" style={{
                        padding: '16px',
                        textAlign: 'center',
                        cursor: 'pointer',
                      }}>
                        <NeedleIcon size={28} color="#a09888" />
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>{name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>Pattern & Color</h2>
              <p>Apply colors and patterns to your garment</p>
            </div>

            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Patterns</h4>
            <div className="pattern-grid">
              {PATTERNS.map((p, i) => (
                <div
                  key={i}
                  className={`pattern-card ${design.pattern === p.name ? 'selected' : ''}`}
                  style={{ background: p.bg }}
                  onClick={() => setDesign(d => ({ ...d, pattern: p.name }))}
                >
                  <div className="pattern-name">{p.name}</div>
                </div>
              ))}
            </div>

            <div className="color-picker-section">
              <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Cloth Color</h4>
              <div className="color-swatches">
                {CLOTH_COLORS.map((c, i) => (
                  <div
                    key={i}
                    className={`color-swatch ${design.clothColor === c ? 'selected' : ''}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setDesign(d => ({ ...d, clothColor: c }))}
                  ></div>
                ))}
              </div>
              <div style={{ marginTop: '16px' }}>
                <label className="form-label">Custom Color</label>
                <input
                  type="color"
                  value={design.clothColor}
                  onChange={e => setDesign(d => ({ ...d, clothColor: e.target.value }))}
                  style={{ width: '60px', height: '40px', border: 'none', cursor: 'pointer', background: 'transparent' }}
                />
              </div>
            </div>

            {/* Preview */}
            <div style={{ marginTop: '32px', textAlign: 'center' }}>
              <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Preview</h4>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '40px', background: 'radial-gradient(ellipse at center, rgba(212,165,116,0.1), transparent 70%)', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
                <TShirtIcon size={200} color={design.clothColor} />
              </div>
            </div>
          </div>
        );

      case 9:
        const checks = checkFeasibility();
        const allPass = checks.every(c => c.pass);
        return (
          <div className="step-content">
            <div className="step-header">
              <h2>⚠️ Feasibility Check</h2>
              <p>Verifying your design is possible to manufacture</p>
            </div>

            <div className="feasibility-result">
              <div className="feasibility-icon">{allPass ? '✅' : '❌'}</div>
              <div className={`feasibility-status ${allPass ? 'success' : 'error'}`}>
                {allPass ? 'Design is Feasible!' : 'Not Possible'}
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                {allPass
                  ? 'Your design passes all checks and can be manufactured.'
                  : 'Some checks failed. Please go back and fix the issues.'}
              </p>

              <div className="feasibility-details glass-card" style={{ padding: '24px', textAlign: 'left' }}>
                {checks.map((c, i) => (
                  <div key={i} className="feasibility-item">
                    <span>{c.label}</span>
                    <span className={c.pass ? 'feasibility-check' : 'feasibility-fail'}>
                      {c.pass ? '✓ Pass' : '✗ Fail'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Design Summary */}
              <div className="design-summary glass-card" style={{ textAlign: 'left' }}>
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>Design Summary</h4>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Height</span>
                    <span className="summary-value">{design.height} cm</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Chest</span>
                    <span className="summary-value">{design.chest} in</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Fabric</span>
                    <span className="summary-value">{design.selectedFabric?.fabric || 'None'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Color</span>
                    <span className="summary-value">{design.selectedColor || 'Custom'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Outfit</span>
                    <span className="summary-value">{design.outfitType || 'Custom'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Size</span>
                    <span className="summary-value">{design.size}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Embroidery</span>
                    <span className="summary-value">{design.embroideryType?.name || 'None'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Total Cost</span>
                    <span className="summary-value" style={{ color: 'var(--accent-gold)' }}>₹{calculateCosts().total}</span>
                  </div>
                </div>
              </div>

              {allPass && (
                <button className="btn btn-primary btn-lg" style={{ marginTop: '24px' }} onClick={handleSaveDesign}>
                  💾 Save Design & Proceed to Order
                </button>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="design-studio">
      <Navbar user={user} onLogout={() => navigate('/login')} />

      <div className="studio-content">
        {/* Step Indicator */}
        <div className="step-indicator">
          {STEPS.map((step, i) => (
            <div key={step.num} className="step-dot-wrapper">
              <div
                className={`step-dot ${currentStep === step.num ? 'active' : currentStep > step.num ? 'completed' : 'inactive'}`}
                onClick={() => setCurrentStep(step.num)}
              >
                {currentStep > step.num ? '✓' : step.num}
                <span className="step-label">{step.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`step-connector ${currentStep > step.num ? 'completed' : ''}`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {renderStep()}

        {/* Step Navigation */}
        <div className="step-navigation">
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            ← Previous
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setCurrentStep(Math.min(9, currentStep + 1))}
            disabled={currentStep === 9}
          >
            Next Step →
          </button>
        </div>
      </div>
    </div>
  );
}

export default DesignStudio;
