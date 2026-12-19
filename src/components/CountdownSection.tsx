import { useEffect, useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { DecoCorners, SectionHeader } from './ArtDecoOrnaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft(COUPLE.weddingDateIso));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calcTimeLeft(COUPLE.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(3, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section id="countdown" className="section-shell perspective-stage">
      <SectionHeader
        eyebrow="The Approach of Dusk"
        title="Until the Champagne Pours"
        subtitle="Saturday, October 16, 2027 · Six O’Clock in the Evening · New York"
      />

      <div
        className="marble-panel deco-frame perspective-item"
        data-gsap-perspective
        style={{
          maxWidth: '940px',
          margin: '0 auto',
          padding: 'clamp(2rem, 4.5vw, 3.5rem) clamp(1.25rem, 3.5vw, 3rem)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <DecoCorners />

        {/* Rotating Concentric Art Deco Clockwork Backdrop */}
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '440px',
            height: '440px',
            transform: 'translate(-50%, -50%)',
            opacity: 0.11,
            pointerEvents: 'none',
          }}
        >
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 200 200"
              to="360 200 200"
              dur="90s"
              repeatCount="indefinite"
            />
            <circle cx="200" cy="200" r="185" stroke="#D6B46B" strokeWidth="1.2" strokeDasharray="6 10" fill="none" />
            <polygon points="200,15 385,200 200,385 15,200" stroke="#D6B46B" strokeWidth="1" fill="none" />
            <polygon points="68,68 332,68 332,332 68,332" stroke="#927044" strokeWidth="1" fill="none" />
          </g>
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="360 200 200"
              to="0 200 200"
              dur="65s"
              repeatCount="indefinite"
            />
            <circle cx="200" cy="200" r="130" stroke="#D6B46B" strokeWidth="1" fill="none" />
            <polygon points="200,55 326,127 326,273 200,345 74,273 74,127" stroke="#D6B46B" strokeWidth="0.9" fill="none" />
          </g>
        </svg>

        {timeLeft.isPast ? (
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
            <p className="gold-foil-text" style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: 0 }}>
              The Grand Celebration Has Arrived
            </p>
          </div>
        ) : (
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
              gap: '1.35rem',
            }}
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="light-sweep-card"
                style={{
                  background: 'linear-gradient(165deg, rgba(18, 58, 50, 0.25) 0%, rgba(16, 16, 18, 0.9) 70%)',
                  border: '1px solid rgba(214, 180, 107, 0.36)',
                  padding: '1.6rem 1rem',
                  textAlign: 'center',
                  position: 'relative',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '6px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(45deg)',
                    width: '6px',
                    height: '6px',
                    backgroundColor: 'var(--champagne)',
                  }}
                />
                <div
                  className="gold-foil-text"
                  style={{
                    fontFamily: 'var(--font-deco-light)',
                    fontSize: 'clamp(2.5rem, 4.8vw, 3.85rem)',
                    lineHeight: 1.05,
                    letterSpacing: '0.08em',
                  }}
                >
                  {unit.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.32em',
                    textTransform: 'uppercase',
                    color: 'var(--ivory-muted)',
                    marginTop: '0.65rem',
                  }}
                >
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
