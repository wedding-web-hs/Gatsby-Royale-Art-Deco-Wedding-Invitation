import { useRef, useState } from 'react';
import { COUPLE } from '../data/weddingData';

interface InvitationCard3DProps {
  isOpen: boolean;
  onToggleOpen?: () => void;
  interactiveTilt?: boolean;
  showControlHint?: boolean;
}

export function InvitationCard3D({
  isOpen,
  onToggleOpen,
  interactiveTilt = true,
  showControlHint = false,
}: InvitationCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  };

  return (
    <div className="card-3d-stage" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        ref={cardRef}
        className={`card-3d-body ${isOpen ? 'is-open' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          ['--glare-x' as string]: `${tilt.gx}%`,
          ['--glare-y' as string]: `${tilt.gy}%`,
        }}
      >
        {/* Dynamic Depth Shadow */}
        <div
          className="card-3d-shadow"
          style={{
            transform: `translateZ(-72px) translateX(${-tilt.ry * 1.1}px) translateY(${26 + tilt.rx * 0.9}px) scale(${isOpen ? 1.12 : 0.96})`,
          }}
        />

        {/* Interior Engraved Invitation Face */}
        <div className="card-3d-interior">
          <div className="card-interior-sheen" />
          <div className="card-interior-cast-shadow" />

          {/* Corner Art Deco Filigree SVG Frame inside card */}
          <svg
            viewBox="0 0 520 400"
            fill="none"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '12px',
              width: 'calc(100% - 24px)',
              height: 'calc(100% - 24px)',
              pointerEvents: 'none',
            }}
          >
            <rect x="6" y="6" width="508" height="388" stroke="#D6B46B" strokeOpacity="0.45" strokeWidth="1" />
            <rect x="14" y="14" width="492" height="372" stroke="#927044" strokeOpacity="0.4" strokeWidth="0.8" />
            {/* Corner stepped Art Deco brackets */}
            <path d="M6 34 H26 V14 H44" stroke="#D6B46B" strokeWidth="1.4" />
            <path d="M514 34 H494 V14 H476" stroke="#D6B46B" strokeWidth="1.4" />
            <path d="M6 366 H26 V386 H44" stroke="#D6B46B" strokeWidth="1.4" />
            <path d="M514 366 H494 V386 H476" stroke="#D6B46B" strokeWidth="1.4" />
          </svg>

          <div style={{ position: 'relative', zIndex: 4 }}>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                letterSpacing: '0.38em',
                textTransform: 'uppercase',
                color: 'var(--champagne)',
                margin: '0 0 0.7rem',
              }}
            >
              Gatsby Royale · Black-Tie Gala
            </p>

            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontStyle: 'italic',
                fontSize: '1.05rem',
                color: 'var(--ivory-muted)',
                margin: '0 0 0.85rem',
              }}
            >
              Together with their families, request the honor of your presence
            </p>

            <h1
              className="gold-foil-text"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.85rem, 4.2vw, 2.75rem)',
                fontWeight: 400,
                letterSpacing: '0.07em',
                lineHeight: 1.15,
                margin: '0.2rem 0',
              }}
            >
              {COUPLE.bride.first}
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '1.35rem',
                  color: 'var(--champagne)',
                  margin: '0.22rem 0',
                  WebkitTextFillColor: 'var(--champagne)',
                }}
              >
                &amp;
              </span>
              {COUPLE.groom.first}
            </h1>

            <div
              style={{
                width: '140px',
                height: '1px',
                margin: '0.95rem auto',
                background: 'linear-gradient(90deg, transparent, #D6B46B, transparent)',
              }}
            />

            <p
              style={{
                fontFamily: 'var(--font-serif-title)',
                fontSize: 'clamp(0.88rem, 1.8vw, 1.05rem)',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--ivory)',
                margin: '0 0 0.35rem',
              }}
            >
              {COUPLE.shortDate}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: '0.98rem',
                color: 'var(--champagne)',
                letterSpacing: '0.06em',
                margin: '0 0 0.35rem',
              }}
            >
              {COUPLE.timeFormatted}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--ivory-muted)',
                margin: 0,
              }}
            >
              The Astor Conservatory · Fifth Avenue, New York
            </p>
          </div>
        </div>

        {/* Left Hinged Gatefold Door */}
        <div className="card-door-wrapper card-door-wrapper--left" onClick={onToggleOpen}>
          <div className="card-door-face card-door-face--front">
            <svg viewBox="0 0 260 440" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <rect x="14" y="14" width="244" height="412" fill="none" stroke="#D6B46B" strokeOpacity="0.45" strokeWidth="1" />
              <path d="M260 220 L130 60 L260 60 M260 220 L130 380 L260 380" fill="none" stroke="#927044" strokeOpacity="0.45" strokeWidth="1" />
              <path d="M260 220 L40 120 M260 220 L40 320 M260 220 L25 220" stroke="#D6B46B" strokeOpacity="0.32" strokeWidth="0.9" />
              <path d="M14 48 H44 V14" fill="none" stroke="#D6B46B" strokeWidth="1.6" />
              <path d="M14 392 H44 V426" fill="none" stroke="#D6B46B" strokeWidth="1.6" />
            </svg>
          </div>
          <div className="card-door-face card-door-face--back">
            <svg viewBox="0 0 260 440" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <rect x="16" y="16" width="228" height="408" fill="none" stroke="#D6B46B" strokeOpacity="0.35" strokeWidth="1" />
              <polygon points="130,145 170,220 130,295 90,220" fill="none" stroke="#D6B46B" strokeOpacity="0.42" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* Right Hinged Gatefold Door */}
        <div className="card-door-wrapper card-door-wrapper--right" onClick={onToggleOpen}>
          <div className="card-door-face card-door-face--front">
            <svg viewBox="0 0 260 440" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <rect x="2" y="14" width="244" height="412" fill="none" stroke="#D6B46B" strokeOpacity="0.45" strokeWidth="1" />
              <path d="M0 220 L130 60 L0 60 M0 220 L130 380 L0 380" fill="none" stroke="#927044" strokeOpacity="0.45" strokeWidth="1" />
              <path d="M0 220 L220 120 M0 220 L220 320 M0 220 L235 220" stroke="#D6B46B" strokeOpacity="0.32" strokeWidth="0.9" />
              <path d="M246 48 H216 V14" fill="none" stroke="#D6B46B" strokeWidth="1.6" />
              <path d="M246 392 H216 V426" fill="none" stroke="#D6B46B" strokeWidth="1.6" />
            </svg>
          </div>
          <div className="card-door-face card-door-face--back">
            <svg viewBox="0 0 260 440" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <rect x="16" y="16" width="228" height="408" fill="none" stroke="#D6B46B" strokeOpacity="0.35" strokeWidth="1" />
              <polygon points="130,145 170,220 130,295 90,220" fill="none" stroke="#D6B46B" strokeOpacity="0.42" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* Central Gold Wax / Medallion Seal */}
        <button
          type="button"
          className="card-seal"
          onClick={onToggleOpen}
          aria-label="Unseal 3D Wedding Invitation Card"
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#101012',
              letterSpacing: '0.08em',
            }}
          >
            G·J
          </span>
        </button>
      </div>

      {showControlHint && onToggleOpen && (
        <button
          type="button"
          onClick={onToggleOpen}
          className="btn-deco-outline"
          style={{ marginTop: '1.5rem', fontSize: '0.66rem', padding: '0.65rem 1.4rem' }}
        >
          {isOpen ? 'Fold Invitation Doors' : 'Unseal & Open Card'}
        </button>
      )}
    </div>
  );
}
