import React from 'react';

export function ArtDecoDivider({ label }: { label?: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.15rem',
        margin: '1.75rem auto',
        maxWidth: '540px',
      }}
    >
      <svg width="130" height="18" viewBox="0 0 130 18" fill="none" aria-hidden="true">
        <line x1="0" y1="9" x2="98" y2="9" stroke="#D6B46B" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="28" y1="5" x2="94" y2="5" stroke="#927044" strokeOpacity="0.5" strokeWidth="0.8" />
        <line x1="28" y1="13" x2="94" y2="13" stroke="#927044" strokeOpacity="0.5" strokeWidth="0.8" />
        <polygon points="102,9 112,3 122,9 112,15" stroke="#D6B46B" strokeWidth="1.2" fill="#123A32" />
      </svg>

      {label ? (
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'var(--champagne)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      ) : (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <polygon points="13,1 25,13 13,25 1,13" stroke="#D6B46B" strokeWidth="1.3" fill="#101012" />
          <polygon points="13,5 21,13 13,21 5,13" stroke="#927044" strokeWidth="1" fill="#123A32" />
          <circle cx="13" cy="13" r="2.2" fill="#D6B46B" />
        </svg>
      )}

      <svg width="130" height="18" viewBox="0 0 130 18" fill="none" aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
        <line x1="0" y1="9" x2="98" y2="9" stroke="#D6B46B" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="28" y1="5" x2="94" y2="5" stroke="#927044" strokeOpacity="0.5" strokeWidth="0.8" />
        <line x1="28" y1="13" x2="94" y2="13" stroke="#927044" strokeOpacity="0.5" strokeWidth="0.8" />
        <polygon points="102,9 112,3 122,9 112,15" stroke="#D6B46B" strokeWidth="1.2" fill="#123A32" />
      </svg>
    </div>
  );
}

export function DecoSunburst({ size = 84, opacity = 0.45 }: { size?: number; opacity?: number }) {
  return (
    <svg
      width={size}
      height={size / 2}
      viewBox="0 0 120 60"
      fill="none"
      aria-hidden="true"
      style={{ opacity, display: 'block', margin: '0 auto' }}
    >
      <path d="M10 58 A50 50 0 0 1 110 58" stroke="#D6B46B" strokeWidth="1.1" />
      <path d="M24 58 A36 36 0 0 1 96 58" stroke="#927044" strokeWidth="1" />
      <line x1="60" y1="58" x2="60" y2="2" stroke="#D6B46B" strokeWidth="1.2" />
      <line x1="60" y1="58" x2="30" y2="10" stroke="#D6B46B" strokeWidth="0.9" />
      <line x1="60" y1="58" x2="90" y2="10" stroke="#D6B46B" strokeWidth="0.9" />
      <line x1="60" y1="58" x2="10" y2="26" stroke="#927044" strokeWidth="0.8" />
      <line x1="60" y1="58" x2="110" y2="26" stroke="#927044" strokeWidth="0.8" />
      <line x1="60" y1="58" x2="4" y2="44" stroke="#927044" strokeWidth="0.8" />
      <line x1="60" y1="58" x2="116" y2="44" stroke="#927044" strokeWidth="0.8" />
      <polygon points="60,44 68,58 52,58" fill="#D6B46B" />
    </svg>
  );
}

export function DecoCorners() {
  return (
    <>
      <span className="deco-corner deco-corner--tl" aria-hidden="true" />
      <span className="deco-corner deco-corner--tr" aria-hidden="true" />
      <span className="deco-corner deco-corner--bl" aria-hidden="true" />
      <span className="deco-corner deco-corner--br" aria-hidden="true" />
    </>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <header style={{ textAlign: 'center', marginBottom: '3.4rem' }}>
      <DecoSunburst size={92} opacity={0.55} />
      <p className="section-eyebrow" style={{ marginTop: '0.85rem' }}>
        {eyebrow}
      </p>
      <h2 className="section-heading gold-foil-text">{title}</h2>
      {subtitle && <p className="section-sublead">{subtitle}</p>}
      <ArtDecoDivider />
      {children}
    </header>
  );
}
