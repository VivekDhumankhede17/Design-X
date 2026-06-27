import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SplashScreen.css';

function SplashScreen() {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFadeOut(true), 2500);
    const timer2 = setTimeout(() => navigate('/login'), 3300);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [navigate]);

  return (
    <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
      {/* Animated floating threads */}
      <div className="splash-threads">
        <div className="thread"></div>
        <div className="thread"></div>
        <div className="thread"></div>
        <div className="thread"></div>
        <div className="thread"></div>
        <div className="thread"></div>
      </div>

      {/* Animated particles */}
      <div className="splash-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}></div>
        ))}
      </div>

      <div className="splash-content">
        {/* Animated Needle */}
        <div className="splash-needle">
          <svg viewBox="0 0 24 60" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="needleGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e0d0c0" />
                <stop offset="50%" stopColor="#c0b0a0" />
                <stop offset="100%" stopColor="#a09080" />
              </linearGradient>
            </defs>
            {/* Needle eye */}
            <ellipse cx="12" cy="8" rx="3" ry="4" fill="none" stroke="#c0b0a0" strokeWidth="1.5" />
            {/* Needle body */}
            <path d="M10 12L12 55L14 12" fill="url(#needleGrad)" />
            {/* Needle tip */}
            <path d="M11.5 52L12 58L12.5 52" fill="#a09080" />
          </svg>
          {/* Thread coming from needle */}
          <svg className="splash-thread-svg" viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 20 Q25 0, 50 20 Q75 40, 100 20" fill="none" stroke="#d4a574" strokeWidth="2" strokeDasharray="6 4" />
          </svg>
        </div>

        {/* Logo */}
        <div className="splash-logo">
          <span className="splash-logo-design">Design</span>
          <span className="splash-logo-x">X</span>
        </div>

        {/* Stitch line */}
        <div className="splash-stitch-line"></div>

        {/* Tagline */}
        <p className="splash-tagline">Design Your Own Identity</p>
      </div>

      {/* Loading dots */}
      <div className="splash-loading">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default SplashScreen;
